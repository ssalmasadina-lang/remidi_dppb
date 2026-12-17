<?php

namespace Modules\Sensor\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Modules\Sensor\Models\Sensor;

class SensorRequest extends FormRequest
{
    public function authorize(): bool
    {
        // Pembatasan hak akses sudah ditangani middleware role:admin pada route.
        return true;
    }

    public function rules(): array
    {
        return [
            'nama_sensor' => ['required', 'string', 'max:100'],
            'jenis_sensor' => ['required', Rule::in(Sensor::JENIS)],
            'lokasi_lahan' => ['required', 'string', 'max:150'],
            'deskripsi' => ['nullable', 'string', 'max:1000'],
            'ambang_batas' => ['nullable', 'integer', 'min:0', 'max:100000'],
        ];
    }

    public function messages(): array
    {
        return [
            'required' => ':attribute wajib diisi.',
            'max' => ':attribute maksimal :max karakter.',
            'in' => 'Pilih salah satu jenis sensor yang tersedia.',
            'integer' => ':attribute harus berupa angka bulat.',
            'ambang_batas.min' => 'Ambang batas tidak boleh negatif.',
            'ambang_batas.max' => 'Ambang batas terlalu besar.',
        ];
    }

    public function attributes(): array
    {
        return [
            'nama_sensor' => 'Nama sensor',
            'jenis_sensor' => 'Jenis sensor',
            'lokasi_lahan' => 'Lokasi lahan',
            'deskripsi' => 'Deskripsi',
            'ambang_batas' => 'Ambang batas',
        ];
    }
}
