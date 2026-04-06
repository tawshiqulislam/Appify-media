import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useDarkMode } from "../context/DarkModeContext";
import api from "../services/api";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";
import LeftSidebar from "../components/LeftSidebar";
import RightSidebar from "../components/RightSidebar";
import Stories from "../components/Stories";

const notificationsData = [
    {
        img: "friend-req.png",
        text: "Steve Jobs posted a link in your timeline.",
        time: "42 minutes ago",
    },
    {
        img: "profile-1.png",
        text: "An admin changed the name of the group Freelacer usa to Freelacer usa.",
        time: "42 minutes ago",
    },
    {
        img: "friend-req.png",
        text: "Steve Jobs posted a link in your timeline.",
        time: "42 minutes ago",
    },
    {
        img: "profile-1.png",
        text: "An admin changed the name of the group Freelacer usa to Freelacer usa.",
        time: "42 minutes ago",
    },
    {
        img: "friend-req.png",
        text: "Steve Jobs posted a link in your timeline.",
        time: "42 minutes ago",
    },
    {
        img: "profile-1.png",
        text: "An admin changed the name of the group Freelacer usa to Freelacer usa.",
        time: "42 minutes ago",
    },
];

export default function Feed() {
    const { user, logout } = useAuth();
    const { toggleDarkMode } = useDarkMode();
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [nextCursor, setNextCursor] = useState(null);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
    const [notificationDropdownOpen, setNotificationDropdownOpen] =
        useState(false);
    const [notifyMenuOpen, setNotifyMenuOpen] = useState(false);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (!e.target.closest("._header_nav_profile"))
                setProfileDropdownOpen(false);
            if (!e.target.closest("#_notify_btn"))
                setNotificationDropdownOpen(false);
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    const fetchPosts = async (cursor = null) => {
        try {
            const url = cursor ? `/posts?cursor=${cursor}` : "/posts";
            const res = await api.get(url);
            setPosts((prev) =>
                cursor ? [...prev, ...res.data.data] : res.data.data,
            );
            setNextCursor(res.data.next_cursor);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const refreshPost = async (postId) => {
        try {
            const res = await api.get(`/posts/${postId}`);
            // The API returns { data: { ...post } } because of PostResource collection
            setPosts(prev => prev.map(p => p.id === postId ? res.data.data : p));
        } catch (err) {
            console.error('Failed to refresh post', err);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handlePostCreated = (newPost) => {
        setPosts(prev => [newPost, ...prev]);
    };

    const handleLikeUpdate = (postId, liked, newCount) => {
        setPosts(prev => prev.map(p => p.id === postId ? { ...p, is_liked_by_user: liked, likes_count: newCount } : p));
    };

    const handleCommentAdded = (postId, newComment) => {
        setPosts(prev => prev.map(p => {
            if (p.id !== postId) return p;
            return {
                ...p,
                comments: [newComment, ...(p.comments || [])],
                comments_count: (p.comments_count || 0) + 1
            };
        }));
    };

    const handleCommentUpdate = (postId, updatedComments) => {
        setPosts(prev => prev.map(p => p.id === postId ? { ...p, comments: updatedComments } : p));
    };

    const handleReplyAdded = (commentId, newReply) => {
        setPosts(prev => prev.map(post => ({
            ...post,
            comments: post.comments?.map(c =>
                c.id === commentId ? { ...c, replies: [...(c.replies || []), newReply] } : c
            )
        })));
    };

    return (
        <div className="_layout _layout_main_wrapper">
            {/* Dark Mode Toggle */}
            <div className="_layout_mode_swithing_btn">
                <button
                    type="button"
                    className="_layout_swithing_btn_link"
                    onClick={toggleDarkMode}
                >
                    <div className="_layout_swithing_btn">
                        <div className="_layout_swithing_btn_round"></div>
                    </div>
                    <div className="_layout_change_btn_ic1">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="11"
                            height="16"
                            fill="none"
                            viewBox="0 0 11 16"
                        >
                            <path
                                fill="#fff"
                                d="M2.727 14.977l.04-.498-.04.498zm-1.72-.49l.489-.11-.489.11zM3.232 1.212L3.514.8l-.282.413zM9.792 8a6.5 6.5 0 00-6.5-6.5v-1a7.5 7.5 0 017.5 7.5h-1zm-6.5 6.5a6.5 6.5 0 006.5-6.5h1a7.5 7.5 0 01-7.5 7.5v-1z"
                            />
                        </svg>
                    </div>
                    <div className="_layout_change_btn_ic2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <circle
                                cx="12"
                                cy="12"
                                r="4.389"
                                stroke="#fff"
                                transform="rotate(-90 12 12)"
                            />
                            <path
                                stroke="#fff"
                                strokeLinecap="round"
                                d="M3.444 12H1M23 12h-2.444M5.95 5.95L4.222 4.22M19.778 19.779L18.05 18.05M12 3.444V1M12 23v-2.445M18.05 5.95l1.728-1.729M4.222 19.779L5.95 18.05"
                            />
                        </svg>
                    </div>
                </button>
            </div>

            <div className="_main_layout">
                {/* Desktop Navbar */}
                <nav className="navbar navbar-expand-lg navbar-light _header_nav _padd_t10">
                    <div className="container _custom_container">
                        <div className="_logo_wrap">
                            <a className="navbar-brand" href="/">
                                <img
                                    src="/assets/images/logo.svg"
                                    alt="Logo"
                                    className="_nav_logo"
                                />
                            </a>
                        </div>
                        <button
                            className="navbar-toggler bg-light"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#navbarSupportedContent"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>

                        <div
                            className="collapse navbar-collapse"
                            id="navbarSupportedContent"
                        >
                            <div className="_header_form ms-auto">
                                <form className="_header_form_grp">
                                    <svg
                                        className="_header_form_svg"
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="17"
                                        height="17"
                                        fill="none"
                                        viewBox="0 0 17 17"
                                    >
                                        <circle
                                            cx="7"
                                            cy="7"
                                            r="6"
                                            stroke="#666"
                                        />
                                        <path
                                            stroke="#666"
                                            strokeLinecap="round"
                                            d="M16 16l-3-3"
                                        />
                                    </svg>
                                    <input
                                        className="form-control me-2 _inpt1"
                                        type="search"
                                        placeholder="input search text"
                                    />
                                </form>
                            </div>

                            <ul className="navbar-nav mb-2 mb-lg-0 _header_nav_list ms-auto _mar_r8">
                                {/* Home */}
                                <li className="nav-item _header_nav_item">
                                    <a
                                        className="nav-link _header_nav_link_active _header_nav_link"
                                        href="/"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18"
                                            height="21"
                                            fill="none"
                                            viewBox="0 0 18 21"
                                        >
                                            <path
                                                className="_home_active"
                                                stroke="#000"
                                                strokeWidth="1.5"
                                                strokeOpacity=".6"
                                                d="M1 9.924c0-1.552 0-2.328.314-3.01.313-.682.902-1.187 2.08-2.196l1.143-.98C6.667 1.913 7.732 1 9 1c1.268 0 2.333.913 4.463 2.738l1.142.98c1.179 1.01 1.768 1.514 2.081 2.196.314.682.314 1.458.314 3.01v4.846c0 2.155 0 3.233-.67 3.902-.669.67-1.746.67-3.901.67H5.57c-2.155 0-3.232 0-3.902-.67C1 18.002 1 16.925 1 14.77V9.924z"
                                            />
                                            <path
                                                className="_home_active"
                                                stroke="#000"
                                                strokeOpacity=".6"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="1.5"
                                                d="M11.857 19.341v-5.857a1 1 0 00-1-1H7.143a1 1 0 00-1 1v5.857"
                                            />
                                        </svg>
                                    </a>
                                </li>

                                {/* Friends */}
                                <li className="nav-item _header_nav_item">
                                    <a
                                        className="nav-link _header_nav_link"
                                        href="#"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="26"
                                            height="20"
                                            fill="none"
                                            viewBox="0 0 26 20"
                                        >
                                            <path
                                                fill="#000"
                                                fillOpacity=".6"
                                                fillRule="evenodd"
                                                d="M12.79 12.15h.429c2.268.015 7.45.243 7.45 3.732 0 3.466-5.002 3.692-7.415 3.707h-.894c-2.268-.015-7.452-.243-7.452-3.727 0-3.47 5.184-3.697 7.452-3.711l.297-.001h.132zm0 1.75c-2.792 0-6.12.34-6.12 1.962 0 1.585 3.13 1.955 5.864 1.976l.255.002c2.792 0 6.118-.34 6.118-1.958 0-1.638-3.326-1.982-6.118-1.982zM12.789 0c2.96 0 5.368 2.392 5.368 5.33 0 2.94-2.407 5.331-5.368 5.331h-.031a5.329 5.329 0 01-3.782-1.57 5.253 5.253 0 01-1.553-3.764C7.423 2.392 9.83 0 12.789 0zm0 1.75c-1.987 0-3.604 1.607-3.604 3.58a3.526 3.526 0 001.04 2.527 3.58 3.58 0 002.535 1.054l.03.875v-.875c1.987 0 3.605-1.605 3.605-3.58S14.777 1.75 12.789 1.75z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </a>
                                </li>

                                {/* Notifications */}
                                <li className="nav-item _header_nav_item">
                                    <span
                                        id="_notify_btn"
                                        className="nav-link _header_nav_link _header_notify_btn"
                                        onClick={() =>
                                            setNotificationDropdownOpen(
                                                !notificationDropdownOpen,
                                            )
                                        }
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="20"
                                            height="22"
                                            fill="none"
                                            viewBox="0 0 20 22"
                                        >
                                            <path
                                                fill="#000"
                                                fillOpacity=".6"
                                                fillRule="evenodd"
                                                d="M7.547 19.55c.533.59 1.218.915 1.93.915.714 0 1.403-.324 1.938-.916a.777.777 0 011.09-.056c.318.284.344.77.058 1.084-.832.917-1.927 1.423-3.086 1.423h-.002c-1.155-.001-2.248-.506-3.077-1.424a.762.762 0 01.057-1.083.774.774 0 011.092.057zM9.527 0c4.58 0 7.657 3.543 7.657 6.85 0 1.702.436 2.424.899 3.19.457.754.976 1.612.976 3.233-.36 4.14-4.713 4.478-9.531 4.478-4.818 0-9.172-.337-9.528-4.413-.003-1.686.515-2.544.973-3.299l.161-.27c.398-.679.737-1.417.737-2.918C1.871 3.543 4.948 0 9.528 0z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                        <span className="_counting">6</span>

                                        {/* Notification Dropdown */}
                                        <div
                                            id="_notify_drop"
                                            className={`_notification_dropdown${notificationDropdownOpen ? " show" : ""}`}
                                        >
                                            <div className="_notifications_content">
                                                <h4 className="_notifications_content_title">
                                                    Notifications
                                                </h4>
                                                <div className="_notification_box_right">
                                                    <button
                                                        type="button"
                                                        className="_notification_box_right_link"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setNotifyMenuOpen(
                                                                !notifyMenuOpen,
                                                            );
                                                        }}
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
                                                    {notifyMenuOpen && (
                                                        <div className="_notifications_drop_right">
                                                            <ul className="_notification_list">
                                                                <li className="_notification_item">
                                                                    <span className="_notification_link">
                                                                        Mark as
                                                                        all read
                                                                    </span>
                                                                </li>
                                                                <li className="_notification_item">
                                                                    <span className="_notification_link">
                                                                        Notification
                                                                        settings
                                                                    </span>
                                                                </li>
                                                                <li className="_notification_item">
                                                                    <span className="_notification_link">
                                                                        Open
                                                                        Notifications
                                                                    </span>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="_notifications_drop_box">
                                                <div className="_notifications_drop_btn_grp">
                                                    <button className="_notifications_btn_link">
                                                        All
                                                    </button>
                                                    <button className="_notifications_btn_link1">
                                                        Unread
                                                    </button>
                                                </div>
                                                <div className="_notifications_all">
                                                    {notificationsData.map(
                                                        (notif, i) => (
                                                            <div
                                                                className="_notification_box"
                                                                key={i}
                                                            >
                                                                <div className="_notification_image">
                                                                    <img
                                                                        src={`/assets/images/${notif.img}`}
                                                                        alt=""
                                                                        className="_notify_img"
                                                                    />
                                                                </div>
                                                                <div className="_notification_txt">
                                                                    <p className="_notification_para">
                                                                        {
                                                                            notif.text
                                                                        }
                                                                    </p>
                                                                    <div className="_nitification_time">
                                                                        <span>
                                                                            {
                                                                                notif.time
                                                                            }
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ),
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </span>
                                </li>

                                {/* Chat */}
                                <li className="nav-item _header_nav_item">
                                    <a
                                        className="nav-link _header_nav_link"
                                        href="#"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="23"
                                            height="22"
                                            fill="none"
                                            viewBox="0 0 23 22"
                                        >
                                            <path
                                                fill="#000"
                                                fillOpacity=".6"
                                                fillRule="evenodd"
                                                d="M11.43 0c2.96 0 5.743 1.143 7.833 3.22 4.32 4.29 4.32 11.271 0 15.562C17.145 20.886 14.293 22 11.405 22c-1.575 0-3.16-.33-4.643-1.012-.437-.174-.847-.338-1.14-.338-.338.002-.793.158-1.232.308-.9.307-2.022.69-2.852-.131-.826-.822-.445-1.932-.138-2.826.152-.44.307-.895.307-1.239 0-.282-.137-.642-.347-1.161C-.57 11.46.322 6.47 3.596 3.22A11.04 11.04 0 0111.43 0z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                        <span className="_counting">2</span>
                                    </a>
                                </li>
                            </ul>

                            {/* Profile Dropdown */}
                            <div className="_header_nav_profile">
                                <div className="_header_nav_profile_image">
                                    <img
                                        src="/assets/images/profile.png"
                                        alt=""
                                        className="_nav_profile_img"
                                    />
                                </div>
                                <div className="_header_nav_dropdown">
                                    <p className="_header_nav_para">
                                        {user?.full_name || "User"}
                                    </p>
                                    <button
                                        className="_header_nav_dropdown_btn _dropdown_toggle"
                                        type="button"
                                        onClick={() =>
                                            setProfileDropdownOpen(
                                                !profileDropdownOpen,
                                            )
                                        }
                                    >
                                        <svg
                                            width="10"
                                            height="6"
                                            viewBox="0 0 10 6"
                                            fill="none"
                                        >
                                            <path
                                                fill="#112032"
                                                d="M5 5l.354.354L5 5.707l-.354-.353L5 5zm4.354-3.646l-4 4-.708-.708 4-4 .708.708zm-4.708 4l-4-4 .708-.708 4 4-.708.708z"
                                            />
                                        </svg>
                                    </button>
                                </div>
                                <div
                                    id="_prfoile_drop"
                                    className={`_nav_profile_dropdown _profile_dropdown${profileDropdownOpen ? " show" : ""}`}
                                >
                                    <div className="_nav_profile_dropdown_info">
                                        <div className="_nav_profile_dropdown_image">
                                            <img
                                                src="/assets/images/profile.png"
                                                alt=""
                                                className="_nav_drop_img"
                                            />
                                        </div>
                                        <div className="_nav_profile_dropdown_info_txt">
                                            <h4 className="_nav_dropdown_title">
                                                {user?.full_name || "User"}
                                            </h4>
                                            <a
                                                href="#"
                                                className="_nav_drop_profile"
                                            >
                                                View Profile
                                            </a>
                                        </div>
                                    </div>
                                    <hr />
                                    <ul className="_nav_dropdown_list">
                                        <li className="_nav_dropdown_list_item">
                                            <a
                                                href="#"
                                                className="_nav_dropdown_link"
                                            >
                                                <div className="_nav_drop_info">
                                                    <span>
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="18"
                                                            height="19"
                                                            fill="none"
                                                            viewBox="0 0 18 19"
                                                        >
                                                            <path
                                                                fill="#377DFF"
                                                                d="M9.584 0c.671 0 1.315.267 1.783.74.468.473.721 1.112.7 1.709l.009.14c.017.147.065.287.136.395.145.242.382.418.659.488.276.071.57.03.849-.13l.155-.078c1.165-.538 2.563-.11 3.21.991l.58.99a.695.695 0 01.04.081l.055.107c.519 1.089.15 2.385-.838 3.043l-.244.15a1.046 1.046 0 00-.313.339 1.042 1.042 0 00-.11.805c.074.272.255.504.53.66l.158.1c.478.328.823.812.973 1.367.17.626.08 1.292-.257 1.86l-.625 1.022-.094.144c-.735 1.038-2.16 1.355-3.248.738l-.129-.066a1.123 1.123 0 00-.412-.095 1.087 1.087 0 00-.766.31 1.059 1.059 0 00-.316.786l-.008.163C11.956 18.022 10.88 19 9.584 19h-1.17c-1.373 0-2.486-1.093-2.484-2.398l-.008-.14a.994.994 0 00-.14-.401 1.066 1.066 0 00-.652-.493 1.12 1.12 0 00-.852.127l-.169.083a2.526 2.526 0 01-1.698.122 2.47 2.47 0 01-1.488-1.154l-.604-1.024-.08-.152a2.404 2.404 0 01.975-3.132l.1-.061c.292-.199.467-.527.467-.877 0-.381-.207-.733-.569-.94l-.147-.092a2.419 2.419 0 01-.724-3.236l.615-.993a2.503 2.503 0 013.366-.912l.126.066c.13.058.269.089.403.09a1.08 1.08 0 001.086-1.068l.008-.185c.049-.57.301-1.106.713-1.513A2.5 2.5 0 018.414 0h1.17z"
                                                            />
                                                        </svg>
                                                    </span>
                                                    Settings
                                                </div>
                                                <button
                                                    type="button"
                                                    className="_nav_drop_btn_link"
                                                >
                                                    <svg
                                                        width="6"
                                                        height="10"
                                                        fill="none"
                                                        viewBox="0 0 6 10"
                                                    >
                                                        <path
                                                            fill="#112032"
                                                            d="M5 5l.354.354L5.707 5l-.353-.354L5 5zM1.354 9.354l4-4-.708-.708-4 4 .708.708zm4-4.708l-4-4-.708.708 4 4 .708-.708z"
                                                            opacity=".5"
                                                        />
                                                    </svg>
                                                </button>
                                            </a>
                                        </li>
                                        <li className="_nav_dropdown_list_item">
                                            <a
                                                href="#"
                                                className="_nav_dropdown_link"
                                            >
                                                <div className="_nav_drop_info">
                                                    <span>
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="20"
                                                            height="20"
                                                            fill="none"
                                                            viewBox="0 0 20 20"
                                                        >
                                                            <path
                                                                stroke="#377DFF"
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth="1.5"
                                                                d="M10 19a9 9 0 100-18 9 9 0 000 18zM7.38 7.3a2.7 2.7 0 015.248.9c0 1.8-2.7 2.7-2.7 2.7M10 14.5h.009"
                                                            />
                                                        </svg>
                                                    </span>
                                                    Help & Support
                                                </div>
                                                <button
                                                    type="button"
                                                    className="_nav_drop_btn_link"
                                                >
                                                    <svg
                                                        width="6"
                                                        height="10"
                                                        fill="none"
                                                        viewBox="0 0 6 10"
                                                    >
                                                        <path
                                                            fill="#112032"
                                                            d="M5 5l.354.354L5.707 5l-.353-.354L5 5zM1.354 9.354l4-4-.708-.708-4 4 .708.708zm4-4.708l-4-4-.708.708 4 4 .708-.708z"
                                                            opacity=".5"
                                                        />
                                                    </svg>
                                                </button>
                                            </a>
                                        </li>
                                        <li className="_nav_dropdown_list_item">
                                            <a
                                                href="#"
                                                className="_nav_dropdown_link"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    logout();
                                                }}
                                            >
                                                <div className="_nav_drop_info">
                                                    <span>
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="19"
                                                            height="19"
                                                            fill="none"
                                                            viewBox="0 0 19 19"
                                                        >
                                                            <path
                                                                stroke="#377DFF"
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth="1.5"
                                                                d="M6.667 18H2.889A1.889 1.889 0 011 16.111V2.89A1.889 1.889 0 012.889 1h3.778M13.277 14.222L18 9.5l-4.723-4.722M18 9.5H6.667"
                                                            />
                                                        </svg>
                                                    </span>
                                                    Log Out
                                                </div>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Mobile Top Menu */}
                <div className="_header_mobile_menu">
                    <div className="_header_mobile_menu_wrap">
                        <div className="container">
                            <div className="_header_mobile_menu">
                                <div className="row">
                                    <div className="col-xl-12">
                                        <div className="_header_mobile_menu_top_inner">
                                            <div className="_header_mobile_menu_logo">
                                                <a
                                                    href="/"
                                                    className="_mobile_logo_link"
                                                >
                                                    <img
                                                        src="/assets/images/logo.svg"
                                                        alt="Logo"
                                                        className="_nav_logo"
                                                    />
                                                </a>
                                            </div>
                                            <div className="_header_mobile_menu_right">
                                                <form className="_header_form_grp">
                                                    <a
                                                        href="#"
                                                        className="_header_mobile_search"
                                                    >
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="17"
                                                            height="17"
                                                            fill="none"
                                                            viewBox="0 0 17 17"
                                                        >
                                                            <circle
                                                                cx="7"
                                                                cy="7"
                                                                r="6"
                                                                stroke="#666"
                                                            />
                                                            <path
                                                                stroke="#666"
                                                                strokeLinecap="round"
                                                                d="M16 16l-3-3"
                                                            />
                                                        </svg>
                                                    </a>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Bottom Navigation */}
                <div className="_mobile_navigation_bottom_wrapper">
                    <div className="_mobile_navigation_bottom_wrap">
                        <div className="container">
                            <div className="row">
                                <div className="col-xl-12">
                                    <ul className="_mobile_navigation_bottom_list">
                                        <li className="_mobile_navigation_bottom_item">
                                            <a
                                                href="/"
                                                className="_mobile_navigation_bottom_link _mobile_navigation_bottom_link_active"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="27"
                                                    fill="none"
                                                    viewBox="0 0 24 27"
                                                >
                                                    <path
                                                        className="_mobile_svg"
                                                        fill="#000"
                                                        fillOpacity=".6"
                                                        stroke="#666666"
                                                        strokeWidth="1.5"
                                                        d="M1 13.042c0-2.094 0-3.141.431-4.061.432-.92 1.242-1.602 2.862-2.965l1.571-1.321C8.792 2.232 10.256 1 12 1c1.744 0 3.208 1.232 6.136 3.695l1.572 1.321c1.62 1.363 2.43 2.044 2.86 2.965.432.92.432 1.967.432 4.06v6.54c0 2.908 0 4.362-.92 5.265-.921.904-2.403.904-5.366.904H7.286c-2.963 0-4.445 0-5.365-.904C1 23.944 1 22.49 1 19.581v-6.54z"
                                                    />
                                                    <path
                                                        fill="#fff"
                                                        stroke="#fff"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M9.07 18.497h5.857v7.253H9.07v-7.253z"
                                                    />
                                                </svg>
                                            </a>
                                        </li>
                                        <li className="_mobile_navigation_bottom_item">
                                            <a
                                                href="#"
                                                className="_mobile_navigation_bottom_link"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="27"
                                                    height="20"
                                                    fill="none"
                                                    viewBox="0 0 27 20"
                                                >
                                                    <path
                                                        className="_dark_svg"
                                                        fill="#000"
                                                        fillOpacity=".6"
                                                        fillRule="evenodd"
                                                        d="M13.334 12.405h.138l.31.001c2.364.015 7.768.247 7.768 3.81 0 3.538-5.215 3.769-7.732 3.784h-.932c-2.364-.015-7.77-.247-7.77-3.805 0-3.543 5.405-3.774 7.77-3.789l.31-.001h.138zM13.334 0c3.086 0 5.596 2.442 5.596 5.442 0 3.001-2.51 5.443-5.596 5.443H13.3a5.616 5.616 0 01-3.943-1.603A5.308 5.308 0 017.74 5.439C7.739 2.442 10.249 0 13.334 0z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </a>
                                        </li>
                                        <li className="_mobile_navigation_bottom_item">
                                            <a
                                                href="#"
                                                className="_mobile_navigation_bottom_link"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="25"
                                                    height="27"
                                                    fill="none"
                                                    viewBox="0 0 25 27"
                                                >
                                                    <path
                                                        className="_dark_svg"
                                                        fill="#000"
                                                        fillOpacity=".6"
                                                        fillRule="evenodd"
                                                        d="M10.17 23.46c.671.709 1.534 1.098 2.43 1.098.9 0 1.767-.39 2.44-1.099.36-.377.976-.407 1.374-.067.4.34.432.923.073 1.3-1.049 1.101-2.428 1.708-3.886 1.708h-.003c-1.454-.001-2.831-.608-3.875-1.71a.885.885 0 01.072-1.298 1.01 1.01 0 011.374.068zM12.663 0c5.768 0 9.642 4.251 9.642 8.22 0 2.043.549 2.909 1.131 3.827.576.906 1.229 1.935 1.229 3.88-.453 4.97-5.935 5.375-12.002 5.375-6.067 0-11.55-.405-11.998-5.296-.004-2.024.649-3.053 1.225-3.959l.203-.324c.501-.814.928-1.7.928-3.502C3.022 4.25 6.897 0 12.664 0z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                                <span className="_counting">
                                                    6
                                                </span>
                                            </a>
                                        </li>
                                        <li className="_mobile_navigation_bottom_item">
                                            <a
                                                href="#"
                                                className="_mobile_navigation_bottom_link"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        className="_dark_svg"
                                                        fill="#000"
                                                        fillOpacity=".6"
                                                        fillRule="evenodd"
                                                        d="M12.002 0c3.208 0 6.223 1.239 8.487 3.489 4.681 4.648 4.681 12.211 0 16.86-2.294 2.28-5.384 3.486-8.514 3.486-1.706 0-3.423-.358-5.03-1.097-.474-.188-.917-.366-1.235-.366-.366.003-.859.171-1.335.334-.976.333-2.19.748-3.09-.142-.895-.89-.482-2.093-.149-3.061.164-.477.333-.97.333-1.342 0-.306-.149-.697-.376-1.259C-1 12.417-.032 7.011 3.516 3.49A11.96 11.96 0 0112.002 0z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                                <span className="_counting">
                                                    2
                                                </span>
                                            </a>
                                        </li>
                                        <div className="_header_mobile_toggle">
                                            <button
                                                type="button"
                                                className="_header_mobile_btn_link"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="18"
                                                    height="14"
                                                    fill="none"
                                                    viewBox="0 0 18 14"
                                                >
                                                    <path
                                                        stroke="#666"
                                                        strokeLinecap="round"
                                                        strokeWidth="1.5"
                                                        d="M1 1h16M1 7h16M1 13h16"
                                                    />
                                                </svg>
                                            </button>
                                        </div>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main 3-column layout */}
                <div className="container _custom_container">
                    <div className="_layout_inner_wrap">
                        <div className="row">
                            {/* Left Sidebar */}
                            <div className="col-xl-3 col-lg-3 col-md-12 col-sm-12">
                                <LeftSidebar />
                            </div>

                            {/* Center Feed */}
                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                <div className="_layout_middle_wrap">
                                    <div className="_layout_middle_inner">
                                        <Stories />

                                        <CreatePost
                                            onPostCreated={handlePostCreated}
                                        />

                                        {loading && (
                                            <div className="text-center p-4">
                                                Loading posts...
                                            </div>
                                        )}

                                        {posts.map((post) => (
                                            <PostCard
                                                key={post.id}
                                                post={post}
                                                onLikeUpdate={handleLikeUpdate}
                                                onCommentAdded={
                                                    handleCommentAdded
                                                }
                                                onCommentUpdate={
                                                    handleCommentUpdate
                                                }
                                                onReplyAdded={handleReplyAdded}
                                                refreshPost={refreshPost}
                                                currentUser={user}
                                            />
                                        ))}

                                        {nextCursor && (
                                            <button
                                                onClick={() =>
                                                    fetchPosts(nextCursor)
                                                }
                                                className="btn btn-primary w-100 mt-3 mb-3"
                                            >
                                                Load more
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Right Sidebar */}
                            <div className="col-xl-3 col-lg-3 col-md-12 col-sm-12">
                                <RightSidebar />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
