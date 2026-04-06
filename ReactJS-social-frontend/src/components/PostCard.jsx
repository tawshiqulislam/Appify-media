import { useState } from "react";
import api from "../services/api";
import CommentSection from "./CommentSection";
import LikesModal from "./LikesModal";

export default function PostCard({
    post,
    onLikeUpdate,
    onCommentAdded,
    onCommentUpdate,
    onReplyAdded,
    refreshPost,   // <-- ADD THIS LINE
    currentUser,
}) {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [liking, setLiking] = useState(false);
    const [showLikesModal, setShowLikesModal] = useState(false);
    const [likesList, setLikesList] = useState([]);

    const fetchLikes = async () => {
        if (showLikesModal) return;
        const res = await api.get(`/posts/${post.id}/likes`);
        setLikesList(res.data.data || []);
        setShowLikesModal(true);
    };

    const handleLike = async () => {
        if (liking) return;
        setLiking(true);
        const wasLiked = post.is_liked_by_user;
        const currentCount = Number(post.likes_count) || 0;
        const newCount = wasLiked ? currentCount - 1 : currentCount + 1;
        onLikeUpdate(post.id, !wasLiked, newCount);
        try {
            await api.post(`/posts/${post.id}/like`);
        } catch (err) {
            onLikeUpdate(post.id, wasLiked, currentCount);
        } finally {
            setLiking(false);
        }
    };

    const formatDate = (date) => {
        if (!date) return "";
        const d = new Date(date);
        if (isNaN(d.getTime())) return "";
        const diff = Math.floor((Date.now() - d) / 60000);
        if (diff < 1) return "just now";
        if (diff < 60) return `${diff} minute ago`;
        if (diff < 1440) return `${Math.floor(diff / 60)} hour ago`;
        return d.toLocaleDateString();
    };

    return (
        <div className="_feed_inner_timeline_post_area _b_radious6 _padd_b24 _padd_t24 _mar_b16">
            <div className="_feed_inner_timeline_content _padd_r24 _padd_l24">
                {/* Post Header */}
                <div className="_feed_inner_timeline_post_top">
                    <div className="_feed_inner_timeline_post_box">
                        <div className="_feed_inner_timeline_post_box_image">
                            <img
                                src={
                                    post.user?.avatar ||
                                    "/assets/images/post_img.png"
                                }
                                alt=""
                                className="_post_img"
                            />
                        </div>
                        <div className="_feed_inner_timeline_post_box_txt">
                            <h4 className="_feed_inner_timeline_post_box_title">
                                {post.user?.full_name || "Unknown User"}
                            </h4>
                            <p className="_feed_inner_timeline_post_box_para">
                                {formatDate(post.created_at)} .{" "}
                                <a href="#">Public</a>
                            </p>
                        </div>
                    </div>

                    {/* Post Dropdown */}
                    <div className="_feed_inner_timeline_post_box_dropdown">
                        <div className="_feed_timeline_post_dropdown">
                            <button
                                className="_feed_timeline_post_dropdown_link"
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="4"
                                    height="17"
                                    fill="none"
                                    viewBox="0 0 4 17"
                                >
                                    <circle
                                        cx="2"
                                        cy="2"
                                        r="2"
                                        fill="#C4C4C4"
                                    />
                                    <circle
                                        cx="2"
                                        cy="8"
                                        r="2"
                                        fill="#C4C4C4"
                                    />
                                    <circle
                                        cx="2"
                                        cy="15"
                                        r="2"
                                        fill="#C4C4C4"
                                    />
                                </svg>
                            </button>
                        </div>
                        {dropdownOpen && (
                            <div className="_feed_timeline_dropdown _timeline_dropdown show">
                                <ul className="_feed_timeline_dropdown_list">
                                    {[
                                        { label: "Save Post" },
                                        { label: "Turn On Notification" },
                                        { label: "Hide" },
                                        { label: "Edit Post" },
                                        { label: "Delete Post" },
                                    ].map((item) => (
                                        <li
                                            key={item.label}
                                            className="_feed_timeline_dropdown_item"
                                        >
                                            <a
                                                href="#"
                                                className="_feed_timeline_dropdown_link"
                                                onClick={() =>
                                                    setDropdownOpen(false)
                                                }
                                            >
                                                {item.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>

                {/* Post Content */}
                {post.content && (
                    <h4 className="_feed_inner_timeline_post_title">
                        {post.content}
                    </h4>
                )}

                {/* Post Image */}
                {post.image && (
                    <div className="_feed_inner_timeline_image">
                        <img
                            src={post.image}
                            alt=""
                            className="_time_img"
                        />
                    </div>
                )}
            </div>
            <div className="_feed_inner_timeline_total_reacts _padd_r24 _padd_l24 _mar_b26">
                <div className="_feed_inner_timeline_total_reacts_image" onClick={fetchLikes} style={{ cursor: "pointer" }}>
                    <img src="/assets/images/react_img1.png" alt="" className="_react_img1" />
                    <img src="/assets/images/react_img2.png" alt="" className="_react_img" />
                    <img src="/assets/images/react_img3.png" alt="" className="_react_img _rect_img_mbl_none" />
                    <img src="/assets/images/react_img4.png" alt="" className="_react_img _rect_img_mbl_none" />
                    <img src="/assets/images/react_img5.png" alt="" className="_react_img _rect_img_mbl_none" />
                    <p className="_feed_inner_timeline_total_reacts_para">{post.likes_count || 0}</p>
                </div>
                <div className="_feed_inner_timeline_total_reacts_txt">
                    <p className="_feed_inner_timeline_total_reacts_para1">
                        <a href="#" onClick={(e) => { e.preventDefault(); setShowComments(!showComments); }}>
                            <span>{post.comments_count || 0}</span> Comment
                        </a>
                    </p>
                </div>
            </div>

            {/* Reaction Buttons */}
            <div className="_feed_inner_timeline_reaction">
                <button className={`_feed_inner_timeline_reaction_emoji _feed_reaction ${post.is_liked_by_user ? "_feed_reaction_active" : ""}`} onClick={handleLike} disabled={liking}>
                    <span className="_feed_inner_timeline_reaction_link"><span style={{ display: "flex", alignItems: "center", gap: "6px" }}>👍 {post.is_liked_by_user ? "Liked" : "Like"}</span></span>
                </button>
                <button className="_feed_inner_timeline_reaction_comment _feed_reaction" onClick={() => setShowComments(!showComments)}>
                    <span className="_feed_inner_timeline_reaction_link"><span>💬 Comment</span></span>
                </button>
            </div>

            {/* Comment Section */}
            {showComments && (
                <CommentSection
                    postId={post.id}
                    comments={post.comments || []}
                    onCommentAdded={onCommentAdded}
                    onReplyAdded={onReplyAdded}
                    onCommentUpdate={onCommentUpdate}
                    refreshPost={refreshPost}   // <-- PASS IT DOWN
                    currentUser={currentUser}
                />
            )}
            {showLikesModal && (
                <LikesModal users={likesList} onClose={() => setShowLikesModal(false)} />
            )}
        </div>
    );
}
