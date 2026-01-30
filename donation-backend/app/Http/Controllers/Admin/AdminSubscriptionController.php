<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Razorpay\Api\Api;
use App\Models\Subscription;

class AdminSubscriptionController extends Controller
{
    public function index()
    {
        return Subscription::with('plan')
            ->latest()
            ->get()
            ->map(function ($sub) {
                return [
                    'id' => $sub->id,
                    'donor_name' => $sub->donor_name,
                    'email' => $sub->email,
                    'phone' => $sub->phone,
                    'plan_name' => $sub->plan->name ?? null,
                    'amount' => $sub->plan->amount ?? null,
                    'razorpay_subscription_id' => $sub->razorpay_subscription_id,
                    'razorpay_payment_id' => $sub->razorpay_payment_id,
                    'status' => $sub->status,
                    'created_at' => $sub->created_at->format('d M Y h:i A'),
                    'created_at_iso' => $sub->created_at->toIso8601String(),
                ];
            });
    }

    public function cancel($id)
    {
        $subscription = Subscription::findOrFail($id);

        $api = new Api(
            config('services.razorpay.key'),
            config('services.razorpay.secret')
        );

        // Cancel in Razorpay
        $api->subscription->fetch($subscription->razorpay_subscription_id)
            ->cancel(['cancel_at_cycle_end' => 0]);

        // Update locally
        $subscription->update([
            'status' => 'cancelled'
        ]);


        return response()->json([
            'message' => 'Subscription cancelled successfully'
        ]);
    }

    public function destroy($id)
    {
        $subscription = Subscription::findOrFail($id);
        $subscription->delete();

        return response()->json([
            'message' => 'Subscription deleted successfully'
        ]);
    }
}
