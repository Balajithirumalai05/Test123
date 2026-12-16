<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Razorpay\Api\Api;
use Razorpay\Api\Errors\SignatureVerificationError;
use App\Models\Subscription;
use App\Models\Donation;
use Illuminate\Support\Facades\Log;

class RazorpayWebhookController extends Controller
{
    public function handle(Request $request)
    {
        $payload = $request->getContent();
        $signature = $request->header('X-Razorpay-Signature');

        if (empty($payload) || empty($signature)) {
            Log::warning('Razorpay Webhook: missing payload or X-Razorpay-Signature header');
            return response()->json(['status' => 'bad request'], 400);
        }

        $webhookSecret = config('services.razorpay.webhook_secret') ?? env('RAZORPAY_WEBHOOK_SECRET');
        if (empty($webhookSecret)) {
            Log::error('Razorpay Webhook: RAZORPAY_WEBHOOK_SECRET is not set in .env');
            return response()->json(['status' => 'server misconfiguration'], 500);
        }

        try {
            $api = new Api(
                config('services.razorpay.key'),
                config('services.razorpay.secret')
            );
            $api->utility->verifyWebhookSignature($payload, $signature, $webhookSecret);
        } catch (SignatureVerificationError $e) {
            Log::error('Razorpay Webhook: signature verification failed', ['message' => $e->getMessage()]);
            return response()->json(['status' => 'invalid signature'], 400);
        }

        $event = json_decode($payload);
        $eventName = $event->event ?? 'unknown';
        Log::info('Razorpay Webhook received: ' . $eventName);

        try {
            // =========================================================
            // SUBSCRIPTION STATUS EVENTS
            // =========================================================

            if ($event->event === 'subscription.activated') {
                $subscriptionId = $event->payload->subscription->entity->id ?? null;
                if ($subscriptionId) {
                    Subscription::where('razorpay_subscription_id', $subscriptionId)->update(['status' => 'active']);
                }
            }

            if ($event->event === 'subscription.cancelled') {
                $subscriptionId = $event->payload->subscription->entity->id ?? null;
                if ($subscriptionId) {
                    Subscription::where('razorpay_subscription_id', $subscriptionId)->update(['status' => 'cancelled']);
                }
            }

            if ($event->event === 'subscription.halted') {
                $subscriptionId = $event->payload->subscription->entity->id ?? null;
                if ($subscriptionId) {
                    Subscription::where('razorpay_subscription_id', $subscriptionId)->update(['status' => 'halted']);
                }
            }

            // RECURRING SUBSCRIPTION PAYMENT SUCCESS
            if ($event->event === 'invoice.paid') {
                $invoice = $event->payload->invoice->entity;
                $subscriptionId = $invoice->subscription_id ?? null;
                $paymentId = $invoice->payment_id ?? null;
                if ($subscriptionId) {
                    $subscription = Subscription::where('razorpay_subscription_id', $subscriptionId)->first();
                    if ($subscription) {
                        $subscription->update([
                            'status' => 'active',
                            'razorpay_payment_id' => $paymentId ?? $subscription->razorpay_payment_id,
                        ]);
                    }
                }
            }

            // RECURRING PAYMENT FAILED
            if ($event->event === 'invoice.payment_failed') {
                $subscriptionId = $event->payload->invoice->entity->subscription_id ?? null;
                if ($subscriptionId) {
                    Subscription::where('razorpay_subscription_id', $subscriptionId)->update(['status' => 'payment_failed']);
                }
            }

            // ONE-TIME DONATION PAYMENT SUCCESS
            if ($event->event === 'payment.captured') {
                $payment = $event->payload->payment->entity;
                $orderId = $payment->order_id ?? null;
                if ($orderId) {
                    $donation = Donation::where('razorpay_order_id', $orderId)->first();
                    if ($donation) {
                        $donation->update([
                            'razorpay_payment_id' => $payment->id,
                            'status' => 'paid',
                        ]);
                    }
                }
            }
        } catch (\Throwable $e) {
            Log::error('Razorpay Webhook processing failed', [
                'event' => $eventName,
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);
            return response()->json(['status' => 'error', 'message' => $e->getMessage()], 500);
        }

        return response()->json(['status' => 'success']);
    }
}
