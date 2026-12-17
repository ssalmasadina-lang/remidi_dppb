<?php

use Illuminate\Support\Facades\Route;
use Modules\Laporan\Http\Controllers\LaporanController;

Route::middleware(['auth', 'verified'])->prefix('laporan')->name('laporan.')->group(function () {
    Route::get('/', [LaporanController::class, 'index'])->name('index');
    Route::get('data', [LaporanController::class, 'data'])->name('data');

    // Hanya petani yang mengirim dan mengubah laporan (milik sendiri).
    Route::middleware('role:petani')->group(function () {
        Route::post('/', [LaporanController::class, 'store'])->name('store');
        Route::put('{laporan}', [LaporanController::class, 'update'])->name('update');
    });

    // Admin: hapus semua laporan. Petani: hapus miliknya (dicek di controller).
    Route::delete('{laporan}', [LaporanController::class, 'destroy'])->name('destroy');
});
