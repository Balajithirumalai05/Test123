<?php

namespace App\Http\Controllers;

use App\Models\Newsletter;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class NewsletterController extends Controller
{
    /**
     * Public: List all newsletters sorted by publish date desc.
     */
    public function index()
    {
        $newsletters = Newsletter::orderBy('publish_date', 'desc')->get()->map(function ($n) {
            return $this->format($n);
        });
        return response()->json($newsletters);
    }

    /**
     * Admin: Store a new newsletter issue (multipart/form-data).
     */
    public function adminStore(Request $request)
    {
        $validated = $request->validate([
            'title'       => 'required|string|max:500',
            'description' => 'nullable|string',
            'month'       => 'required|integer|min:1|max:12',
            'year'        => 'required|integer|min:2000|max:2100',
            'publish_date'=> 'required|date_format:Y-m-d',
            'pdf'         => 'required|file|mimes:pdf|max:51200', // max 50MB PDF
            'cover'       => 'nullable|file|image|max:10240', // max 10MB cover image
        ]);

        // Store PDF
        $pdfPath = $request->file('pdf')->store('newsletters/pdfs', 'public');
        $pdfUrl = Storage::url($pdfPath);

        // Store Cover Image if present
        $coverUrl = null;
        if ($request->hasFile('cover')) {
            $coverPath = $request->file('cover')->store('newsletters/covers', 'public');
            $coverUrl = Storage::url($coverPath);
        }

        $newsletter = Newsletter::create([
            'title'            => $validated['title'],
            'description'      => $validated['description'] ?? null,
            'month'            => $validated['month'],
            'year'             => $validated['year'],
            'publish_date'     => $validated['publish_date'],
            'pdf_path'         => $pdfUrl,
            'cover_image_path' => $coverUrl,
        ]);

        return response()->json([
            'message' => 'Newsletter uploaded successfully',
            'data'    => $this->format($newsletter),
        ], 201);
    }

    /**
     * Admin: Delete a newsletter issue.
     */
    public function adminDestroy($id)
    {
        $newsletter = Newsletter::findOrFail($id);

        // Clean up files
        if ($newsletter->pdf_path) {
            $this->deleteByUrl($newsletter->pdf_path);
        }
        if ($newsletter->cover_image_path) {
            $this->deleteByUrl($newsletter->cover_image_path);
        }

        $newsletter->delete();

        return response()->json(['message' => 'Newsletter deleted successfully']);
    }

    /* ────────────── Helpers ────────────── */

    private function format(Newsletter $n): array
    {
        return [
            'id'               => $n->id,
            'title'            => $n->title,
            'description'      => $n->description,
            'month'            => $n->month,
            'year'             => $n->year,
            'publish_date'     => $n->publish_date->format('Y-m-d'),
            'pdf_path'         => $n->pdf_path,
            'cover_image_path' => $n->cover_image_path,
            'created_at'       => $n->created_at?->format('d M Y'),
        ];
    }

    private function deleteByUrl(string $url): void
    {
        $path = str_replace('/storage/', '', parse_url($url, PHP_URL_PATH));
        Storage::disk('public')->delete($path);
    }
}
