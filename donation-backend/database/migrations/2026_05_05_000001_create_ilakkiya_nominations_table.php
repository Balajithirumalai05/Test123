<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ilakkiya_nominations', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('phone');
            $table->string('email')->nullable();
            $table->string('division'); // e.g. arakattalai, ilakkiya, padhipagam, maadha_ithal, kalai
            $table->string('field');    // e.g. கவிஞர், எழுத்தாளர்
            $table->text('achievement');
            $table->string('photo')->nullable();
            $table->string('document')->nullable();
            $table->boolean('self_nomination')->default(false); // true = self, false = others
            $table->string('nominated_by')->nullable();  // who submitted if nominating others
            $table->enum('status', ['pending', 'review', 'shortlisted', 'winner', 'rejected'])->default('pending');
            $table->text('admin_notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ilakkiya_nominations');
    }
};
