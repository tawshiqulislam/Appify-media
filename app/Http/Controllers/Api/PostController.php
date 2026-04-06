<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePostRequest;
use App\Http\Resources\PostResource;
use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Auth;

class PostController extends Controller
{
    public function index(Request $request)
    {
        $posts = Post::with(['user', 'comments.user', 'comments.replies.user'])
            ->withCount(['likes', 'comments'])
            ->where(function ($query) use ($request) {
                $query->where('privacy', 'public')
                    ->orWhere(function ($q) use ($request) {
                        $q->where('privacy', 'private')
                            ->where('user_id', $request->user()->id);
                    });
            })
            ->orderBy('created_at', 'desc')
            ->cursorPaginate(15);

        $posts->getCollection()->transform(function ($post) {
            $post->likes_count = (int) $post->likes_count;
            $post->comments_count = (int) $post->comments_count;
            return $post;
        });

        return PostResource::collection($posts);
    }

    public function store(StorePostRequest $request)
    {
        $data = $request->only(['content', 'privacy']);
        $data['user_id'] = $request->user()->id;

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('posts', 'public');
            $data['image'] = $path;
        }

        $post = Post::create($data);
        $post->refresh();
        $post->load('user');
        $post->loadCount(['likes', 'comments']);

        return new PostResource($post);
    }

    public function show(Post $post)
    {
        if ($post->privacy === 'private' && $post->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        $post->load(['user', 'comments.user', 'comments.replies.user']);
        $post->loadCount(['likes', 'comments']);
        return new PostResource($post);
    }

    public function destroy(Post $post)
    {
        if ($post->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        if ($post->image) {
            Storage::disk('public')->delete($post->image);
        }

        $post->delete();
        return response()->json(['message' => 'Post deleted']);
    }
}
