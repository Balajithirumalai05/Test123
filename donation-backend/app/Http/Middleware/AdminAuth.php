<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AdminAuth
{
    public function handle(Request $request, Closure $next)
    {
        $token = $request->bearerToken();
        if (!$token) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $hashed = hash('sha256', $token);
        $admin = \App\Models\Admin::where('api_token', $hashed)->first();

        if (!$admin) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        Auth::guard('admin')->setUser($admin);
        return $next($request);
    }
}
