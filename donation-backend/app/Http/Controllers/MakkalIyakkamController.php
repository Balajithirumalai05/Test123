<?php

namespace App\Http\Controllers;

use App\Models\MakkalIyakkamMember;
use Illuminate\Http\Request;

class MakkalIyakkamController extends Controller
{
    /** Public: Submit join form */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'               => 'required|string|max:255',
            'gender'             => 'nullable|string|max:20',
            'dob'                => 'nullable|date',
            'age'                => 'nullable|integer|min:1|max:150',
            'phone'              => 'required|string|max:20',
            'whatsapp'           => 'nullable|string|max:20',
            'email'              => 'nullable|email|max:255',
            'full_address'       => 'nullable|string|max:1000',
            'city'               => 'nullable|string|max:100',
            'district'           => 'nullable|string|max:100',
            'state'              => 'nullable|string|max:100',
            'education'          => 'nullable|string|max:255',
            'join_type'          => 'nullable|string|max:50',
            'occupation'         => 'nullable|string|max:255',
            'who_are_you'        => 'nullable|array',
            'who_are_you.*'      => 'string|max:100',
            'contribution_areas' => 'nullable|array',
            'contribution_areas.*' => 'string|max:100',
            'how_heard'          => 'nullable|array',
            'how_heard.*'        => 'string|max:100',
            'reason'             => 'nullable|string|max:2000',
            'pledge_accepted'    => 'nullable|boolean',
        ]);

        // Default join_type to 'supporter' for the new form
        if (empty($validated['join_type'])) {
            $validated['join_type'] = 'supporter';
        }

        $member = MakkalIyakkamMember::create($validated);

        return response()->json([
            'message' => 'இயக்கத்தில் சேர்ந்தமைக்கு நன்றி! விரைவில் தொடர்பு கொள்வோம்.',
            'id'      => $member->id,
        ], 201);
    }

    /** Admin: List all members */
    public function adminIndex(Request $request)
    {
        $query = MakkalIyakkamMember::query();
        if ($request->join_type) $query->where('join_type', $request->join_type);
        if ($request->status)    $query->where('status', $request->status);
        return $query->orderBy('created_at', 'desc')->get()->map(fn($m) => $this->format($m));
    }

    /** Admin: Update status / notes */
    public function adminUpdate(Request $request, $id)
    {
        $member = MakkalIyakkamMember::findOrFail($id);
        $member->update($request->only(['status', 'admin_notes']));
        return response()->json(['message' => 'Updated', 'member' => $this->format($member)]);
    }

    /** Admin: Delete */
    public function adminDestroy($id)
    {
        MakkalIyakkamMember::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    }

    private function format(MakkalIyakkamMember $m): array
    {
        return [
            'id'                 => $m->id,
            'name'               => $m->name,
            'gender'             => $m->gender,
            'dob'                => $m->dob?->format('d M Y'),
            'age'                => $m->age,
            'phone'              => $m->phone,
            'whatsapp'           => $m->whatsapp,
            'email'              => $m->email,
            'full_address'       => $m->full_address,
            'city'               => $m->city,
            'district'           => $m->district,
            'state'              => $m->state,
            'education'          => $m->education,
            'join_type'          => $m->join_type,
            'occupation'         => $m->occupation,
            'who_are_you'        => $m->who_are_you ?? [],
            'contribution_areas' => $m->contribution_areas ?? [],
            'how_heard'          => $m->how_heard ?? [],
            'reason'             => $m->reason,
            'pledge_accepted'    => $m->pledge_accepted,
            'status'             => $m->status,
            'admin_notes'        => $m->admin_notes,
            'created_at'         => $m->created_at?->format('d M Y'),
        ];
    }
}
