<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('subscriptions')) {
            return;
        }

        Schema::table('subscriptions', function (Blueprint $table) {
            if (!Schema::hasColumn('subscriptions', 'plan_id')) {
                $table->unsignedBigInteger('plan_id')->nullable()->after('id');
            }
            if (!Schema::hasColumn('subscriptions', 'donor_name')) {
                $table->string('donor_name')->nullable();
            }
            if (!Schema::hasColumn('subscriptions', 'email')) {
                $table->string('email')->nullable();
            }
            if (!Schema::hasColumn('subscriptions', 'phone')) {
                $table->string('phone')->nullable();
            }
            if (!Schema::hasColumn('subscriptions', 'razorpay_subscription_id')) {
                $table->string('razorpay_subscription_id')->nullable()->index();
            }
            if (!Schema::hasColumn('subscriptions', 'razorpay_payment_id')) {
                $table->string('razorpay_payment_id')->nullable();
            }
            if (!Schema::hasColumn('subscriptions', 'status')) {
                $table->string('status')->default('created');
            }
        });
    }

    public function down(): void
    {
        // No-op to avoid dropping columns on existing installs.
    }
};
