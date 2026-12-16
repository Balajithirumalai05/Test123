<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DonationController;
use App\Http\Controllers\Admin\DonationPlanController;
use App\Http\Controllers\SubscriptionController;
use App\Http\Controllers\RazorpayWebhookController;
use App\Http\Controllers\Admin\AdminSubscriptionController;
use App\Http\Controllers\Admin\AdminAuthController;
use App\Http\Controllers\Admin\AdminDonationController;
use App\Http\Controllers\PublicationController;
use App\Http\Controllers\MembershipController;
use App\Http\Controllers\IlakkiyaDonationController;
use App\Http\Controllers\PadhipagamController;
use App\Http\Controllers\IlakkiyaNominationController;
use App\Http\Controllers\MakkalIyakkamController;
use App\Http\Controllers\AadharikaMemberController;
use App\Http\Controllers\NewsletterController;


// Public routes
Route::get('/publications', [PublicationController::class, 'index']);
Route::get('/ilakkiya-awards', [\App\Http\Controllers\IlakkiyaAwardController::class, 'index']);
Route::get('/ilakkiya-nominations', [IlakkiyaNominationController::class, 'index']);

// Newsletters (public)
Route::get('/newsletters', [NewsletterController::class, 'index']);
Route::post('/ilakkiya-nominations', [IlakkiyaNominationController::class, 'store']);

// Aadharika Supporters (Public)
Route::post('/aadharika/supporters', [AadharikaMemberController::class, 'store']);
Route::get('/aadharika/supporters/count', [AadharikaMemberController::class, 'count']);
Route::get('/aadharika/supporters/names', [AadharikaMemberController::class, 'names']);

// ── Unified public names endpoint (all 5 portals) ──
Route::get('/public/all-names', function () {
    $entries = collect();

    // 1. அறக்கட்டளை — one-time donors (paid)
    \App\Models\Donation::where('status', 'paid')
        ->whereNotNull('donor_name')->where('donor_name', '!=', '')
        ->select('donor_name as name')->get()
        ->each(fn($r) => $entries->push(['name' => $r->name, 'subtitle' => 'நன்கொடையாளர்']));

    // 2. அறக்கட்டளை — monthly subscribers (active/authenticated)
    \App\Models\Subscription::whereIn('status', ['active', 'authenticated'])
        ->whereNotNull('donor_name')->where('donor_name', '!=', '')
        ->select('donor_name as name')->get()
        ->each(fn($r) => $entries->push(['name' => $r->name, 'subtitle' => 'மாத நன்கொடையாளர்']));

    // 3. அறக்கட்டளை — memberships
    \App\Models\Membership::whereNotNull('name')->where('name', '!=', '')
        ->select('name')->get()
        ->each(fn($r) => $entries->push(['name' => $r->name, 'subtitle' => 'உறுப்பினர்']));

    // 4. இலக்கிய அமைப்பு — one-time donors (paid)
    \App\Models\IlakkiyaDonation::where('status', 'paid')
        ->whereNotNull('donor_name')->where('donor_name', '!=', '')
        ->select('donor_name as name')->get()
        ->each(fn($r) => $entries->push(['name' => $r->name, 'subtitle' => 'இலக்கிய ஆதரவாளர்']));

    // 5. இலக்கிய அமைப்பு — subscriptions (active/authenticated)
    \App\Models\IlakkiyaSubscription::whereIn('status', ['active', 'authenticated'])
        ->whereNotNull('donor_name')->where('donor_name', '!=', '')
        ->select('donor_name as name')->get()
        ->each(fn($r) => $entries->push(['name' => $r->name, 'subtitle' => 'இலக்கிய உறுப்பினர்']));

    // 6. இலக்கிய அமைப்பு — nominations (approved)
    \App\Models\IlakkiyaNomination::where('status', 'approved')
        ->whereNotNull('name')->where('name', '!=', '')
        ->select('name')->get()
        ->each(fn($r) => $entries->push(['name' => $r->name, 'subtitle' => 'இலக்கிய விருது பெறுநர்']));

    // 7. பதிப்பகம் — book buyers (paid)
    \App\Models\PadhipagamOrder::where('status', 'paid')
        ->whereNotNull('buyer_name')->where('buyer_name', '!=', '')
        ->select('buyer_name as name')->get()
        ->each(fn($r) => $entries->push(['name' => $r->name, 'subtitle' => 'நூல் வாங்கியவர்']));

    // 8. மக்கள் இயக்கம் — aadharika legacy supporters
    \App\Models\AadharikaMember::whereNotNull('name')->where('name', '!=', '')
        ->select('name')->get()
        ->each(fn($r) => $entries->push(['name' => $r->name, 'subtitle' => 'ஆதரிப்பாளர்']));

    // 9. மக்கள் இயக்கம் — new members
    \App\Models\MakkalIyakkamMember::whereNotNull('name')->where('name', '!=', '')
        ->select('name')->get()
        ->each(fn($r) => $entries->push(['name' => $r->name, 'subtitle' => 'மக்கள் இயக்க உறுப்பினர்']));

    return response()->json([
        'entries' => $entries->shuffle()->values(),
        'total'   => $entries->count(),
    ]);
});

