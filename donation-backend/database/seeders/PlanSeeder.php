<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Plan;

class PlanSeeder extends Seeder
{
    public function run(): void
    {
        $plans = [
            [
                'name' => 'Seva Starter',
                'amount' => 500,
                'description' => 'Monthly support for education kits',
                'razorpay_plan_id' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Annadhanam Support',
                'amount' => 1000,
                'description' => 'Helps provide meals for elders',
                'razorpay_plan_id' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Student Scholarship',
                'amount' => 1500,
                'description' => 'Funds tuition for one student',
                'razorpay_plan_id' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Health Care Aid',
                'amount' => 2000,
                'description' => 'Medical assistance for families',
                'razorpay_plan_id' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Community Growth',
                'amount' => 3000,
                'description' => 'Supports community development programs',
                'razorpay_plan_id' => null,
                'is_active' => true,
            ],
        ];

        foreach ($plans as $plan) {
            Plan::create($plan);
        }
    }
}
