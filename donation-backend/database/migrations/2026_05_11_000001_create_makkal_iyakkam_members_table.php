<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('makkal_iyakkam_members', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('phone');
            $table->string('email')->nullable();
            $table->string('city')->nullable();
            $table->string('district')->nullable();
            $table->string('join_type')->default('public'); // 'student' or 'public'
            $table->string('occupation')->nullable();
            $table->text('reason')->nullable(); // Why they want to join
            $table->enum('status', ['pending', 'active', 'inactive'])->default('pending');
            $table->text('admin_notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('makkal_iyakkam_members');
    }
};
