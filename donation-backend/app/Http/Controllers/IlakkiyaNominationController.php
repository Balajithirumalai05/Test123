<?php

namespace App\Http\Controllers;

use App\Models\IlakkiyaNomination;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class IlakkiyaNominationController extends Controller
{
    /** Public: list approved/shortlisted nominations */
    public function index()
    {
        return IlakkiyaNomination::whereIn('status', ['review', 'shortlisted', 'winner'])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(fn($n) => $this->format($n));
    }

    /** Public: submit a nomination */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'            => 'required|string|max:255',
            'phone'           => 'required|string|max:20',
            'email'           => 'nullable|email|max:255',
            'division'        => 'required|string|max:100',
            'field'           => 'required|string|max:100',
            'achievement'     => 'required|string',
            'self_nomination' => 'required|boolean',
            'nominated_by'    => 'nullable|string|max:255',
            'photo'           => 'nullable|image|max:4096',
            'document'        => 'nullable|file|max:8192',
        ]);

        if ($request->hasFile('photo')) {
            $validated['photo'] = $request->file('photo')->store('nominations/photos', 'public');
        }
        if ($request->hasFile('document')) {
            $validated['document'] = $request->file('document')->store('nominations/documents', 'public');
        }

        $nomination = IlakkiyaNomination::create($validated);

        return response()->json(['message' => 'பரிந்துரை வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!', 'id' => $nomination->id], 201);
    }

    /* ── Admin methods ─────────────────────────────── */

    /** Admin: all nominations with filters */
    public function adminIndex(Request $request)
    {
        $query = IlakkiyaNomination::query();
        if ($request->division) $query->where('division', $request->division);
        if ($request->status)   $query->where('status', $request->status);
        return $query->orderBy('created_at', 'desc')->get()->map(fn($n) => $this->format($n));
    }

    /** Admin: update status / notes */
    public function adminUpdate(Request $request, $id)
    {
        $nomination = IlakkiyaNomination::findOrFail($id);
        $nomination->update($request->only(['status', 'admin_notes']));
        return response()->json(['message' => 'Updated', 'nomination' => $this->format($nomination)]);
    }

    /** Admin: delete */
    public function adminDestroy($id)
    {
        $nomination = IlakkiyaNomination::findOrFail($id);
        if ($nomination->photo)    Storage::disk('public')->delete($nomination->photo);
        if ($nomination->document) Storage::disk('public')->delete($nomination->document);
        $nomination->delete();
        return response()->json(['message' => 'Deleted']);
    }

    private function format(IlakkiyaNomination $n): array
    {
        $base = config('app.url');
        return [
            'id'              => $n->id,
            'name'            => $n->name,
            'phone'           => $n->phone,
            'email'           => $n->email,
            'division'        => $n->division,
            'field'           => $n->field,
            'achievement'     => $n->achievement,
            'self_nomination' => $n->self_nomination,
            'nominated_by'    => $n->nominated_by,
            'status'          => $n->status,
            'admin_notes'     => $n->admin_notes,
            'photo'           => $n->photo ? '/storage/' . $n->photo : null,
            'document'        => $n->document ? '/storage/' . $n->document : null,
            'created_at'      => $n->created_at?->format('d M Y'),
        ];
    }
}
