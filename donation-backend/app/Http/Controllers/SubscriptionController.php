<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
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

        if (!$plan->razorpay_plan_id) {
            return response()->json(['message' => 'Plan not configured'], 422);
        }

        try {
            $api = new Api(
                config('services.razorpay.key'),
                config('services.razorpay.secret')
            );

            $subscription = $api->subscription->create([
                'plan_id' => $plan->razorpay_plan_id,
                'customer_notify' => 1,
                'total_count' => 60,
            ]);

            $sub = Subscription::create([
                'plan_id' => $plan->id,
                'donor_name' => $data['donor_name'],
                'email' => $data['email'],
                'phone' => $data['mobile_number'],
                'razorpay_subscription_id' => $subscription['id'],
                'status' => 'created',
            ]);

            return response()->json([
                'subscription_id' => $subscription['id'],
                'razorpay_key' => config('services.razorpay.key'),
                'db_subscription_id' => $sub->id,
            ]);
        } catch (\Throwable $e) {
            \Log::error('Subscription create failed', [
                'message' => $e->getMessage(),
            ]);
            return response()->json(['message' => 'Subscription failed'], 500);
        }
    }

    public function verifySubscription(Request $request)
    {
        $data = $request->validate([
            'subscription_id' => 'required|exists:subscriptions,id',
            'razorpay_subscription_id' => 'required|string',
            'razorpay_payment_id' => 'required|string',
            'razorpay_signature' => 'required|string',
        ]);

        try {
            $expected = hash_hmac(
                'sha256',
                $data['razorpay_payment_id'] . '|' . $data['razorpay_subscription_id'],
                config('services.razorpay.secret')
            );

            if (!hash_equals($expected, $data['razorpay_signature'])) {
                return response()->json(['message' => 'Invalid signature'], 422);
            }

            $subscription = Subscription::findOrFail($data['subscription_id']);
            $subscription->update([
                'razorpay_subscription_id' => $data['razorpay_subscription_id'],
                'razorpay_payment_id' => $data['razorpay_payment_id'],
                'status' => 'active',
            ]);

            return response()->json(['message' => 'Subscription verified']);
        } catch (\Throwable $e) {
            \Log::error('Subscription verify failed', [
                'message' => $e->getMessage(),
            ]);
            return response()->json(['message' => 'Verification failed'], 500);
        }
    }
}
