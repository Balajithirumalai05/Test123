<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Donation;

class AdminDonationController extends Controller
{
    public function index()
    {
        return Donation::whereNotNull('razorpay_payment_id')
            ->latest()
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
    }

    public function destroy($id)
    {
        $donation = Donation::findOrFail($id);
        $donation->delete();

        return response()->json(['message' => 'Donation deleted']);
    }
}
