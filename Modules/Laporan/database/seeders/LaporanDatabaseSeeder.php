<?php

namespace Modules\Laporan\Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Modules\Laporan\Models\Laporan;
use Modules\Sensor\Models\Sensor;

class LaporanDatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $petani = User::where('email', 'petani@agrisense.test')->first();
        $sensors = Sensor::orderBy('id')->take(2)->get();

        if (! $petani || $sensors->count() < 2 || Laporan::exists()) {
            return;
        }

        Laporan::create([
            'user_id' => $petani->id,
            'sensor_id' => $sensors[0]->id,
            'deskripsi_laporan' => 'Pembacaan kelembapan tanah selalu 0% sejak pagi, padahal tanah terlihat basah.',
        ]);
        Laporan::create([
            'user_id' => $petani->id,
            'sensor_id' => $sensors[1]->id,
            'deskripsi_laporan' => 'Kabel sensor tergigit tikus, perlu diganti sebelum musim tanam berikutnya.',
        ]);
    }
}
