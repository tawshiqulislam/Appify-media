<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CommentResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'content' => $this->content,
            'user' => new UserResource($this->user),
            'likes_count' => (int) ($this->likes_count ?? 0),
            'is_liked_by_user' => $this->when($request->user(), fn() => $this->isLikedBy($request->user()->id), false),
            'replies' => ReplyResource::collection($this->whenLoaded('replies')),
            'created_at' => $this->created_at,
        ];
    }
}
