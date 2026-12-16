<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\IlakkiyaAward;
use Illuminate\Support\Facades\Storage;

class IlakkiyaAwardController extends Controller
{
    public function index()
    {
        return response()->json(IlakkiyaAward::latest()->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'year'         => 'required|string|max:100',
            'title'        => 'required|string|max:500',
            'recipient'    => 'required|string|max:500',
            'category'     => 'required|string|max:500',
            'presented_by' => 'nullable|string|max:500',
            'date'         => 'nullable|string',
            'location'     => 'nullable|string|max:500',
            'description'  => 'nullable|string',
            'photos.*'     => 'nullable|file|image|max:20480',
            'video'        => 'nullable',
            'image'        => 'nullable|file|image|max:20480', // This is the main poster/image
        ]);

        $photoUrls  = $this->storePhotos($request);
        
        $videoUrl = null;
        if ($request->hasFile('video')) {
            $videoUrl = $this->storeVideo($request);
        } elseif ($request->filled('video')) {
            $videoUrl = $request->input('video'); // YouTube link array/string
        }

        $imageUrl  = $this->storeImage($request, $photoUrls);

        $award = IlakkiyaAward::create(array_merge($validated, [
            'photos' => $photoUrls,
            'video'  => $videoUrl,
            'image'  => $imageUrl,
        ]));

        return response()->json([
            'message' => 'Award created successfully',
            'data'    => $award,
        ], 201);
    }

    public function show(IlakkiyaAward $award)
    {
        return response()->json($award);
    }

    public function updatePost(Request $request, IlakkiyaAward $award)
    {
        return $this->performUpdate($request, $award);
    }

    public function update(Request $request, IlakkiyaAward $award)
    {
        return $this->performUpdate($request, $award);
    }

    private function performUpdate(Request $request, IlakkiyaAward $award)
    {
        $validated = $request->validate([
            'year'         => 'nullable|string|max:100',
            'title'        => 'nullable|string|max:500',
            'recipient'    => 'nullable|string|max:500',
            'category'     => 'nullable|string|max:500',
            'presented_by' => 'nullable|string|max:500',
            'date'         => 'nullable|string',
            'location'     => 'nullable|string|max:500',
            'description'  => 'nullable|string',
            'photos.*'     => 'nullable|file|image|max:20480',
            'video'        => 'nullable',
            'image'        => 'nullable|file|image|max:20480',
        ]);

        if ($request->input('manage_existing') === '1') {
            $photoUrls = $request->input('existing_photos', []);
        } else {
            $photoUrls = $award->photos ?? [];
        }
        if ($request->hasFile('photos')) {
            $photoUrls = array_merge($photoUrls, $this->storePhotos($request));
        }

        $videoUrl = $award->video;
        if ($request->input('remove_video') === '1') {
            if ($award->video && !str_starts_with(is_array($award->video) ? $award->video[0] : $award->video, 'http')) {
                // Simplified clean up for local video (usually youtube links are used now)
            }
            $videoUrl = null;
        } elseif ($request->hasFile('video')) {
            $videoUrl = $this->storeVideo($request);
        } elseif ($request->filled('video')) {
            $videoUrl = $request->input('video');
        }

        $imageUrl = $award->image;
        if ($request->hasFile('image')) {
            $imageUrl = $this->storeImage($request, $photoUrls);
        } elseif (empty($imageUrl) && !empty($photoUrls)) {
            $imageUrl = $photoUrls[0];
        }

        // Only update fields that are present in the validated array
        foreach ($validated as $key => $value) {
            if ($key !== 'photos' && $key !== 'video' && $key !== 'image' && array_key_exists($key, $validated)) {
               $award->$key = $value ?? $award->$key;
            }
        }
        
        $award->photos = $photoUrls;
        $award->video = $videoUrl;
        $award->image = $imageUrl;
        $award->save();

        return response()->json([
            'message' => 'Award updated successfully',
            'data'    => $award->fresh(),
        ]);
    }

    public function destroy(IlakkiyaAward $award)
    {
        foreach ($award->photos ?? [] as $url) {
            $this->deleteByUrl($url);
        }
        if ($award->image) $this->deleteByUrl($award->image);
        // Video handling can be complex if it's an array of links, we assume safe delete for now

        $award->delete();
        return response()->json(['message' => 'Award deleted successfully']);
    }

    /* Helpers */
    private function storePhotos(Request $request): array
    {
        $urls = [];
        if ($request->hasFile('photos')) {
            foreach ($request->file('photos') as $file) {
                $path = $file->store('awards/photos', 'public');
                $urls[] = Storage::url($path);
            }
        }
        return $urls;
    }

    private function storeVideo(Request $request): ?string
    {
        if ($request->hasFile('video')) {
            $path = $request->file('video')->store('awards/videos', 'public');
            return Storage::url($path);
        }
        return null;
    }

    private function storeImage(Request $request, array $photoUrls): ?string
    {
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('awards/images', 'public');
            return Storage::url($path);
        }
        return !empty($photoUrls) ? $photoUrls[0] : null;
    }

    private function deleteByUrl(string $url): void
    {
        if(str_starts_with($url, 'http')) return; // Don't try to delete external links
        $path = str_replace('/storage/', '', parse_url($url, PHP_URL_PATH));
        Storage::disk('public')->delete($path);
    }
}
