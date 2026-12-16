<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Publication;

class VaikkolThoppiSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Publication::create([
            'book_name'    => 'வைக்கோல் தொப்பி (ஹைக்கூ நூல்)',
            'author'       => 'கரு கிருஷ்ணமூர்த்தி',
            'introduction' => "தமிழ் அந்தாதி இலக்கிய பண்பாட்டு மேடை நடத்தும் நூல் வெளியீட்டு விழா.\n\nநூல் அறிமுகம்:\nஎழுத்தாளர் கரு கிருஷ்ணமூர்த்தி அவர்களின் 'வைக்கோல் தொப்பி' எனும் ஹைக்கூ கவிதை நூல் வெளியீடு.\n\nமுன்னிலை:\nசுப்ர பாரதி மணியன், கோவை புதியவன், மீன்கொடி, பாண்டியராஜ், ஆரோ, அழகுபாண்டி அரசப்பன்.\n\nஅனைவரும் வருக!",
            'published_by' => 'மக்கள் பிரதிநிதி பத்திரிக்கை ஆசிரியர் திரு அசோக் கே மாதேஷ்',
            'received_by'  => 'தமிழ் அந்தாதி வனிதா இஸ்ரவேல்',
            'location'     => 'தமிழ் அந்தாதி தலைமை அலுவலகம், அவிநாசி ரோடு, குமார் நகர், விநாயகர் கோவில் எதிர்புறம், திருப்பூர்.',
            'date'         => '22/03/2026',
            'time'         => '6:00 PM',
            'poster'       => null, // Admin will upload this later
            'photos'       => [],
            'video'        => [],
        ]);
    }
}
