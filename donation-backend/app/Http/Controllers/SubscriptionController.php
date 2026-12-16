<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Razorpay\Api\Api;
use App\Models\Plan;
use App\Models\Subscription;

class SubscriptionController extends Controller
{
    public function createSubscription(Request $request)
    {
        $data = $request->validate([
            'plan_id' => 'required|exists:plans,id',
            'donor_name' => 'required|string',
            'mobile_number' => 'required|string',
            'email' => 'nullable|email',
        ]);

        // Fallback to empty string for older schemas where email is NOT NULL.
        $data['email'] = $data['email'] ?? '';

        $plan = Plan::findOrFail($data['plan_id']);

        $api = new Api(
            config('services.razorpay.key'),
            config('services.razorpay.secret')
        );

        // Automatically create and link Razorpay plan if missing
        if (!$plan->razorpay_plan_id) {
            try {
                $razorpayPlan = $api->plan->create([
                    'period' => 'monthly',
                    'interval' => 1,
                    'item' => [
                        'name' => $plan->name,
                        'amount' => (int) $plan->amount * 100,
                        'currency' => 'INR',
                        'description' => $plan->description ?? 'Monthly Donation Plan',
                    ],
                ]);

                $plan->razorpay_plan_id = $razorpayPlan['id'];
                $plan->save();

                \Log::info('Auto-linked plan to Razorpay', [
                    'plan_id' => $plan->id,
                    'razorpay_plan_id' => $plan->razorpay_plan_id,
                ]);
            } catch (\Throwable $e) {
                \Log::error('Auto-link plan to Razorpay failed', [
                    'plan_id' => $plan->id,
                    'message' => $e->getMessage(),
                ]);
                return response()->json([
                    'message' => 'Failed to create plan in Razorpay. Please contact admin.',
                    'error' => $e->getMessage(),
                ], 500);
            }
        }

        try {
            $subscription = $api->subscription->create([
                'plan_id' => $plan->razorpay_plan_id,
                'quantity' => 1,
                'customer_notify' => 1,
                'total_count' => 60,
            ]);

            // Do NOT save to DB here — record is created only after payment in verifySubscription
            return response()->json([
                'subscription_id' => $subscription['id'],
                'razorpay_key' => config('services.razorpay.key'),
            ]);
        } catch (\Throwable $e) {
            $errorMessage = $e->getMessage();
            
            // Check if error is due to invalid/missing Razorpay plan ID
            $isPlanNotFoundError = stripos($errorMessage, 'id provided does not exist') !== false 
                || stripos($errorMessage, 'does not exist') !== false
                || stripos($errorMessage, 'invalid plan') !== false
                || stripos($errorMessage, 'plan not found') !== false;
            
            // If plan_id exists but Razorpay says it doesn't exist, auto-relink
            if ($isPlanNotFoundError && $plan->razorpay_plan_id) {
                \Log::warning('Razorpay plan ID invalid, attempting auto-relink', [
                    'plan_id' => $plan->id,
                    'razorpay_plan_id' => $plan->razorpay_plan_id,
                    'error' => $errorMessage,
                ]);
                
                try {
                    // Create new plan in Razorpay
                    $razorpayPlan = $api->plan->create([
                        'period' => 'monthly',
                        'interval' => 1,
                        'item' => [
                            'name' => $plan->name,
                            'amount' => (int) $plan->amount * 100,
                            'currency' => 'INR',
                            'description' => $plan->description ?? 'Monthly Donation Plan',
                        ],
                    ]);

                    // Update plan with new Razorpay plan ID
                    $oldRazorpayPlanId = $plan->razorpay_plan_id;
                    $plan->razorpay_plan_id = $razorpayPlan['id'];
                    $plan->save();

                    \Log::info('Auto-relinked plan to Razorpay after error', [
                        'plan_id' => $plan->id,
                        'old_razorpay_plan_id' => $oldRazorpayPlanId,
                        'new_razorpay_plan_id' => $razorpayPlan['id'],
                    ]);

                    // Retry subscription creation with new plan ID
                    $subscription = $api->subscription->create([
                        'plan_id' => $plan->razorpay_plan_id,
                        'quantity' => 1,
                        'customer_notify' => 1,
                        'total_count' => 60,
                    ]);

                    return response()->json([
                        'subscription_id' => $subscription['id'],
                        'razorpay_key' => config('services.razorpay.key'),
                    ]);
                } catch (\Throwable $relinkError) {
                    \Log::error('Auto-relink failed', [
                        'plan_id' => $plan->id,
                        'original_error' => $errorMessage,
                        'relink_error' => $relinkError->getMessage(),
                    ]);
                    return response()->json([
                        'message' => 'Failed to create plan in Razorpay. Please contact admin.',
                        'error' => $relinkError->getMessage(),
                    ], 500);
                }
            }
            
            // For other errors, return as before
            \Log::error('Subscription create failed', [
                'message' => $errorMessage,
                'trace' => $e->getTraceAsString(),
            ]);
            return response()->json([
                'message' => 'Subscription failed',
                'error' => $errorMessage,
            ], 500);
        }
    }

