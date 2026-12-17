<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Pembatasan hak akses berdasarkan kolom users.role.
 * Pemakaian di route: ->middleware('role:admin') atau ->middleware('role:admin,petani')
 */
class RoleMiddleware
{
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        if (! $user) {
            return redirect()->route('login');
        }

        abort_unless(
            in_array($user->role, $roles, true),
            403,
            'Anda tidak memiliki hak akses ke halaman ini.'
        );

        return $next($request);
    }
}
