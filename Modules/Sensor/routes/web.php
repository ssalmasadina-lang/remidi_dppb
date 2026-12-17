<?php

use Illuminate\Support\Facades\Route;
use Modules\Sensor\Http\Controllers\SensorController;

// auth: semua pengguna yang sudah login boleh melihat daftar sensor.
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('sensor', [SensorController::class, 'index'])->name('sensor.index');

    // role:admin: hanya admin yang boleh tambah, edit, dan hapus sensor.
    Route::middleware('role:admin')->group(function () {
        Route::get('sensor/create', [SensorController::class, 'create'])->name('sensor.create');
        Route::post('sensor', [SensorController::class, 'store'])->name('sensor.store');
        Route::get('sensor/{sensor}/edit', [SensorController::class, 'edit'])->name('sensor.edit');
        Route::put('sensor/{sensor}', [SensorController::class, 'update'])->name('sensor.update');
        Route::delete('sensor/{sensor}', [SensorController::class, 'destroy'])->name('sensor.destroy');
    });
});
