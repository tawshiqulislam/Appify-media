<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreReplyRequest;
use App\Http\Resources\ReplyResource;
use App\Models\Comment;
use App\Models\Reply;
use Illuminate\Support\Facades\Auth;

class ReplyController extends Controller
{
    public function store(StoreReplyRequest $request, Comment $comment)
    {
        $reply = Reply::create([
            'user_id' => $request->user()->id,
            'comment_id' => $comment->id,
            'content' => $request->content,
        ]);

        $reply->refresh();
        $reply->load('user');
        $reply->loadCount('likes');

        return new ReplyResource($reply);
    }

    public function destroy(Reply $reply)
    {
        if ($reply->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $reply->delete();
        return response()->json(['message' => 'Reply deleted']);
    }
}
