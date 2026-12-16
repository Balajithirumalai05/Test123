<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('padhipagam_books', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('author');
            $table->text('description')->nullable();
            $table->string('genre')->nullable();
            $table->unsignedInteger('price');
            $table->unsignedInteger('mrp')->nullable();
            $table->string('cover_image')->nullable();
            $table->string('isbn')->nullable();
            $table->string('language')->default('Tamil');
            $table->unsignedInteger('pages')->nullable();
            $table->string('publisher')->nullable();
            $table->string('published_year')->nullable();
            $table->unsignedInteger('stock')->default(100);
            $table->boolean('is_active')->default(true);
            $table->boolean('is_featured')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('padhipagam_books');
    }
};
