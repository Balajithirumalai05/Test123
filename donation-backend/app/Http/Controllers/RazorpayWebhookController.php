<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Razorpay\Api\Api;
use Razorpay\Api\Errors\SignatureVerificationError;
use App\Models\Subscription;
use App\Models\Donation;
use App\Models\Payment;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;

class RazorpayWebhookController extends Controller
{
    public function handle(Request $request)
    {
        $payload = $request->getContent();
        $signature = $request->header('X-Razorpay-Signature');

        // ✅ Verify Razorpay webhook signature
        try {
            $api = new Api(
                config('services.razorpay.key'),
                config('services.razorpay.secret')
            );

            $api->utility->verifyWebhookSignature(
                $payload,
                $signature,
                env('RAZORPAY_WEBHOOK_SECRET')
            );
        } catch (SignatureVerificationError $e) {
            Log::error('❌ Razorpay Webhook Signature Verification Failed');
            return response()->json(['status' => 'invalid signature'], 400);
        }

        $event = json_decode($payload);

        Log::info('📩 Razorpay Webhook Received: ' . $event->event);

        // =========================================================
        // 🔁 SUBSCRIPTION STATUS EVENTS
        // =========================================================

        if ($event->event === 'subscription.activated') {
            $subscriptionId = $event->payload->subscription->entity->id;

            Subscription::where('razorpay_subscription_id', $subscriptionId)
                ->update(['status' => 'active']);
        }

        if ($event->event === 'subscription.cancelled') {
            $subscriptionId = $event->payload->subscription->entity->id;

            Subscription::where('razorpay_subscription_id', $subscriptionId)
                ->update(['status' => 'cancelled']);
        }

        if ($event->event === 'subscription.halted') {
            $subscriptionId = $event->payload->subscription->entity->id;

            Subscription::where('razorpay_subscription_id', $subscriptionId)
                ->update(['status' => 'halted']);
        }

        // =========================================================
        // 💰 RECURRING SUBSCRIPTION PAYMENT SUCCESS
        // =========================================================

        if ($event->event === 'invoice.paid') {

            $invoice = $event->payload->invoice->entity;
            $subscriptionId = $invoice->subscription_id;
            $paymentId = $invoice->payment_id;

            $subscription = Subscription::where('razorpay_subscription_id', $subscriptionId)->first();

            if ($subscription) {
                Payment::updateOrCreate(
                    ['razorpay_payment_id' => $paymentId],
                    [
                        'subscription_id' => $subscription->id,
                        'amount' => $invoice->amount / 100,
                        'status' => 'paid',
                        'paid_at' => Carbon::now()
                    ]
                );

                $subscription->update(['status' => 'active']);
            }
        }

        // ❌ RECURRING PAYMENT FAILED
        if ($event->event === 'invoice.payment_failed') {
            $subscriptionId = $event->payload->invoice->entity->subscription_id;

            Subscription::where('razorpay_subscription_id', $subscriptionId)
                ->update(['status' => 'payment_failed']);
        }

        // =========================================================
        // 💳 ONE-TIME DONATION PAYMENT SUCCESS
        // =========================================================

        if ($event->event === 'payment.captured') {

            $payment = $event->payload->payment->entity;
            $orderId = $payment->order_id;

            $donation = Donation::where('razorpay_order_id', $orderId)->first();

            if ($donation) {
                $donation->update([
                    'razorpay_payment_id' => $payment->id,
                    'status' => 'paid'
                ]);

                Payment::updateOrCreate(
                    ['razorpay_payment_id' => $payment->id],
                    [
                        'donation_id' => $donation->id,
                        'amount' => $payment->amount / 100,
                        'status' => 'paid',
                        'paid_at' => Carbon::now()
                    ]
                );
            }
        }

        return response()->json(['status' => 'success']);
    }
}
