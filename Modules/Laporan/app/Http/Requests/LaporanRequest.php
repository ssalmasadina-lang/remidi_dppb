<?php

namespace Modules\Laporan\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class LaporanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'sensor_id' => ['required', 'integer', 'exists:sensors,id'],
            'deskripsi_laporan' => ['required', 'string', 'min:10', 'max:2000'],
            // jpg/png/pdf, maksimal 2 MB (2048 KB)
            'file_bukti' => ['nullable', 'file', 'mimes:jpg,jpeg,png,pdf', 'max:2048'],
        ];
    }

    public function messages(): array
    {
        return [
            'sensor_id.required' => 'Pilih sensor yang dilaporkan.',
            'sensor_id.exists' => 'Sensor yang dipilih tidak ditemukan.',
            'deskripsi_laporan.required' => 'Deskripsi kondisi wajib diisi.',
            'deskripsi_laporan.min' => 'Deskripsi minimal :min karakter agar laporan jelas.',
            'file_bukti.mimes' => 'File bukti harus berformat JPG, PNG, atau PDF.',
            'file_bukti.max' => 'Ukuran file bukti maksimal 2 MB.',
            'file_bukti.file' => 'File bukti tidak valid.',
        ];
    }
}
