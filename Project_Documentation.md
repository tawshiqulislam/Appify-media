Include a brief documentation describing what you built and any decisions you made.# Buddy Script Social Feed – Project Documentation

## Overview

A full‑stack social media feed application built with **Laravel** (backend API) and **React.js** (frontend). Users can register, log in, create public/private posts with text and images, like/unlike posts/comments/replies, and comment with nested replies. The design strictly follows the provided HTML/CSS templates (Login, Register, Feed).

## Tech Stack

| Layer       | Technology                                                                 |
|-------------|----------------------------------------------------------------------------|
| Backend     | Laravel 13, MySQL, Sanctum (API token authentication), Storage (public disk) |
| Frontend    | React ^19, Vite ^8, React Router, Axios, Context API                          |
| Styling     | Exact original CSS (Bootstrap + custom CSS) – no design changes           |

## Key Features Implemented

1. **Authentication** – JWT‑like tokens via Sanctum. Registration requires first name, last name, email, password. Login returns a token stored in `localStorage` (HTTP‑only cookies also possible but token chosen for simplicity with Postman testing).

2. **Posts** – Create with text + optional image, choose privacy (public/private). Feed shows public posts from all users + private posts of the logged‑in user. Newest first with cursor pagination (scalable to millions).

3. **Interactions** – Like/unlike posts, comments, replies. Each shows a modal with the list of users who liked. Comment counts update instantly.

4. **Comment System** – Nested replies. Each comment and reply has its own like button and count. Comments and replies are displayed in a modern, Facebook‑like card style.

5. **Real‑time UI updates** – After adding a comment or reply, the entire post is refetched (`refreshPost`) to guarantee consistency. Optimistic updates are used for likes to provide instant feedback.

6. **Image Upload** – Posts can include a single image (JPEG, PNG, GIF, max 2MB). Stored in `storage/app/public/posts` and served via a symlink.

## Important Design Decisions

### Backend

- **Sanctum Tokens** – Simple, stateless, works well with React SPA. We used `localStorage` for ease of development; in production you might switch to HTTP‑only cookies for extra security.
- **Cursor Pagination** – Instead of `offset/limit`, we used `cursorPaginate()` to avoid performance degradation on large datasets. The frontend sends the last `created_at` as cursor.
- **Privacy Filter** – Posts are fetched with a `WHERE` clause: `privacy = 'public' OR (privacy = 'private' AND user_id = auth()->id())`. This ensures users only see private posts they own.
- **Eager Loading** – All endpoints load necessary relationships (`user`, `comments.user`, `comments.replies.user`) to avoid N+1 queries. Counts are added via `withCount()`.
- **Resource Classes** – `PostResource`, `CommentResource`, `ReplyResource`, `UserResource` shape consistent JSON responses with `is_liked_by_user` computed on the fly.

### Frontend

- **Context API** – `AuthContext` manages user state and authentication functions. `DarkModeContext` handles theme switching.
- **Refetch on Mutation** – For comments and replies, we call `refreshPost(postId)` after the API call. This guarantees the UI matches the server state without complex optimistic updates (except for likes, which use a simple optimistic pattern).
- **Exact Design** – All CSS files were copied to `public/assets/`, and every component uses the original class names. No additional CSS was written; only inline styles for spacing tweaks where absolutely necessary.
- **Responsive Layout** – The provided responsive CSS is fully preserved, including mobile navigation and sidebars that collapse on smaller screens.

## Database Schema (Simplified)

- `users` – id, first_name, last_name, email, password, timestamps.
- `posts` – id, user_id, content, image, privacy (enum public/private), timestamps. Indexes: (privacy, created_at), (user_id, created_at).
- `post_likes` – id, user_id, post_id, unique (user_id, post_id).
- `comments` – id, user_id, post_id, content, timestamps. Index: (post_id, created_at).
- `comment_likes` – id, user_id, comment_id, unique (user_id, comment_id).
- `replies` – id, user_id, comment_id, content, timestamps. Index: (comment_id, created_at).
- `reply_likes` – id, user_id, reply_id, unique (user_id, reply_id).

All foreign keys use `onDelete('cascade')`.

## Deployment Notes

- Backend requires PHP 8.3+, MySQL 5.7+, and the `storage:link` artisan command to serve images.
- Frontend built with `npm run build` and can be hosted on any static server (Vercel, Netlify, Nginx).
- CORS is enabled in Laravel to allow requests from the React frontend origin.

## Testing

- Use Postman to test API endpoints (registration, login, post creation, likes, comments, replies).
- Frontend tested manually on Chrome, Firefox, and responsive modes.

## Future Improvements

- Real‑time notifications (WebSockets).
- Post editing and deletion.
- Infinite scroll instead of “Load more” button.
- Image preview before upload.
- Better error handling with toasts.