// Makkal Iyakkam Public: join movement
Route::post('/makkal-iyakkam/join', [MakkalIyakkamController::class, 'store']);
Route::post('/memberships', [MembershipController::class, 'store']);

// Ilakkiya Donations (Separate)
Route::post('/ilakkiya/donation/create-order', [IlakkiyaDonationController::class, 'createOrder']);
Route::post('/ilakkiya/donation/verify', [IlakkiyaDonationController::class, 'verify']);
Route::post('/ilakkiya/donation/check-payment-status', [IlakkiyaDonationController::class, 'checkPaymentStatus']);
Route::post('/ilakkiya/donation/subscribe', [IlakkiyaDonationController::class, 'createSubscription']);
Route::post('/ilakkiya/donation/verify-subscription', [IlakkiyaDonationController::class, 'verifySubscription']);
Route::post('/ilakkiya/donation/check-subscription-status', [IlakkiyaDonationController::class, 'checkSubscriptionPaymentStatus']);

Route::get('/plans', function () {
    return \App\Models\Plan::where('is_active', true)
        ->withCount(['subscriptions' => function ($query) {
            $query->whereIn('status', ['active', 'authenticated']);
        }])
        ->get()
        ->map(function ($plan) {
            return [
                'id' => $plan->id,
                'name' => $plan->name,
                'amount' => $plan->amount,
                'description' => $plan->description,
                'razorpay_plan_id' => $plan->razorpay_plan_id,
                'subscriptions_count' => $plan->subscriptions_count ?? 0,
            ];
        });
});
Route::post('/donation/create-order', [DonationController::class, 'createOrder']);
Route::post('/donation/verify', [DonationController::class, 'verify']);
Route::post('/donation/check-payment-status', [DonationController::class, 'checkPaymentStatus']);
Route::post('/donation/subscribe', [SubscriptionController::class, 'createSubscription']);
Route::post('/donation/verify-subscription', [SubscriptionController::class, 'verifySubscription']);
Route::post('/donation/check-subscription-payment-status', [SubscriptionController::class, 'checkSubscriptionPaymentStatus']);
Route::post('/razorpay/webhook', [RazorpayWebhookController::class, 'handle']);

Route::get('/ilakkiya-plans', function () {
    return \App\Models\IlakkiyaPlan::where('is_active', true)
        ->withCount(['subscriptions' => function ($query) {
            $query->whereIn('status', ['active', 'authenticated']);
        }])
        ->get()
        ->map(function ($plan) {
            return [
                'id' => $plan->id,
                'name' => $plan->name,
                'amount' => $plan->amount,
                'description' => $plan->description,
                'razorpay_plan_id' => $plan->razorpay_plan_id,
                'subscriptions_count' => $plan->subscriptions_count ?? 0,
            ];
        });
});

