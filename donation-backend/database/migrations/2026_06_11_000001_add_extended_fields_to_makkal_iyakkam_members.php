<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('makkal_iyakkam_members', function (Blueprint $table) {
            $table->string('gender')->nullable()->after('name');
            $table->date('dob')->nullable()->after('gender');
            $table->integer('age')->nullable()->after('dob');
            $table->string('whatsapp')->nullable()->after('phone');
            $table->text('full_address')->nullable()->after('email');
            $table->string('state')->nullable()->after('district');
            $table->string('education')->nullable()->after('state');
            $table->json('who_are_you')->nullable()->after('occupation');
            $table->json('contribution_areas')->nullable()->after('who_are_you');
            $table->json('how_heard')->nullable()->after('contribution_areas');
            $table->boolean('pledge_accepted')->default(false)->after('reason');
        });
    }

    public function down(): void
    {
        Schema::table('makkal_iyakkam_members', function (Blueprint $table) {
            $table->dropColumn([
                'gender', 'dob', 'age', 'whatsapp', 'full_address',
                'state', 'education', 'who_are_you', 'contribution_areas',
                'how_heard', 'pledge_accepted',
            ]);
        });
    }
};
