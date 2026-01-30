<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('admins')) {
            return;
        }

        if (!Schema::hasColumn('admins', 'api_token')) {
            Schema::table('admins', function (Blueprint $table) {
                $table->string('api_token', 64)->nullable()->unique()->after('password');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('admins') && Schema::hasColumn('admins', 'api_token')) {
            Schema::table('admins', function (Blueprint $table) {
                $table->dropColumn('api_token');
            });
        }
    }
};
