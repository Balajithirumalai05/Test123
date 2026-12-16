<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Razorpay\Api\Api;
use App\Models\IlakkiyaDonation;
use App\Models\IlakkiyaSubscription;
use App\Models\IlakkiyaPlan as Plan;

class IlakkiyaDonationController extends Controller
{
    private function getApi()
    {
        return new Api(
            config('services.razorpay_ilakkiya.key'),
            config('services.razorpay_ilakkiya.secret')
        );
    }

    /* ================= ONE-TIME DONATION ================= */
    public function createOrder(Request $request)
    {
        $data = $request->validate([
            'amount' => 'required|numeric|min:1',
            'donor_name' => 'required|string|max:255',
            'mobile_number' => 'required|string|max:30',
            'email' => 'nullable|email',
            'message' => 'nullable|string|max:1000',
        ]);

        try {
            $api = $this->getApi();

            $order = $api->order->create([
                'amount' => (int) $data['amount'] * 100,
                'currency' => 'INR',
            ]);

            $donation = IlakkiyaDonation::create([
                'donor_name' => $data['donor_name'],
                'email' => $data['email'] ?? null,
                'phone' => $data['mobile_number'],
                'amount' => (int) $data['amount'],
                'message' => $data['message'] ?? null,
                'razorpay_order_id' => $order['id'],
                'status' => 'created',
            ]);

            return response()->json([
                'key' => config('services.razorpay_ilakkiya.key'),
                'order_id' => $order['id'],
                'donation_id' => $donation->id,
            ]);
        } catch (\Throwable $e) {
            \Log::error('Ilakkiya Donation create failed', ['message' => $e->getMessage()]);
            return response()->json(['message' => 'Donation failed'], 500);
        }
    }

    public function verify(Request $request)
    {
        $data = $request->validate([
            'donation_id' => 'required|exists:ilakkiya_donations,id',
            'razorpay_order_id' => 'required|string',
            'razorpay_payment_id' => 'required|string',
            'razorpay_signature' => 'required|string',
        ]);

        try {
            $api = $this->getApi();

            $api->utility->verifyPaymentSignature([
                'razorpay_order_id' => $data['razorpay_order_id'],
                'razorpay_payment_id' => $data['razorpay_payment_id'],
                'razorpay_signature' => $data['razorpay_signature'],
            ]);

            $donation = IlakkiyaDonation::findOrFail($data['donation_id']);
            $donation->update([
                'razorpay_payment_id' => $data['razorpay_payment_id'],
                'razorpay_signature' => $data['razorpay_signature'],
                'status' => 'success',
            ]);

            return response()->json(['message' => 'Payment verified']);
        } catch (\Throwable $e) {
            \Log::error('Ilakkiya Donation verify failed', ['message' => $e->getMessage()]);
            return response()->json(['message' => 'Verification failed'], 500);
        }
    }

    public function checkPaymentStatus(Request $request)
    {
        $data = $request->validate([
            'donation_id' => 'required|exists:ilakkiya_donations,id',
        ]);

        $donation = IlakkiyaDonation::findOrFail($data['donation_id']);

        if ($donation->status === 'success') {
            return response()->json(['success' => true, 'message' => 'Already verified']);
        }

        $orderId = $donation->razorpay_order_id;
        try {
            $key = config('services.razorpay_ilakkiya.key');
            $secret = config('services.razorpay_ilakkiya.secret');
            $response = Http::withBasicAuth($key, $secret)
                ->get("https://api.razorpay.com/v1/orders/{$orderId}/payments");

            if ($response->successful()) {
                $items = $response->json()['items'] ?? [];
                foreach ($items as $payment) {
                    if (isset($payment['status']) && $payment['status'] === 'captured') {
                        $donation->update([
                            'razorpay_payment_id' => $payment['id'],
                            'status' => 'success',
                        ]);
                        return response()->json(['success' => true, 'message' => 'Payment verified']);
                    }
                }
            }
            return response()->json(['success' => false, 'message' => 'Payment not yet captured']);
        } catch (\Throwable $e) {
            \Log::error('Ilakkiya Check status failed', ['message' => $e->getMessage()]);
            return response()->json(['success' => false, 'message' => 'Could not check status'], 500);
        }
    }

