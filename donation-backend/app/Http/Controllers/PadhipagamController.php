<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Razorpay\Api\Api;
use App\Models\PadhipagamBook;
use App\Models\PadhipagamOrder;

class PadhipagamController extends Controller
{
    private function getApi()
    {
        return new Api(
            config('services.razorpay_padhipagam.key'),
            config('services.razorpay_padhipagam.secret')
        );
    }

    /* ===================== BOOKS (Public) ===================== */
    public function books()
    {
        return PadhipagamBook::where('is_active', true)
            ->orderByDesc('is_featured')
            ->orderByDesc('created_at')
            ->get()
            ->map(function ($book) {
                return [
                    'id'             => $book->id,
                    'title'          => $book->title,
                    'author'         => $book->author,
                    'description'    => $book->description,
                    'genre'          => $book->genre,
                    'price'          => $book->price,
                    'mrp'            => $book->mrp,
                    'cover_image'    => $book->cover_image
                        ? url('storage/' . $book->cover_image)
                        : null,
                    'isbn'           => $book->isbn,
                    'language'       => $book->language,
                    'pages'          => $book->pages,
                    'publisher'      => $book->publisher,
                    'published_year' => $book->published_year,
                    'stock'          => $book->stock,
                    'is_featured'    => $book->is_featured,
                ];
            });
    }

    /* ===================== CREATE ORDER ===================== */
    public function createOrder(Request $request)
    {
        $data = $request->validate([
            'buyer_name'  => 'required|string|max:255',
            'phone'       => 'required|string|max:30',
            'email'       => 'nullable|email',
            'address'     => 'nullable|string|max:1000',
            'items'       => 'required|array|min:1',
            'items.*.book_id' => 'required|exists:padhipagam_books,id',
            'items.*.qty'     => 'required|integer|min:1',
            'order_type'  => 'nullable|string|in:buy_now,cart',
        ]);

        // Calculate total
        $total = 0;
        $orderItems = [];
        foreach ($data['items'] as $item) {
            $book = PadhipagamBook::findOrFail($item['book_id']);
            $lineTotal = $book->price * $item['qty'];
            $total += $lineTotal;
            $orderItems[] = [
                'book_id' => $book->id,
                'title'   => $book->title,
                'author'  => $book->author,
                'qty'     => $item['qty'],
                'price'   => $book->price,
            ];
        }

        try {
            $api = $this->getApi();
            $razorOrder = $api->order->create([
                'amount'   => $total * 100,
                'currency' => 'INR',
                'receipt'  => 'padhipagam_' . time(),
            ]);

            $order = PadhipagamOrder::create([
                'buyer_name'        => $data['buyer_name'],
                'email'             => $data['email'] ?? null,
                'phone'             => $data['phone'],
                'address'           => $data['address'] ?? null,
                'items'             => $orderItems,
                'total_amount'      => $total,
                'razorpay_order_id' => $razorOrder['id'],
                'status'            => 'created',
                'order_type'        => $data['order_type'] ?? 'cart',
            ]);

            return response()->json([
                'key'          => config('services.razorpay_padhipagam.key'),
                'order_id'     => $razorOrder['id'],
                'internal_order_id' => $order->id,
                'total_amount' => $total,
            ]);
        } catch (\Throwable $e) {
            \Log::error('Padhipagam createOrder failed', ['msg' => $e->getMessage()]);
            return response()->json(['message' => 'Order creation failed'], 500);
        }
    }

    /* ===================== VERIFY ORDER ===================== */
    public function verify(Request $request)
    {
        $data = $request->validate([
            'internal_order_id'  => 'required|exists:padhipagam_orders,id',
            'razorpay_order_id'  => 'required|string',
            'razorpay_payment_id'=> 'required|string',
            'razorpay_signature' => 'required|string',
        ]);

        try {
            $api = $this->getApi();
            $api->utility->verifyPaymentSignature([
                'razorpay_order_id'   => $data['razorpay_order_id'],
                'razorpay_payment_id' => $data['razorpay_payment_id'],
                'razorpay_signature'  => $data['razorpay_signature'],
            ]);

            $order = PadhipagamOrder::findOrFail($data['internal_order_id']);
            $order->update([
                'razorpay_payment_id' => $data['razorpay_payment_id'],
                'razorpay_signature'  => $data['razorpay_signature'],
                'status'              => 'success',
            ]);

            return response()->json(['message' => 'Payment verified successfully']);
        } catch (\Throwable $e) {
            \Log::error('Padhipagam verify failed', ['msg' => $e->getMessage()]);
            return response()->json(['message' => 'Verification failed'], 500);
        }
    }

