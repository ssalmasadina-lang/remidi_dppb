<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

/**
 * Mengirim role pengguna dan pesan flash ke semua halaman React (shared props).
 * Di React: usePage().props.agri.role dan usePage().props.flash.success
 */
class ShareAgriProps
{
    public function handle(Request $request, Closure $next): Response
    {
        Inertia::share([
            'agri' => fn () => [
                'role' => $request->user()?->role,
            ],
            'flash' => fn () => [
                'success' => $request->session()->get('success'),
                'error' => $request->session()->get('error'),
            ],
        ]);

        return $next($request);
    }
}
