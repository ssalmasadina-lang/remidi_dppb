<?php

namespace Modules\Laporan\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Modules\Laporan\Http\Requests\LaporanRequest;
use Modules\Laporan\Models\Laporan;
use Modules\Sensor\Models\Sensor;

class LaporanController extends Controller
{
    /** Halaman React (cangkang). Data laporan dimuat lewat AJAX dari data(). */
    public function index(): Response
    {
        return Inertia::render('Laporan::index', [
            'sensors' => Sensor::orderBy('nama_sensor')->get(['id', 'nama_sensor', 'jenis_sensor']),
        ]);
    }

    /** JSON: admin melihat semua laporan, petani hanya laporan miliknya. */
    public function data(Request $request): JsonResponse
    {
        $laporan = Laporan::with(['sensor', 'user'])
            ->when($request->user()->role !== 'admin', fn ($q) => $q->where('user_id', $request->user()->id))
            ->latest()
            ->get();

        return response()->json([
            'data' => $laporan->map(fn (Laporan $l) => $this->transform($l, $request)),
        ]);
    }

    public function store(LaporanRequest $request): JsonResponse
    {
        $data = $request->safe()->only(['sensor_id', 'deskripsi_laporan']);
        $data['user_id'] = $request->user()->id;

        if ($file = $request->file('file_bukti')) {
            $data['file_bukti'] = $file->store('bukti', 'public');
            $data['nama_file'] = $file->getClientOriginalName();
        }

        $laporan = Laporan::create($data)->load(['sensor', 'user']);

        return response()->json([
            'message' => 'Laporan berhasil dikirim.',
            'data' => $this->transform($laporan, $request),
        ], 201);
    }

    public function update(LaporanRequest $request, Laporan $laporan): JsonResponse
    {
        // Petani hanya boleh mengubah laporannya sendiri.
        abort_unless($laporan->user_id === $request->user()->id, 403, 'Anda hanya dapat mengubah laporan milik sendiri.');

        $data = $request->safe()->only(['sensor_id', 'deskripsi_laporan']);

        if ($file = $request->file('file_bukti')) {
            $this->hapusFile($laporan);
            $data['file_bukti'] = $file->store('bukti', 'public');
            $data['nama_file'] = $file->getClientOriginalName();
        }

        $laporan->update($data);

        return response()->json([
            'message' => 'Laporan berhasil diperbarui.',
            'data' => $this->transform($laporan->fresh(['sensor', 'user']), $request),
        ]);
    }

    public function destroy(Request $request, Laporan $laporan): JsonResponse
    {
        // Admin boleh menghapus semua laporan; petani hanya miliknya sendiri.
        abort_unless(
            $request->user()->role === 'admin' || $laporan->user_id === $request->user()->id,
            403,
            'Anda tidak berhak menghapus laporan ini.'
        );

        $this->hapusFile($laporan);
        $laporan->delete();

        return response()->json(['message' => 'Laporan berhasil dihapus.']);
    }

    private function hapusFile(Laporan $laporan): void
    {
        if ($laporan->file_bukti) {
            Storage::disk('public')->delete($laporan->file_bukti);
        }
    }

    private function transform(Laporan $l, Request $request): array
    {
        $user = $request->user();

        return [
            'id' => $l->id,
            'user_id' => $l->user_id,
            'sensor_id' => $l->sensor_id,
            'sensor' => $l->sensor?->nama_sensor,
            'jenis' => $l->sensor?->jenis_sensor,
            'pelapor' => $l->user?->name,
            'deskripsi_laporan' => $l->deskripsi_laporan,
            'nama_file' => $l->nama_file,
            'url_bukti' => $l->file_bukti ? '/storage/'.$l->file_bukti : null,
            'dibuat' => $l->created_at->format('d/m/Y H:i'),
            'can_edit' => $user->role === 'petani' && $l->user_id === $user->id,
            'can_delete' => $user->role === 'admin' || $l->user_id === $user->id,
        ];
    }
}
