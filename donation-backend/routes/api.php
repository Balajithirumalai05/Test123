<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DonationController;
use App\Http\Controllers\Admin\DonationPlanController;
use App\Http\Controllers\SubscriptionController;
use App\Http\Controllers\RazorpayWebhookController;
use App\Http\Controllers\Admin\AdminSubscriptionController;
use App\Http\Controllers\Admin\AdminAuthController;
use App\Http\Controllers\Admin\AdminDonationController;

// Public routes
Route::get('/plans', function () {
    return \App\Models\Plan::where('is_active', true)->get();
});
Route::post('/donation/create-order', [DonationController::class, 'createOrder']);
Route::post('/donation/verify', [DonationController::class, 'verify']);
Route::post('/donation/subscribe', [SubscriptionController::class, 'createSubscription']);
Route::post('/donation/verify-subscription', [SubscriptionController::class, 'verifySubscription']);
Route::post('/razorpay/webhook', [RazorpayWebhookController::class, 'handle']);

// Admin auth (public)
Route::post('/admin/login', [AdminAuthController::class, 'login']);

// Protected admin routes
Route::prefix('admin')->middleware('admin.auth')->group(function () {
    Route::get('/plans', [DonationPlanController::class, 'index']);
    Route::post('/plans', [DonationPlanController::class, 'store']);
    Route::put('/plans/{id}', [DonationPlanController::class, 'update']);
    Route::post('/plans/{id}/toggle', [DonationPlanController::class, 'toggle']);
    Route::delete('/plans/{id}', [DonationPlanController::class, 'destroy']);
    
    Route::get('/subscriptions', [AdminSubscriptionController::class, 'index']);
    Route::post('/subscriptions/{id}/cancel', [AdminSubscriptionController::class, 'cancel']);
    Route::delete('/subscriptions/{id}', [AdminSubscriptionController::class, 'destroy']);
    
    Route::get('/one-time-donations', [AdminDonationController::class, 'index']);
    Route::delete('/one-time-donations/{id}', [AdminDonationController::class, 'destroy']);
});