<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('Home', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('/product/{id}',
    fn($id) => Inertia::render('ProductShow', ['id' => (int)$id]));


require __DIR__ . '/settings.php';
