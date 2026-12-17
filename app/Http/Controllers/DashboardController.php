<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use Modules\Laporan\Models\Laporan;
use Modules\Sensor\Models\Sensor;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $user = $request->user();

        $format = fn (Laporan $l) => [
            'id' => $l->id,
            'sensor' => $l->sensor?->nama_sensor,
            'pelapor' => $l->user?->name,
            'deskripsi_laporan' => $l->deskripsi_laporan,
            'url_bukti' => $l->file_bukti ? '/storage/'.$l->file_bukti : null,
            'dibuat' => $l->created_at->format('d/m/Y H:i'),
        ];

        if ($user->role === 'admin') {
            return Inertia::render('dashboard', [
                'admin' => [
                    'total_sensor' => Sensor::count(),
                    'total_laporan' => Laporan::count(),
                    'total_petani' => User::where('role', 'petani')->count(),
                    'per_jenis' => Sensor::select('jenis_sensor', DB::raw('count(*) as total'))
                        ->groupBy('jenis_sensor')->orderByDesc('total')->get(),
                    'laporan_terbaru' => Laporan::with(['sensor', 'user'])->latest()->limit(5)->get()->map($format),
                ],
                'petani' => null,
            ]);
        }

        return Inertia::render('dashboard', [
            'admin' => null,
            'petani' => [
                'total_sensor' => Sensor::count(),
                'laporan_saya' => Laporan::with(['sensor', 'user'])
                    ->where('user_id', $user->id)->latest()->get()->map($format),
            ],
        ]);
    }
}
