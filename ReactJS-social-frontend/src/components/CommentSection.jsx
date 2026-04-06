import { useState } from "react";
import api from "../services/api";
import ReplyItem from "./ReplyItem";

export default function CommentSection({
    postId,
    comments,
    onCommentAdded,
    onReplyAdded,
    onCommentUpdate,
    refreshPost,
    currentUser,
}) {
    const [newComment, setNewComment] = useState("");
    const [loading, setLoading] = useState(false);
    const [replyOpen, setReplyOpen] = useState({});
    const [replyContent, setReplyContent] = useState({});
    const [replying, setReplying] = useState({});

    const handleAddComment = async () => {
        if (!newComment.trim()) return;
        setLoading(true);
        try {
            await api.post(`/posts/${postId}/comments`, { content: newComment });
            // Refresh the entire post to get the new comment
            await refreshPost(postId);
            setNewComment('');
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleReplySubmit = async (commentId) => {
        const content = replyContent[commentId];
        if (!content?.trim()) return;
        setReplying(prev => ({ ...prev, [commentId]: true }));
        try {
            await api.post(`/comments/${commentId}/replies`, { content });
            // Refresh the post to get the new reply
            await refreshPost(postId);
            setReplyOpen(prev => ({ ...prev, [commentId]: false }));
            setReplyContent(prev => ({ ...prev, [commentId]: '' }));
        } catch (err) {
            console.error(err);
        } finally {
            setReplying(prev => ({ ...prev, [commentId]: false }));
        }
    };

    const handleCommentLike = async (commentId, currentLiked, currentCount) => {
        const safeCount = currentCount ?? 0;

        const updatedComments = comments.map((c) => {
            if (c.id === commentId) {
                return {
                    ...c,
                    is_liked_by_user: !currentLiked,
                    likes_count: currentLiked ? safeCount - 1 : safeCount + 1,
                };
            }
            return c;
        });

        // ✅ update UI immediately
        onCommentUpdate(postId, updatedComments);

        try {
            await api.post(`/comments/${commentId}/like`);
        } catch (err) {
            console.error(err);
        }
    };

    const toggleReply = (commentId) => {
        setReplyOpen((prev) => ({ ...prev, [commentId]: !prev[commentId] }));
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
            className="_feed_inner_timeline_cooment_area"
            style={{ marginTop: "16px" }}
        >
            {/* Add new comment input */}
            <div
                className="_feed_inner_comment_box"
                style={{
                    marginBottom: "24px",
                    borderRadius: "24px",
                }}
            >
                <div className="_feed_inner_comment_box_form">
                    <div className="_feed_inner_comment_box_content">
                        <div className="_feed_inner_comment_box_content_image">
                            <img
                                src="/assets/images/comment_img.png"
                                alt=""
                                className="_comment_img"
                                style={{ width: "32px", borderRadius: "50%" }}
                            />
                        </div>
                        <div
                            className="_feed_inner_comment_box_content_txt"
                            style={{ flex: 1 }}
                        >
                            <textarea
                                className="form-control _comment_textarea"
                                placeholder="Write a comment..."
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="_feed_inner_comment_box_icon">
                        <button
                            className="_feed_inner_comment_box_icon_btn"
                            onClick={handleAddComment}
                            disabled={loading}
                            style={{
                                background: "#1890ff",
                                border: "none",
                                borderRadius: "16px",
                                padding: "4px 10px",
                                color: "#fff",
                                fontSize: "12px",
                            }}
                        >
                            {loading ? "..." : "Comment"}
                        </button>
                    </div>
                </div>
            </div>

            {/* Comments list */}
            <div className="_timline_comment_main">
                {comments.length === 0 && (
                    <div
                        style={{
                            textAlign: "center",
                            color: "#999",
                            padding: "20px",
                        }}
                    >
                        No comments yet. Be the first to comment!
                    </div>
                )}
                {comments.map((comment) => (
                    <div
                        key={comment.id}
                        className="_comment_main"
                        style={{
                            marginBottom: "24px",
                            display: "flex",
                            gap: "12px",
                        }}
                    >
                        <div
                            className="_comment_image"
                            style={{ flexShrink: 0 }}
                        >
                            <img
                                src="/assets/images/txt_img.png"
                                alt=""
                                className="_comment_img1"
                                style={{
                                    width: "40px",
                                    height: "40px",
                                    borderRadius: "50%",
                                    objectFit: "cover",
                                }}
                            />
                        </div>
                        <div className="_comment_area" style={{ flex: 1 }}>
                            <div
                                className="_comment_details"
                                style={{
                                    borderRadius: "18px",
                                    padding: "12px 16px",
                                }}
                            >
                                <div className="_comment_details_top">
                                    <div className="_comment_name">
                                        <h4
                                            className="_comment_name_title"
                                            style={{
                                                fontSize: "14px",
                                                fontWeight: 600,
                                                marginBottom: "4px",
                                            }}
                                        >
                                            {comment.user?.full_name ||
                                                "Anonymous"}
                                        </h4>
                                    </div>
                                </div>
                                <div className="_comment_status">
                                    <p
                                        className="_comment_status_text"
                                        style={{
                                            fontSize: "14px",
                                            color: "#1c1e21",
                                            marginBottom: "8px",
                                        }}
                                    >
                                        {comment.content}
                                    </p>
                                </div>
                                <div
                                    className="_comment_actions"
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "16px",
                                        fontSize: "12px",
                                        color: "#65676b",
                                    }}
                                >
                                    <button
                                        onClick={() =>
                                            handleCommentLike(
                                                comment.id,
                                                comment.is_liked_by_user,
                                                comment.likes_count,
                                            )
                                        }
                                        style={{
                                            background: "none",
                                            border: "none",
                                            cursor: "pointer",
                                            fontWeight: comment.is_liked_by_user
                                                ? 600
                                                : 400,
                                            color: comment.is_liked_by_user
                                                ? "#1890ff"
                                                : "#65676b",
                                        }}
                                    >
                                        {comment.is_liked_by_user
                                            ? "Liked"
                                            : "Like"}
                                    </button>
                                    <button
                                        onClick={() => toggleReply(comment.id)}
                                        style={{
                                            background: "none",
                                            border: "none",
                                            cursor: "pointer",
                                            color: "#65676b",
                                        }}
                                    >
                                        Reply
                                    </button>
                                    <span style={{ fontSize: "11px" }}>
                                        {formatDate(comment.created_at)}
                                    </span>
                                </div>
                                {comment.likes_count > 0 && (
                                    <div
                                        style={{
                                            marginTop: "4px",
                                            fontSize: "12px",
                                            color: "#65676b",
                                        }}
                                    >
                                        {comment.likes_count}{" "}
                                        {comment.likes_count === 1
                                            ? "like"
                                            : "likes"}
                                    </div>
                                )}
                            </div>

                            {/* Reply form */}
                            {replyOpen[comment.id] && (
                                <div
                                    style={{
                                        marginTop: "12px",
                                        marginLeft: "48px",
                                    }}
                                >
                                    <div
                                        className="_feed_inner_comment_box_content_txt"
                                        style={{
                                            display: "flex",
                                            gap: "6px",
                                            alignItems: "center", // ✅ center instead of flex-start
                                        }}
                                    >
                                        <img
                                            src="/assets/images/comment_img.png"
                                            alt=""
                                            style={{
                                                width: "24px", // ✅ smaller avatar
                                                height: "24px",
                                                borderRadius: "50%",
                                                marginTop: "2px",
                                            }}
                                        />

                                        <textarea
                                            className="form-control"
                                            placeholder="Write a reply..."
                                            rows={1} // ✅ force small height
                                            value={
                                                replyContent[comment.id] || ""
                                            }
                                            onChange={(e) =>
                                                setReplyContent((prev) => ({
                                                    ...prev,
                                                    [comment.id]:
                                                        e.target.value,
                                                }))
                                            }
                                            style={{
                                                fontSize: "12px",
                                                padding: "6px 10px",
                                                borderRadius: "16px",
                                                resize: "none",
                                                minHeight: "32px",
                                                maxHeight: "80px",
                                            }}
                                        />

                                        <button
                                            onClick={() =>
                                                handleReplySubmit(comment.id)
                                            }
                                            disabled={replying[comment.id]}
                                            style={{
                                                background: "#1890ff",
                                                border: "none",
                                                borderRadius: "14px",
                                                padding: "4px 8px", // ✅ smaller button
                                                color: "#fff",
                                                fontSize: "11px",
                                                height: "28px",
                                                lineHeight: "1",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            {replying[comment.id]
                                                ? "..."
                                                : "Reply"}
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Existing replies */}
                            {comment.replies && comment.replies.length > 0 && (
                                <div
                                    style={{
                                        marginTop: "12px",
                                        marginLeft: "48px",
                                    }}
                                >
                                    {comment.replies.map((reply) => (
                                        <ReplyItem
                                            key={reply.id}
                                            reply={reply}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
