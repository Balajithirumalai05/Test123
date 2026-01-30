<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Plan;   // ✅ correct model
use Razorpay\Api\Api;

class DonationPlanController extends Controller
{
    public function index()
    {
        return Plan::latest()->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'amount' => 'required|numeric|min:1',
            'description' => 'nullable'
        ]);

        // Create plan in Razorpay
        $api = new Api(
            config('services.razorpay.key'),
            config('services.razorpay.secret')
        );

        $razorpayPlan = $api->plan->create([
            'period' => 'monthly',
            'interval' => 1,
            'item' => [
                'name' => $request->name,
                'amount' => $request->amount * 100,
                'currency' => 'INR',
                'description' => $request->description ?? 'Monthly Donation Plan'
            ]
        ]);

        $plan = Plan::create([
            'name' => $request->name,
            'amount' => $request->amount,
            'description' => $request->description,
            'razorpay_plan_id' => $razorpayPlan['id'],
        ]);

        return response()->json($plan);
    }

    public function toggle($id)
    {
        $plan = Plan::findOrFail($id);
        $plan->is_active = !$plan->is_active;
        $plan->save();

        return response()->json(['status' => 'updated']);
    }

    public function update(Request $request, $id)
    {
        $plan = Plan::findOrFail($id);

        $data = $request->validate([
            'name' => 'sometimes|required|string',
            'amount' => 'sometimes|required|numeric|min:1',
            'description' => 'nullable|string',
        ]);

        $shouldRecreate = isset($data['amount']) && (int) $data['amount'] !== (int) $plan->amount;

        if ($shouldRecreate) {
            $api = new Api(
                config('services.razorpay.key'),
                config('services.razorpay.secret')
            );

            $razorpayPlan = $api->plan->create([
                'period' => 'monthly',
                'interval' => 1,
                'item' => [
                    'name' => $data['name'] ?? $plan->name,
                    'amount' => (int) $data['amount'] * 100,
                    'currency' => 'INR',
                    'description' => $data['description'] ?? $plan->description ?? 'Monthly Donation Plan'
                ]
            ]);

            $plan->razorpay_plan_id = $razorpayPlan['id'];
        }

        $plan->fill([
            'name' => $data['name'] ?? $plan->name,
            'amount' => $data['amount'] ?? $plan->amount,
            'description' => array_key_exists('description', $data) ? $data['description'] : $plan->description,
        ]);
        $plan->save();

        return response()->json($plan);
    }

    public function destroy($id)
    {
        $plan = Plan::findOrFail($id);
        $plan->delete();

        return response()->json(['message' => 'Plan deleted']);
    }
}
