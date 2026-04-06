import { useState } from "react";
import api from "../services/api";

export default function ReplyItem({ reply }) {
    // Safely initialize state with fallback values
    const [liked, setLiked] = useState(reply.is_liked_by_user ?? false);
    const [likesCount, setLikesCount] = useState(() => {
        const count = Number(reply.likes_count);
        return isNaN(count) ? 0 : count;
    });

    const handleLike = async () => {
        const newLiked = !liked;
        // Optimistic update
        setLiked(newLiked);
        setLikesCount(prev => newLiked ? prev + 1 : prev - 1);
        try {
            const res = await api.post(`/replies/${reply.id}/like`);
            // Update with actual server values to ensure consistency
            setLiked(res.data.liked);
            setLikesCount(res.data.likes_count);
        } catch (err) {
            // Revert optimistic update on error
            setLiked(!newLiked);
            setLikesCount(prev => !newLiked ? prev + 1 : prev - 1);
            console.error(err);
        }
    };

    const formatDate = (date) => {
        if (!date) return "";
        const d = new Date(date);
        if (isNaN(d.getTime())) return "";
        const diff = Math.floor((Date.now() - d) / 60000);
        if (diff < 1) return "just now";
        if (diff < 60) return `${diff}m`;
        if (diff < 1440) return `${Math.floor(diff / 60)}h`;
        return d.toLocaleDateString();
    };

    return (
        <div
            className="_comment_main"
            style={{
                marginBottom: "14px",
                display: "flex",
                gap: "10px",
                width: "100%",
            }}
        >
            {/* Avatar */}
            <div style={{ flexShrink: 0 }}>
                <img
                    src="/assets/images/txt_img.png"
                    alt=""
                    style={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "50%",
                        objectFit: "cover",
                    }}
                />
            </div>

            {/* Content */}
            <div style={{ flex: 1, width: "100%" }}>
                <div
                    style={{
                        background: "#f0f2f5",
                        borderRadius: "18px",
                        padding: "10px 14px",
                        width: "100%",
                        maxWidth: "100%",
                    }}
                >
                    <h4
                        style={{
                            fontSize: "13px",
                            fontWeight: 600,
                            marginBottom: "4px",
                            color: "#050505",
                            textAlign: "start",
                        }}
                    >
                        {reply.user?.full_name || "Anonymous"}
                    </h4>

                    <p
                        style={{
                            fontSize: "13px",
                            color: "#1c1e21",
                            margin: 0,
                            lineHeight: "1.4",
                            wordBreak: "break-word",
                            textAlign: "start",
                        }}
                    >
                        {reply.content}
                    </p>
                </div>

                {/* Actions */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        marginTop: "4px",
                        paddingLeft: "6px",
                        fontSize: "12px",
                        color: "#65676b",
                    }}
                >
                    <button
                        onClick={handleLike}
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            fontWeight: liked ? 600 : 400,
                            color: liked ? '#1890ff' : '#65676b',
                        }}
                    >
                        {liked ? 'Liked' : 'Like'}
                    </button>

                    <span>{likesCount} {likesCount === 1 ? 'like' : 'likes'}</span>

                    <span style={{ color: "#999" }}>
                        {formatDate(reply.created_at)}
                    </span>
                </div>
            </div>
        </div>
    );
}
