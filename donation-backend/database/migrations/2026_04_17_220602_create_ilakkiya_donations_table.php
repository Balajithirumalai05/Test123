<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('ilakkiya_donations', function (Blueprint $table) {
            $table->id();
            $table->string('donor_name');
            $table->string('email')->nullable();
            $table->string('phone');
            $table->unsignedInteger('amount');
            $table->text('message')->nullable();
            $table->string('razorpay_order_id')->index();
            $table->string('razorpay_payment_id')->nullable();
            $table->string('razorpay_signature')->nullable();
            $table->string('status')->default('created');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ilakkiya_donations');
    }
};
