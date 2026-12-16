<?php

namespace App\Http\Controllers;

use App\Models\Membership;
use Illuminate\Http\Request;

class MembershipController extends Controller
{
    /**
     * Display a listing of the resource (Admin only).
     */
    public function index()
    {
        return Membership::orderBy('created_at', 'desc')->get();
    }

    /**
     * Store a newly created resource in storage (Publicly accessible).
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'email' => 'nullable|email|max:255',
            'interest' => 'required|string|max:255',
            'experience' => 'nullable|string',
        ]);

        $membership = Membership::create($validated);

        return response()->json([
            'message' => 'விண்ணப்பம் வெற்றிகரமாக அனுப்பப்பட்டது!',
            'membership' => $membership
        ], 201);
    }

    /**
     * Update the specified resource in storage (Admin only).
     */
    public function update(Request $request, $id)
    {
        $membership = Membership::findOrFail($id);
        
        $validated = $request->validate([
            'status' => 'required|string|in:pending,approved,rejected',
        ]);

        $membership->update($validated);

        return response()->json([
            'message' => 'நிலை வெற்றிகரமாக மாற்றப்பட்டது!',
            'membership' => $membership
        ]);
    }

    /**
     * Remove the specified resource from storage (Admin only).
     */
    public function destroy($id)
    {
        $membership = Membership::findOrFail($id);
        $membership->delete();

        return response()->json([
            'message' => 'விண்ணப்பம் நீக்கப்பட்டது!'
        ]);
    }
}
