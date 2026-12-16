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

        $api = new Api(
            config('services.razorpay.key'),
            config('services.razorpay.secret')
        );

        $shouldRecreate = isset($data['amount']) && (int) $data['amount'] !== (int) $plan->amount;
        $shouldAutoLink = !$plan->razorpay_plan_id;

        // Auto-link if missing, or recreate if amount changed
        if ($shouldRecreate || $shouldAutoLink) {
            try {
                $razorpayPlan = $api->plan->create([
                    'period' => 'monthly',
                    'interval' => 1,
                    'item' => [
                        'name' => $data['name'] ?? $plan->name,
                        'amount' => (int) ($data['amount'] ?? $plan->amount) * 100,
                        'currency' => 'INR',
                        'description' => $data['description'] ?? $plan->description ?? 'Monthly Donation Plan'
                    ]
                ]);

                $plan->razorpay_plan_id = $razorpayPlan['id'];
                
                if ($shouldAutoLink) {
                    \Log::info('Auto-linked plan to Razorpay during update', [
                        'plan_id' => $plan->id,
                        'razorpay_plan_id' => $plan->razorpay_plan_id,
                    ]);
                }
            } catch (\Throwable $e) {
                \Log::error('Create plan in Razorpay failed during update', [
                    'plan_id' => $plan->id,
                    'message' => $e->getMessage(),
                ]);
                // Continue with update even if Razorpay creation fails
            }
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

    /**
     * Create this plan in Razorpay and save the Plan ID. Use this to fix "The id provided does not exist"
     * when the plan was seeded or created without Razorpay, or when using different API keys (test vs live).
     */
    public function createInRazorpay($id)
    {
        $plan = Plan::findOrFail($id);

        try {
            $api = new Api(
                config('services.razorpay.key'),
                config('services.razorpay.secret')
            );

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

            return response()->json([
                'message' => 'Plan created in Razorpay and linked.',
                'razorpay_plan_id' => $plan->razorpay_plan_id,
            ]);
        } catch (\Throwable $e) {
            \Log::error('Create plan in Razorpay failed', [
                'plan_id' => $plan->id,
                'message' => $e->getMessage(),
            ]);
            return response()->json([
                'message' => 'Failed to create plan in Razorpay',
                'error' => $e->getMessage(),
            ], 500);
        }
    }
}
