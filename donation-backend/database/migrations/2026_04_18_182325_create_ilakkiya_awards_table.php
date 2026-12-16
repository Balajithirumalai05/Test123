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
        Schema::create('ilakkiya_awards', function (Blueprint $table) {
            $table->id();
            $table->string('year');
            $table->string('title');
            $table->string('recipient');
            $table->string('category');
            $table->string('image')->nullable();
            
            // Additional details for the modal
            $table->string('presented_by')->nullable();
            $table->date('date')->nullable();
            $table->string('location')->nullable();
            $table->text('description')->nullable();
            $table->text('photos')->nullable(); // JSON array for event gallery
            $table->text('video')->nullable(); // JSON array for YouTube links like in publications
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ilakkiya_awards');
    }
};