    /* ===================== CHECK STATUS ===================== */
    public function checkStatus(Request $request)
    {
        $data = $request->validate([
            'internal_order_id' => 'required|exists:padhipagam_orders,id',
        ]);

        $order = PadhipagamOrder::findOrFail($data['internal_order_id']);

        if ($order->status === 'success') {
            return response()->json(['success' => true, 'message' => 'Already verified']);
        }

        try {
            $key    = config('services.razorpay_padhipagam.key');
            $secret = config('services.razorpay_padhipagam.secret');
            $response = Http::withBasicAuth($key, $secret)
                ->get("https://api.razorpay.com/v1/orders/{$order->razorpay_order_id}/payments");

            if ($response->successful()) {
                foreach ($response->json()['items'] ?? [] as $payment) {
                    if (($payment['status'] ?? '') === 'captured') {
                        $order->update([
                            'razorpay_payment_id' => $payment['id'],
                            'status' => 'success',
                        ]);
                        return response()->json(['success' => true]);
                    }
                }
            }
            return response()->json(['success' => false, 'message' => 'Payment not yet captured']);
        } catch (\Throwable $e) {
            return response()->json(['success' => false, 'message' => 'Status check failed'], 500);
        }
    }

    /* ===================== ADMIN: BOOKS CRUD ===================== */
    public function adminBooks()
    {
        return PadhipagamBook::orderByDesc('created_at')->get()->map(function ($b) {
            return array_merge($b->toArray(), [
                'cover_image_url' => $b->cover_image ? url('storage/' . $b->cover_image) : null,
            ]);
        });
    }

    public function adminStore(Request $request)
    {
        $data = $request->validate([
            'title'          => 'required|string|max:255',
            'author'         => 'required|string|max:255',
            'description'    => 'nullable|string',
            'genre'          => 'nullable|string|max:100',
            'price'          => 'required|integer|min:1',
            'mrp'            => 'nullable|integer|min:1',
            'isbn'           => 'nullable|string|max:50',
            'language'       => 'nullable|string|max:50',
            'pages'          => 'nullable|integer',
            'publisher'      => 'nullable|string|max:255',
            'published_year' => 'nullable|string|max:10',
            'stock'          => 'nullable|integer',
            'is_active'      => 'nullable|boolean',
            'is_featured'    => 'nullable|boolean',
            'cover_image'    => 'nullable|image|max:5120',
        ]);

        if ($request->hasFile('cover_image')) {
            $data['cover_image'] = $request->file('cover_image')->store('padhipagam/covers', 'public');
        }

        $book = PadhipagamBook::create($data);
        return response()->json($book, 201);
    }

    public function adminUpdate(Request $request, $id)
    {
        $book = PadhipagamBook::findOrFail($id);
        $data = $request->validate([
            'title'          => 'sometimes|string|max:255',
            'author'         => 'sometimes|string|max:255',
            'description'    => 'nullable|string',
            'genre'          => 'nullable|string|max:100',
            'price'          => 'sometimes|integer|min:1',
            'mrp'            => 'nullable|integer|min:1',
            'isbn'           => 'nullable|string|max:50',
            'language'       => 'nullable|string|max:50',
            'pages'          => 'nullable|integer',
            'publisher'      => 'nullable|string|max:255',
            'published_year' => 'nullable|string|max:10',
            'stock'          => 'nullable|integer',
            'is_active'      => 'nullable|boolean',
            'is_featured'    => 'nullable|boolean',
            'cover_image'    => 'nullable|image|max:5120',
        ]);

        if ($request->hasFile('cover_image')) {
            $data['cover_image'] = $request->file('cover_image')->store('padhipagam/covers', 'public');
        }

        $book->update($data);
        return response()->json($book);
    }

    public function adminDestroy($id)
    {
        PadhipagamBook::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    }

    public function adminOrders()
    {
        return PadhipagamOrder::orderByDesc('created_at')->get()->map(function ($o) {
            return [
                'id'           => $o->id,
                'buyer_name'   => $o->buyer_name,
                'email'        => $o->email,
                'phone'        => $o->phone,
                'address'      => $o->address,
                'items'        => $o->items,
                'total_amount' => $o->total_amount,
                'status'       => $o->status,
                'order_type'   => $o->order_type,
                'payment_id'   => $o->razorpay_payment_id,
                'date'         => $o->created_at->format('d M Y h:i A'),
            ];
        });
    }
}