    /* ================= SUBSCRIPTION DONATION ================= */
    public function createSubscription(Request $request)
    {
        $data = $request->validate([
            'plan_id' => 'required|exists:ilakkiya_plans,id',
            'donor_name' => 'required|string',
            'mobile_number' => 'required|string',
            'email' => 'nullable|email',
        ]);

        $data['email'] = $data['email'] ?? '';
        $plan = Plan::findOrFail($data['plan_id']);
        $api = $this->getApi();

        if (!$plan->razorpay_plan_id) {
             // For simplicity, we assume plans are managed via Admin. 
             // If plan doesn't exist in Razorpay, we can auto-create it using Ilakkiya keys.
             try {
                $razorpayPlan = $api->plan->create([
                    'period' => 'monthly',
                    'interval' => 1,
                    'item' => [
                        'name' => $plan->name . " (Ilakkiya)",
                        'amount' => (int) $plan->amount * 100,
                        'currency' => 'INR',
                        'description' => $plan->description ?? 'Literary Support Plan',
                    ],
                ]);
                $plan->razorpay_plan_id = $razorpayPlan['id'];
                $plan->save();
             } catch (\Throwable $e) {
                return response()->json(['message' => 'Failed to create plan in Razorpay'], 500);
             }
        }

        try {
            $subscription = $api->subscription->create([
                'plan_id' => $plan->razorpay_plan_id,
                'quantity' => 1,
                'customer_notify' => 1,
                'total_count' => 60,
            ]);

            return response()->json([
                'subscription_id' => $subscription['id'],
                'razorpay_key' => config('services.razorpay_ilakkiya.key'),
            ]);
        } catch (\Throwable $e) {
            return response()->json(['message' => 'Subscription failed', 'error' => $e->getMessage()], 500);
        }
    }

    public function verifySubscription(Request $request)
    {
        $data = $request->validate([
            'razorpay_subscription_id' => 'required|string',
            'razorpay_payment_id' => 'required|string',
            'razorpay_signature' => 'required|string',
            'plan_id' => 'required|exists:ilakkiya_plans,id',
            'donor_name' => 'required|string',
            'mobile_number' => 'required|string',
            'email' => 'nullable|email',
        ]);

        $data['email'] = $data['email'] ?? '';

        try {
            $expected = hash_hmac(
                'sha256',
                $data['razorpay_payment_id'] . '|' . $data['razorpay_subscription_id'],
                config('services.razorpay_ilakkiya.secret')
            );

            if (!hash_equals($expected, $data['razorpay_signature'])) {
                return response()->json(['message' => 'Invalid signature'], 422);
            }

            IlakkiyaSubscription::updateOrCreate(
                ['razorpay_subscription_id' => $data['razorpay_subscription_id']],
                [
                    'plan_id' => $data['plan_id'],
                    'donor_name' => $data['donor_name'],
                    'email' => $data['email'],
                    'phone' => $data['mobile_number'],
                    'razorpay_payment_id' => $data['razorpay_payment_id'],
                    'status' => 'active',
                ]
            );

            return response()->json(['message' => 'Subscription verified']);
        } catch (\Throwable $e) {
            return response()->json(['message' => 'Verification failed'], 500);
        }
    }

    public function checkSubscriptionPaymentStatus(Request $request)
    {
        $data = $request->validate([
            'razorpay_subscription_id' => 'required|string',
            'plan_id' => 'nullable|exists:ilakkiya_plans,id',
            'donor_name' => 'nullable|string',
            'mobile_number' => 'nullable|string',
            'email' => 'nullable|email',
        ]);

        $razorpaySubId = $data['razorpay_subscription_id'];
        $subscription = IlakkiyaSubscription::where('razorpay_subscription_id', $razorpaySubId)->first();

        if ($subscription && strtolower($subscription->status ?? '') === 'active') {
            return response()->json(['success' => true, 'message' => 'Already active']);
        }

        try {
            $key = config('services.razorpay_ilakkiya.key');
            $secret = config('services.razorpay_ilakkiya.secret');

            $response = Http::withBasicAuth($key, $secret)
                ->get("https://api.razorpay.com/v1/subscriptions/{$razorpaySubId}");

            if ($response->successful() && strtolower($response->json()['status'] ?? '') === 'active') {
                IlakkiyaSubscription::updateOrCreate(
                    ['razorpay_subscription_id' => $razorpaySubId],
                    [
                        'plan_id' => $data['plan_id'] ?? $subscription->plan_id ?? null,
                        'donor_name' => $data['donor_name'] ?? $subscription->donor_name ?? '',
                        'email' => $data['email'] ?? $subscription->email ?? '',
                        'phone' => $data['mobile_number'] ?? $subscription->phone ?? '',
                        'status' => 'active',
                    ]
                );
                return response()->json(['success' => true, 'message' => 'Subscription active']);
            }
            return response()->json(['success' => false, 'message' => 'Payment not yet active']);
        } catch (\Throwable $e) {
            return response()->json(['success' => false, 'message' => 'Could not check status'], 500);
        }
    }
}
