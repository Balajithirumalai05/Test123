<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        // Remove duplicate subscriptions: keep one row per razorpay_subscription_id (smallest id)
        $dupes = DB::table('subscriptions')
            ->select('razorpay_subscription_id')
            ->groupBy('razorpay_subscription_id')
            ->havingRaw('count(*) > 1')
            ->pluck('razorpay_subscription_id');

        foreach ($dupes as $rid) {
            $keepId = DB::table('subscriptions')
                ->where('razorpay_subscription_id', $rid)
                ->orderBy('id')
                ->value('id');
            DB::table('subscriptions')
                ->where('razorpay_subscription_id', $rid)
                ->where('id', '!=', $keepId)
                ->delete();
        }

        Schema::table('subscriptions', function (Blueprint $table) {
            $table->dropIndex(['razorpay_subscription_id']);
        });

        Schema::table('subscriptions', function (Blueprint $table) {
            $table->unique('razorpay_subscription_id');
        });
    }

    public function down(): void
    {
        Schema::table('subscriptions', function (Blueprint $table) {
            $table->dropUnique(['razorpay_subscription_id']);
        });

        Schema::table('subscriptions', function (Blueprint $table) {
            $table->index('razorpay_subscription_id');
        });
    }
};
