<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('subscriptions')) {
            return;
        }

        try {
            DB::statement('ALTER TABLE subscriptions MODIFY email VARCHAR(255) NULL');
        } catch (\Throwable $e) {
            // Ignore if already nullable or unsupported.
        }
    }

    public function down(): void
    {
        // No-op
    }
};
