<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class AdminAuthController extends Controller
{
    public function login(Request $request)
{
    $request->validate([
        'email' => 'required|email',
        'password' => 'required'
    ]);

    $admin = \App\Models\Admin::where('email', $request->email)->first();

    if (!$admin || !Hash::check($request->password, $admin->password)) {
        return response()->json(['message' => 'Invalid credentials'], 401);
    }

    $plainToken = Str::random(60);
    $admin->api_token = hash('sha256', $plainToken);
    $admin->save();

    return response()->json([
        'message' => 'Login successful',
        'token' => $plainToken,
        'admin' => [
            'id' => $admin->id,
            'name' => $admin->name,
            'email' => $admin->email,
        ],
    ]);
}


    public function logout()
    {
        $admin = Auth::guard('admin')->user();
        if ($admin) {
            $admin->api_token = null;
            $admin->save();
        }
        return response()->json(['message' => 'Logged out']);
    }

    public function me()
    {
        return response()->json(Auth::guard('admin')->user());
    }
}
