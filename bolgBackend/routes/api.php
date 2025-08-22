<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\BlogController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


Route::post('register' , [AuthController::class , 'register']);
Route::get('/email/verify/{id}/{hash}', [AuthController::class, 'verifyEmail'])
    ->name('verification.verify');
Route::post('/login' , [AuthController::class , 'login'] );

Route::get('/' , function(){
    return 'API';
});

Route::apiResource('blog' , BlogController::class)->only(['index', 'show']);

Route::middleware('auth:sanctum')->group(function(){
     Route::post('/blogs', [BlogController::class, 'store']);
});