// Admin auth (public)
Route::post('/admin/login', [AdminAuthController::class, 'login']);

// Protected admin routes
Route::prefix('admin')->middleware('admin.auth')->group(function () {
    Route::get('/plans', [DonationPlanController::class, 'index']);
    Route::post('/plans', [DonationPlanController::class, 'store']);
    Route::put('/plans/{id}', [DonationPlanController::class, 'update']);
    Route::post('/plans/{id}/toggle', [DonationPlanController::class, 'toggle']);
    Route::post('/plans/{id}/create-in-razorpay', [DonationPlanController::class, 'createInRazorpay']);
    Route::delete('/plans/{id}', [DonationPlanController::class, 'destroy']);

    Route::get('/ilakkiya-plans', [\App\Http\Controllers\Admin\IlakkiyaPlanController::class, 'index']);
    Route::post('/ilakkiya-plans', [\App\Http\Controllers\Admin\IlakkiyaPlanController::class, 'store']);
    Route::put('/ilakkiya-plans/{id}', [\App\Http\Controllers\Admin\IlakkiyaPlanController::class, 'update']);
    Route::post('/ilakkiya-plans/{id}/toggle', [\App\Http\Controllers\Admin\IlakkiyaPlanController::class, 'toggle']);
    Route::post('/ilakkiya-plans/{id}/create-in-razorpay', [\App\Http\Controllers\Admin\IlakkiyaPlanController::class, 'createInRazorpay']);
    Route::delete('/ilakkiya-plans/{id}', [\App\Http\Controllers\Admin\IlakkiyaPlanController::class, 'destroy']);
    
    Route::get('/subscriptions', [AdminSubscriptionController::class, 'index']);
    Route::post('/subscriptions/{id}/cancel', [AdminSubscriptionController::class, 'cancel']);
    Route::delete('/subscriptions/{id}', [AdminSubscriptionController::class, 'destroy']);
    
    Route::get('/memberships', [MembershipController::class, 'index']);
    Route::put('/memberships/{id}', [MembershipController::class, 'update']);
    Route::delete('/memberships/{id}', [MembershipController::class, 'destroy']);
    
    Route::get('/one-time-donations', [AdminDonationController::class, 'index']);
    Route::delete('/one-time-donations/{id}', [AdminDonationController::class, 'destroy']);

    Route::get('/ilakkiya-donations', function() {
        return \App\Models\IlakkiyaDonation::orderBy('created_at', 'desc')
            ->get()
            ->map(function ($donation) {
                return [
                    'id' => $donation->id,
                    'donor_name' => $donation->donor_name,
                    'email' => $donation->email,
                    'phone' => $donation->phone,
                    'amount' => $donation->amount,
                    'payment_id' => $donation->razorpay_payment_id,
                    'status' => $donation->status,
                    'date' => $donation->created_at->format('d M Y h:i A'),
                    'created_at_iso' => $donation->created_at->toIso8601String(),
                    'payment_type' => 'one_time',
                ];
            });
    });
    Route::delete('/ilakkiya-donations/{id}', function($id) {
        \App\Models\IlakkiyaDonation::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    });
    
    Route::get('/ilakkiya-subscriptions', function() {
        return \App\Models\IlakkiyaSubscription::with('plan')->orderBy('created_at', 'desc')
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
                    'created_at' => $sub->created_at ? $sub->created_at->format('d M Y h:i A') : '',
                    'created_at_iso' => $sub->created_at ? $sub->created_at->toIso8601String() : '',
                ];
            });
    });
    Route::post('/ilakkiya-subscriptions/{id}/cancel', function($id) {
        $sub = \App\Models\IlakkiyaSubscription::findOrFail($id);
        
        try {
            $api = new \Razorpay\Api\Api(
                config('services.razorpay_ilakkiya.key'),
                config('services.razorpay_ilakkiya.secret')
            );
            $api->subscription->fetch($sub->razorpay_subscription_id)
                ->cancel(['cancel_at_cycle_end' => 0]);
        } catch (\Exception $e) {
            \Log::error('Cancel Ilakkiya Sub Failed', ['msg' => $e->getMessage()]);
        }
        
        $sub->update(['status' => 'cancelled']);
        return response()->json(['message' => 'Cancelled']);
    });
    Route::delete('/ilakkiya-subscriptions/{id}', function($id) {
        \App\Models\IlakkiyaSubscription::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    });

    // Publications
    Route::get('/publications', [PublicationController::class, 'index']);
    Route::post('/publications', [PublicationController::class, 'store']);
    Route::post('/publications/{publication}/update', [PublicationController::class, 'updatePost']);
    Route::put('/publications/{publication}', [PublicationController::class, 'update']);
    Route::delete('/publications/{publication}', [PublicationController::class, 'destroy']);

    // Ilakkiya Awards
    Route::get('/ilakkiya-awards', [\App\Http\Controllers\IlakkiyaAwardController::class, 'index']);
    Route::post('/ilakkiya-awards', [\App\Http\Controllers\IlakkiyaAwardController::class, 'store']);
    Route::post('/ilakkiya-awards/{award}/update', [\App\Http\Controllers\IlakkiyaAwardController::class, 'updatePost']);
    Route::put('/ilakkiya-awards/{award}', [\App\Http\Controllers\IlakkiyaAwardController::class, 'update']);
    Route::delete('/ilakkiya-awards/{award}', [\App\Http\Controllers\IlakkiyaAwardController::class, 'destroy']);

    // Padhipagam Admin
    Route::get('/padhipagam/books', [PadhipagamController::class, 'adminBooks']);
    Route::post('/padhipagam/books', [PadhipagamController::class, 'adminStore']);
    Route::post('/padhipagam/books/{id}/update', [PadhipagamController::class, 'adminUpdate']);
    Route::put('/padhipagam/books/{id}', [PadhipagamController::class, 'adminUpdate']);
    Route::delete('/padhipagam/books/{id}', [PadhipagamController::class, 'adminDestroy']);
    Route::get('/padhipagam/orders', [PadhipagamController::class, 'adminOrders']);

    // Ilakkiya Nominations (Admin)
    Route::get('/ilakkiya-nominations', [IlakkiyaNominationController::class, 'adminIndex']);
    Route::put('/ilakkiya-nominations/{id}', [IlakkiyaNominationController::class, 'adminUpdate']);
    Route::delete('/ilakkiya-nominations/{id}', [IlakkiyaNominationController::class, 'adminDestroy']);

    // Makkal Iyakkam Members (Admin)
    Route::get('/makkal-iyakkam/members', [MakkalIyakkamController::class, 'adminIndex']);
    Route::put('/makkal-iyakkam/members/{id}', [MakkalIyakkamController::class, 'adminUpdate']);
    Route::delete('/makkal-iyakkam/members/{id}', [MakkalIyakkamController::class, 'adminDestroy']);

    // Aadharika Supporters (Admin)
    Route::get('/aadharika/supporters', [AadharikaMemberController::class, 'adminIndex']);
    Route::delete('/aadharika/supporters/{id}', [AadharikaMemberController::class, 'adminDestroy']);

    // Newsletters (Admin)
    Route::post('/newsletters', [NewsletterController::class, 'adminStore']);
    Route::delete('/newsletters/{id}', [NewsletterController::class, 'adminDestroy']);
});

// Padhipagam Public routes
Route::get('/padhipagam/books', [PadhipagamController::class, 'books']);
Route::post('/padhipagam/order/create', [PadhipagamController::class, 'createOrder']);
Route::post('/padhipagam/order/verify', [PadhipagamController::class, 'verify']);
Route::post('/padhipagam/order/check-status', [PadhipagamController::class, 'checkStatus']);