    public function verifySubscription(Request $request)
    {
        $data = $request->validate([
            'razorpay_subscription_id' => 'required|string',
            'razorpay_payment_id' => 'required|string',
            'razorpay_signature' => 'required|string',
            'plan_id' => 'required|exists:plans,id',
            'donor_name' => 'required|string',
            'mobile_number' => 'required|string',
            'email' => 'nullable|email',
        ]);

        $data['email'] = $data['email'] ?? '';

        try {
            $expected = hash_hmac(
                'sha256',
                $data['razorpay_payment_id'] . '|' . $data['razorpay_subscription_id'],
                config('services.razorpay.secret')
            );

            if (!hash_equals($expected, $data['razorpay_signature'])) {
                return response()->json(['message' => 'Invalid signature'], 422);
            }

            // Create or update only after payment is verified (avoids duplicates and saves only paid users)
            Subscription::updateOrCreate(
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
            \Log::error('Subscription verify failed', [
                'message' => $e->getMessage(),
            ]);
            return response()->json(['message' => 'Verification failed'], 500);
        }
    }

    /**
     * Check subscription payment status (e.g. after QR/UPI pay when handler didn't run).
     * Accepts razorpay_subscription_id; optionally donor details to create record if payment is active.
     */
    public function checkSubscriptionPaymentStatus(Request $request)
    {
        $data = $request->validate([
            'razorpay_subscription_id' => 'required|string',
            'plan_id' => 'nullable|exists:plans,id',
            'donor_name' => 'nullable|string',
            'mobile_number' => 'nullable|string',
            'email' => 'nullable|email',
        ]);

        $razorpaySubId = $data['razorpay_subscription_id'];
        $subscription = Subscription::where('razorpay_subscription_id', $razorpaySubId)->first();

        if ($subscription && strtolower($subscription->status ?? '') === 'active') {
            return response()->json(['success' => true, 'message' => 'Already active']);
        }

        try {
            $key = config('services.razorpay.key');
            $secret = config('services.razorpay.secret');

            $response = Http::withBasicAuth($key, $secret)
                ->get("https://api.razorpay.com/v1/subscriptions/{$razorpaySubId}");

            if (!$response->successful()) {
                return response()->json(['success' => false, 'message' => 'Could not fetch subscription'], 500);
            }

            $sub = $response->json();
            $status = $sub['status'] ?? '';

            if (strtolower($status) === 'active') {
                $paymentId = $subscription->razorpay_payment_id ?? null;
                if (!$paymentId) {
                    $invResponse = Http::withBasicAuth($key, $secret)
                        ->get("https://api.razorpay.com/v1/subscriptions/{$razorpaySubId}/invoices");
                    if ($invResponse->successful()) {
                        $items = $invResponse->json()['items'] ?? [];
                        foreach ($items as $inv) {
                            $paid = (isset($inv['status']) && strtolower($inv['status']) === 'paid')
                                || (isset($inv['payment_id']) && $inv['payment_id']);
                            if ($paid && !empty($inv['payment_id'])) {
                                $paymentId = $inv['payment_id'];
                                break;
                            }
                        }
                    }
                }
                $donorName = $data['donor_name'] ?? $subscription->donor_name ?? '';
                $mobile = $data['mobile_number'] ?? $subscription->phone ?? '';
                $email = $data['email'] ?? $subscription->email ?? '';
                $planId = $data['plan_id'] ?? $subscription->plan_id ?? null;
                if (!$planId && !empty($sub['plan_id'])) {
                    $plan = Plan::where('razorpay_plan_id', $sub['plan_id'])->first();
                    $planId = $plan ? $plan->id : null;
                }
                if (!$subscription && (!$planId || !$donorName || !$mobile)) {
                    return response()->json(['success' => false, 'message' => 'Payment is active. Please enter name and mobile and click Check payment status again.']);
                }
                Subscription::updateOrCreate(
                    ['razorpay_subscription_id' => $razorpaySubId],
                    [
                        'plan_id' => $planId,
                        'donor_name' => $donorName,
                        'email' => $email,
                        'phone' => $mobile,
                        'razorpay_payment_id' => $paymentId,
                        'status' => 'active',
                    ]
                );
                return response()->json(['success' => true, 'message' => 'Subscription active']);
            }

            return response()->json(['success' => false, 'message' => 'Payment not yet active']);
        } catch (\Throwable $e) {
            \Log::error('Check subscription payment status failed', [
                'razorpay_subscription_id' => $razorpaySubId,
                'message' => $e->getMessage(),
            ]);
            return response()->json(['success' => false, 'message' => 'Could not check status'], 500);
        }
    }
}
