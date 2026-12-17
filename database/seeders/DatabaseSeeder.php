<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Modules\Laporan\Database\Seeders\LaporanDatabaseSeeder;
use Modules\Sensor\Database\Seeders\SensorDatabaseSeeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $akun = [
            [
                'name' => 'Admin AgriSense',
                'email' => 'admin@agrisense.test',
                'role' => 'admin',
            ],
            [
                'name' => 'Asep Petani',
                'email' => 'petani@agrisense.test',
                'role' => 'petani',
            ],
        ];

        foreach ($akun as $data) {
            // forceFill: kolom role sengaja tidak masuk $fillable agar tidak bisa diisi lewat form register.
            User::firstOrNew(['email' => $data['email']])->forceFill($data + [
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ])->save();
        }

        $this->call([
            SensorDatabaseSeeder::class,
            LaporanDatabaseSeeder::class,
        ]);
    }
}
