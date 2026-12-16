<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('padhipagam_orders', function (Blueprint $table) {
            $table->id();
            $table->string('buyer_name');
            $table->string('email')->nullable();
            $table->string('phone');
            $table->string('address')->nullable();
            $table->json('items'); // [{book_id, title, qty, price}]
            $table->unsignedInteger('total_amount');
            $table->string('razorpay_order_id')->nullable()->index();
            $table->string('razorpay_payment_id')->nullable();
            $table->string('razorpay_signature')->nullable();
            $table->string('status')->default('created'); // created, success, failed
            $table->string('order_type')->default('buy_now'); // buy_now, cart
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('padhipagam_orders');
    }
};
