<?php

namespace Modules\Sensor\Database\Seeders;

use Illuminate\Database\Seeder;
use Modules\Sensor\Models\Sensor;

class SensorDatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            ['Soil-01 Pangalengan', 'Kelembapan Tanah', 'Kebun teh Malabar, Pangalengan', 'Memantau kelembapan tanah di petak teh blok A.', 35],
            ['Soil-02 Lembang', 'Kelembapan Tanah', 'Lahan sayur Cibodas, Lembang', 'Sensor irigasi tetes untuk kubis dan wortel.', 40],
            ['Temp-01 Ciwidey', 'Suhu', 'Kebun stroberi Ciwidey', 'Menjaga suhu optimal pertumbuhan stroberi.', 28],
            ['Temp-02 Cimenyan', 'Suhu', 'Lahan kopi Cimenyan', 'Pemantauan suhu udara lahan kopi arabika.', 30],
            ['pH-01 Soreang', 'pH', 'Sawah Soreang', 'Mengukur keasaman tanah sawah.', 7],
            ['pH-02 Banjaran', 'pH', 'Kebun jeruk Banjaran', 'Pemantauan pH tanah sebelum pemupukan.', 6],
            ['Rain-01 Kertasari', 'Curah Hujan', 'Perbukitan Kertasari', 'Pencatatan curah hujan harian.', 100],
            ['Rain-02 Cisarua', 'Curah Hujan', 'Lahan hortikultura Cisarua', 'Peringatan dini curah hujan tinggi.', 80],
        ];

        foreach ($data as [$nama, $jenis, $lokasi, $deskripsi, $ambang]) {
            Sensor::firstOrCreate(
                ['nama_sensor' => $nama],
                ['jenis_sensor' => $jenis, 'lokasi_lahan' => $lokasi, 'deskripsi' => $deskripsi, 'ambang_batas' => $ambang]
            );
        }
    }
}
