<?php

namespace App\Http\Controllers;

use App\Models\Publication;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PublicationController extends Controller
{
    /**
     * List all publications.
     */
    public function index()
    {
        return response()->json(Publication::latest()->get());
    }

    /**
     * Store a new publication (multipart/form-data).
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'book_name'    => 'required|string|max:500',
            'author'       => 'nullable|string|max:500',
            'introduction' => 'nullable|string',
            'published_by' => 'nullable|string|max:500',
            'received_by'  => 'nullable|string|max:500',
            'location'     => 'nullable|string|max:500',
            'date'         => 'nullable|string',
            'time'         => 'nullable|string',
            'photos.*'     => 'nullable|file|image|max:20480',   // 20 MB per image
            'video'        => 'nullable', // Allowing string (link) or file
            'poster'       => 'nullable|file|image|max:20480',
        ]);

        $photoUrls  = $this->storePhotos($request);
        
        // Handle Video (Link or File)
        $videoUrl = null;
        if ($request->hasFile('video')) {
            $videoUrl = $this->storeVideo($request);
        } elseif ($request->filled('video')) {
            $videoUrl = $request->input('video'); // It's a YouTube link
        }

        $posterUrl  = $this->storePoster($request, $photoUrls);

        $publication = Publication::create([
            'book_name'    => $validated['book_name'],
            'author'       => $validated['author']       ?? null,
            'introduction' => $validated['introduction'] ?? null,
            'published_by' => $validated['published_by'] ?? null,
            'received_by'  => $validated['received_by']  ?? null,
            'location'     => $validated['location']     ?? null,
            'date'         => $validated['date']         ?? null,
            'time'         => $validated['time']         ?? null,
            'photos'       => $photoUrls,
            'video'        => $videoUrl,
            'poster'       => $posterUrl,
        ]);

        return response()->json([
            'message' => 'Publication created successfully',
            'data'    => $publication,
        ], 201);
    }

    /**
     * Show a single publication.
     */
    public function show(Publication $publication)
    {
        return response()->json($publication);
    }

    /**
     * Update via POST (PHP doesn't populate $_FILES for PUT).
     * Route: POST /admin/publications/{id}/update
     */
    public function updatePost(Request $request, Publication $publication)
    {
        return $this->performUpdate($request, $publication);
    }

    /**
     * Standard PUT update (no file replacement, text fields only).
     */
    public function update(Request $request, Publication $publication)
    {
        return $this->performUpdate($request, $publication);
    }

    private function performUpdate(Request $request, Publication $publication)
    {
        $validated = $request->validate([
            'book_name'    => 'nullable|string|max:500',
            'author'       => 'nullable|string|max:500',
            'introduction' => 'nullable|string',
            'published_by' => 'nullable|string|max:500',
            'received_by'  => 'nullable|string|max:500',
            'location'     => 'nullable|string|max:500',
            'date'         => 'nullable|string',
            'time'         => 'nullable|string',
            'photos.*'     => 'nullable|file|image|max:20480',
            'video'        => 'nullable',
            'poster'       => 'nullable|file|image|max:20480',
        ]);

        // DEBUG: log what we received
        \Illuminate\Support\Facades\Log::info('performUpdate received', [
            'manage_existing' => $request->input('manage_existing'),
            'existing_photos' => $request->input('existing_photos'),
            'has_photos_file'  => $request->hasFile('photos'),
            'remove_video'     => $request->input('remove_video'),
            'all_keys'         => array_keys($request->all()),
        ]);

        // Photos: use only what the frontend says to keep + new uploads
        if ($request->input('manage_existing') === '1') {
            // Edit mode: frontend explicitly controls which old photos survive
            $photoUrls = $request->input('existing_photos', []);
        } else {
            $photoUrls = $publication->photos ?? [];
        }
        if ($request->hasFile('photos')) {
            $photoUrls = array_merge($photoUrls, $this->storePhotos($request));
        }

        // Video: remove if flagged, replace if new file/link provided, else keep existing
        $videoUrl = $publication->video;
        if ($request->input('remove_video') === '1') {
            if ($publication->video && !str_starts_with($publication->video, 'http')) {
                $this->deleteByUrl($publication->video);
            }
            $videoUrl = null;
        } elseif ($request->hasFile('video')) {
            if ($publication->video && !str_starts_with($publication->video, 'http')) {
                $this->deleteByUrl($publication->video);
            }
            $videoUrl = $this->storeVideo($request);
        } elseif ($request->filled('video')) {
            // It's a YouTube link replacement
            $videoUrl = $request->input('video');
        }

        // Poster: auto-set to first photo if none exists
        $posterUrl = $publication->poster;
        if ($request->hasFile('poster')) {
            $posterUrl = $this->storePoster($request, $photoUrls);
        } elseif (empty($posterUrl) && !empty($photoUrls)) {
            $posterUrl = $photoUrls[0];
        } elseif (!empty($photoUrls) && !in_array($posterUrl, $photoUrls)) {
            // If the current poster was one of the deleted photos, update it
            $posterUrl = $photoUrls[0];
        }

        $publication->update([
            'book_name'    => $validated['book_name']    ?? $publication->book_name,
            'author'       => $validated['author']       ?? $publication->author,
            'introduction' => $validated['introduction'] ?? $publication->introduction,
            'published_by' => $validated['published_by'] ?? $publication->published_by,
            'received_by'  => $validated['received_by']  ?? $publication->received_by,
            'location'     => $validated['location']     ?? $publication->location,
            'date'         => $validated['date']         ?? $publication->date,
            'time'         => $validated['time']         ?? $publication->time,
            'photos'       => $photoUrls,
            'video'        => $videoUrl,
            'poster'       => $posterUrl,
        ]);

        return response()->json([
            'message' => 'Publication updated successfully',
            'data'    => $publication->fresh(),
        ]);
    }

    /**
     * Delete a publication.
     */
    public function destroy(Publication $publication)
    {
        // Clean up stored files
        foreach ($publication->photos ?? [] as $url) {
            $this->deleteByUrl($url);
        }
        if ($publication->video)  $this->deleteByUrl($publication->video);
        if ($publication->poster) $this->deleteByUrl($publication->poster);

        $publication->delete();

        return response()->json(['message' => 'Publication deleted successfully']);
    }

    /* ────────────── helpers ────────────── */

    private function storePhotos(Request $request): array
    {
        $urls = [];
        if ($request->hasFile('photos')) {
            foreach ($request->file('photos') as $file) {
                $path = $file->store('publications/photos', 'public');
                $urls[] = Storage::url($path);
            }
        }
        return $urls;
    }

    private function storeVideo(Request $request): ?string
    {
        if ($request->hasFile('video')) {
            $path = $request->file('video')->store('publications/videos', 'public');
            return Storage::url($path);
        }
        return null;
    }

    private function storePoster(Request $request, array $photoUrls): ?string
    {
        if ($request->hasFile('poster')) {
            $path = $request->file('poster')->store('publications/posters', 'public');
            return Storage::url($path);
        }
        return !empty($photoUrls) ? $photoUrls[0] : null;
    }

    private function deleteByUrl(string $url): void
    {
        // Convert public URL back to storage path
        $path = str_replace('/storage/', '', parse_url($url, PHP_URL_PATH));
        Storage::disk('public')->delete($path);
    }
}
