<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Razorpay\Api\Api;
use App\Models\Donation;

class DonationController extends Controller
{
    public function createOrder(Request $request)
    {
        $data = $request->validate([
            'amount' => 'required|numeric|min:1',
            'donor_name' => 'required|string|max:255',
            'mobile_number' => 'required|string|max:30',
            'email' => 'nullable|email',
            'message' => 'nullable|string|max:1000',
        ]);

        $data['email'] = $data['email'] ?? null;

        try {
            $api = new Api(
                config('services.razorpay.key'),
                config('services.razorpay.secret')
            );

            $order = $api->order->create([
                'amount' => (int) $data['amount'] * 100,
                'currency' => 'INR',
            ]);

            $donation = Donation::create([
                'donor_name' => $data['donor_name'],
                'email' => $data['email'] ?? null,
                'phone' => $data['mobile_number'],
                'amount' => (int) $data['amount'],
                'message' => $data['message'] ?? null,
                'razorpay_order_id' => $order['id'],
                'status' => 'created',
            ]);

            return response()->json([
                'key' => config('services.razorpay.key'),
                'order_id' => $order['id'],
                'donation_id' => $donation->id,
            ]);
        } catch (\Throwable $e) {
            \Log::error('Donation create failed', [
                'message' => $e->getMessage(),
            ]);
            return response()->json(['message' => 'Donation failed'], 500);
        }
    }

    public function verify(Request $request)
    {
        $data = $request->validate([
            'donation_id' => 'required|exists:donations,id',
            'razorpay_order_id' => 'required|string',
            'razorpay_payment_id' => 'required|string',
            'razorpay_signature' => 'required|string',
        ]);

        try {
            $api = new Api(
                config('services.razorpay.key'),
                config('services.razorpay.secret')
            );

            $api->utility->verifyPaymentSignature([
                'razorpay_order_id' => $data['razorpay_order_id'],
                'razorpay_payment_id' => $data['razorpay_payment_id'],
                'razorpay_signature' => $data['razorpay_signature'],
            ]);

            $donation = Donation::findOrFail($data['donation_id']);
            $donation->update([
                'razorpay_order_id' => $data['razorpay_order_id'],
                'razorpay_payment_id' => $data['razorpay_payment_id'],
                'razorpay_signature' => $data['razorpay_signature'],
                'status' => 'success',
            ]);

            return response()->json(['message' => 'Payment verified']);
        } catch (\Throwable $e) {
            \Log::error('Donation verify failed', [
                'message' => $e->getMessage(),
            ]);
            return response()->json(['message' => 'Verification failed'], 500);
        }
    }

    /**
     * Check payment status for an order (e.g. after QR/UPI pay when handler didn't run).
     * Fetches payments from Razorpay for the donation's order; if any payment is captured, updates donation.
     */
    public function checkPaymentStatus(Request $request)
    {
        $data = $request->validate([
            'donation_id' => 'required|exists:donations,id',
        ]);

        $donation = Donation::findOrFail($data['donation_id']);

        if ($donation->status === 'success') {
            return response()->json(['success' => true, 'message' => 'Already verified']);
        }

        $orderId = $donation->razorpay_order_id;
        if (!$orderId) {
            return response()->json(['success' => false, 'message' => 'No order linked'], 400);
        }

        try {
            $key = config('services.razorpay.key');
            $secret = config('services.razorpay.secret');
            $response = Http::withBasicAuth($key, $secret)
                ->get("https://api.razorpay.com/v1/orders/{$orderId}/payments");

            if (!$response->successful()) {
                return response()->json(['success' => false, 'message' => 'Could not fetch payments'], 500);
            }

            $body = $response->json();
            $items = $body['items'] ?? [];
            if (empty($items)) {
                return response()->json(['success' => false, 'message' => 'No payments found']);
            }

            foreach ($items as $payment) {
                if (isset($payment['status']) && $payment['status'] === 'captured') {
                    $donation->update([
                        'razorpay_payment_id' => $payment['id'],
                        'status' => 'success',
                    ]);
                    return response()->json(['success' => true, 'message' => 'Payment verified']);
                }
            }

            return response()->json(['success' => false, 'message' => 'Payment not yet captured']);
        } catch (\Throwable $e) {
            \Log::error('Check payment status failed', [
                'donation_id' => $donation->id,
                'message' => $e->getMessage(),
            ]);
            return response()->json(['success' => false, 'message' => 'Could not check status'], 500);
        }
    }
}
