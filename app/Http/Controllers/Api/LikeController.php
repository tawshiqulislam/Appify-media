<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use App\Models\Comment;
use App\Models\Reply;
use App\Models\PostLike;
use App\Models\CommentLike;
use App\Models\ReplyLike;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LikeController extends Controller
{
    // Post Like
    public function togglePostLike(Post $post)
    {
        $userId = Auth::id();
        $like = PostLike::where('user_id', $userId)->where('post_id', $post->id)->first();

        if ($like) {
            $like->delete();
            $liked = false;
        } else {
            PostLike::create(['user_id' => $userId, 'post_id' => $post->id]);
            $liked = true;
        }

        $count = $post->likes()->count();

        return response()->json([
            'liked' => $liked,
            'likes_count' => $count
        ]);
    }

    public function postLikes(Post $post)
    {
        $likes = $post->likes()->with('user')->get()->pluck('user');
        return response()->json($likes);
    }

    // Comment Like
    public function toggleCommentLike(Comment $comment)
    {
        $userId = Auth::id();
        $like = CommentLike::where('user_id', $userId)->where('comment_id', $comment->id)->first();

        if ($like) {
            $like->delete();
            $liked = false;
        } else {
            CommentLike::create(['user_id' => $userId, 'comment_id' => $comment->id]);
            $liked = true;
        }

        $count = $comment->likes()->count();

        return response()->json([
            'liked' => $liked,
            'likes_count' => $count
        ]);
    }

    public function commentLikes(Comment $comment)
    {
        $likes = $comment->likes()->with('user')->get()->pluck('user');
        return response()->json($likes);
    }

    // Reply Like
    public function toggleReplyLike(Reply $reply)
    {
        $userId = Auth::id();
        $like = ReplyLike::where('user_id', $userId)->where('reply_id', $reply->id)->first();

        if ($like) {
            $like->delete();
            $liked = false;
        } else {
            ReplyLike::create(['user_id' => $userId, 'reply_id' => $reply->id]);
            $liked = true;
        }

        $count = $reply->likes()->count();

        return response()->json([
            'liked' => $liked,
            'likes_count' => $count
        ]);
    }

    public function replyLikes(Reply $reply)
    {
        $likes = $reply->likes()->with('user')->get()->pluck('user');
        return response()->json($likes);
    }
}
