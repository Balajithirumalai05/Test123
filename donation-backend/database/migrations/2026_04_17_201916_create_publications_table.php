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
        Schema::create('publications', function (Blueprint $box) {
            $box->id();
            $box->string('book_name');
            $box->string('author');
            $box->text('introduction')->nullable();
            $box->string('published_by')->nullable();
            $box->string('received_by')->nullable();
            $box->string('location')->nullable();
            $box->string('date');
            $box->string('time');
            $box->longText('poster')->nullable(); // Store main image (base64 or path)
            $box->json('photos')->nullable();     // Store array of gallery images
            $box->string('video')->nullable();
            $box->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('publications');
    }
};
