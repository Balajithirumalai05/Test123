<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Publication;

class SpecificPublicationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Publication::create([
            'book_name' => 'சுப்ரபாரதிமணியனின் கட்டைவிரல் குறுநாவல்.திரைக்கதை',
            'author' => 'சுப்ரபாரதிமணியன்',
            'introduction' => "திரைப்பட இயக்குநர் சீனுராமசாமி யின் புதிய கவிதைத் தொகுப்பு தயை.. மற்றும் படைப்புகள் வாசிப்பு.. வருக.. \n\nசிவா இஸ்ரவேல்.. தலைவர். 9943496744",
            'published_by' => 'தமிழ் அந்தாதி இலக்கிய அமைப்பு',
            'received_by' => 'இயக்குநர் சீனுராமசாமி',
            'location' => 'குமார் நகர் பேருந்து நிலையம் பிள்ளையார் கோவில் எதிர் கட்டடம், அவிநாசி சாலை, திருப்பூர்',
            'date' => '13/02/2026',
            'time' => 'வெள்ளிமாலை 6:00 மணி',
            'poster' => null,
            'photos' => [],
            'video' => null,
        ]);
    }
}
