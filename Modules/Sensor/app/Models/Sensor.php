<?php

namespace Modules\Sensor\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Modules\Laporan\Models\Laporan;

class Sensor extends Model
{
    public const JENIS = ['Kelembapan Tanah', 'Suhu', 'pH', 'Curah Hujan'];

    protected $table = 'sensors';

    protected $fillable = [
        'nama_sensor',
        'jenis_sensor',
        'lokasi_lahan',
        'deskripsi',
        'ambang_batas',
    ];

    protected function casts(): array
    {
        return ['ambang_batas' => 'integer'];
    }

    public function laporan(): HasMany
    {
        return $this->hasMany(Laporan::class, 'sensor_id');
    }
}
