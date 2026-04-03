<?php

use Illuminate\Http\Request;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PostController;
use App\Http\Controllers\Api\CommentController;
use App\Http\Controllers\Api\ReplyController;
use App\Http\Controllers\Api\LikeController;
use Illuminate\Support\Facades\Route;

// Public routes
Route::post('/', function () {
    return response()->json(['message' => 'Welcome to the API']);
});
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);

    // Posts
    Route::apiResource('posts', PostController::class)->only(['index', 'store', 'show', 'destroy']);

    // Likes
    Route::post('/posts/{post}/like', [LikeController::class, 'togglePostLike']);
    Route::get('/posts/{post}/likes', [LikeController::class, 'postLikes']);

    Route::post('/comments/{comment}/like', [LikeController::class, 'toggleCommentLike']);
    Route::get('/comments/{comment}/likes', [LikeController::class, 'commentLikes']);

    Route::post('/replies/{reply}/like', [LikeController::class, 'toggleReplyLike']);
    Route::get('/replies/{reply}/likes', [LikeController::class, 'replyLikes']);

    // Comments
    Route::post('/posts/{post}/comments', [CommentController::class, 'store']);
    Route::delete('/comments/{comment}', [CommentController::class, 'destroy']);

    // Replies
    Route::post('/comments/{comment}/replies', [ReplyController::class, 'store']);
    Route::delete('/replies/{reply}', [ReplyController::class, 'destroy']);
});
