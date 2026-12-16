<?php

namespace App\Http\Controllers;

use App\Models\AadharikaMember;
use App\Models\MakkalIyakkamMember;
use Illuminate\Http\Request;

class AadharikaMemberController extends Controller
{
    /** Public: Submit supporter form */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'     => 'required|string|max:255',
            'phone'    => 'required|string|max:20',
            'email'    => 'nullable|email|max:255',
            'address'  => 'nullable|string|max:500',
            'city'     => 'nullable|string|max:100',
            'district' => 'nullable|string|max:100',
            'state'    => 'nullable|string|max:100',
        ]);

        $member = AadharikaMember::create($validated);

        return response()->json([
            'message' => 'ஆதரவிற்கு மிக்க நன்றி! உங்கள் பதிவு வெற்றிகரமாக பெறப்பட்டது.',
            'id'      => $member->id,
        ], 201);
    }

    /** Public: Get total supporter count (both old and new tables) */
    public function count()
    {
        $total = AadharikaMember::count() + MakkalIyakkamMember::count();
        return response()->json([
            'count' => $total,
        ]);
    }

    /** Public: Get supporter names from both tables (no PII) */
    public function names()
    {
        $aadharika = AadharikaMember::orderBy('created_at', 'desc')->pluck('name');
        $makkal    = MakkalIyakkamMember::orderBy('created_at', 'desc')->pluck('name');

        // Merge both collections, shuffle for variety, return all
        $names = $aadharika->merge($makkal)->shuffle()->values();

        return response()->json(['names' => $names]);
    }

    /** Admin: List all supporters */
    public function adminIndex(Request $request)
    {
        $query = AadharikaMember::query();
        if ($request->district) $query->where('district', $request->district);
        if ($request->state)    $query->where('state', $request->state);
        return $query->orderBy('created_at', 'desc')->get()->map(fn($m) => $this->format($m));
    }

    /** Admin: Delete */
    public function adminDestroy($id)
    {
        AadharikaMember::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    }

    private function format(AadharikaMember $m): array
    {
        return [
            'id'         => $m->id,
            'name'       => $m->name,
            'phone'      => $m->phone,
            'email'      => $m->email,
            'address'    => $m->address,
            'city'       => $m->city,
            'district'   => $m->district,
            'state'      => $m->state,
            'created_at' => $m->created_at?->format('d M Y'),
        ];
    }
}
