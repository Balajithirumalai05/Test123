<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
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
                'email' => $data['email'],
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
}
