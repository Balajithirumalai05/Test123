<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('donations')) {
            return;
        }

        Schema::table('donations', function (Blueprint $table) {
            if (!Schema::hasColumn('donations', 'donor_name')) {
                $table->string('donor_name')->nullable();
            }
            if (!Schema::hasColumn('donations', 'email')) {
                $table->string('email')->nullable();
            }
            if (!Schema::hasColumn('donations', 'phone')) {
                $table->string('phone')->nullable();
            }
            if (!Schema::hasColumn('donations', 'amount')) {
                $table->unsignedInteger('amount')->nullable();
            }
            if (!Schema::hasColumn('donations', 'message')) {
                $table->text('message')->nullable();
            }
            if (!Schema::hasColumn('donations', 'razorpay_order_id')) {
                $table->string('razorpay_order_id')->nullable()->index();
            }
            if (!Schema::hasColumn('donations', 'razorpay_payment_id')) {
                $table->string('razorpay_payment_id')->nullable();
            }
            if (!Schema::hasColumn('donations', 'razorpay_signature')) {
                $table->string('razorpay_signature')->nullable();
            }
            if (!Schema::hasColumn('donations', 'status')) {
                $table->string('status')->default('created');
            }
        });
    }

    public function down(): void
    {
        // No-op to avoid dropping columns on existing installs.
    }
};
