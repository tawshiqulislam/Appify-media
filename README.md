# 📱 Social Media Application (Laravel + React)

A full-stack social media application built with **Laravel (Backend API)** and **React + Vite (Frontend)**.
Users can create posts, like, comment, and reply in real-time with a modern UI.

---

## 🚀 Tech Stack

### Backend

* PHP ^8.3
* Laravel ^13

### Frontend

* React ^19
* Vite ^8
* Axios
* React Router

---

## ⚙️ Requirements

Make sure your system has the following installed:

### Backend Requirements

* PHP >= 8.3
* Composer
* MySQL / MariaDB

### Frontend Requirements

* Node.js >= 18
* npm >= 9

---

## 📦 Installation & Setup

Follow these steps to run the project locally:

---

### 🔧 Backend Setup (Laravel)

1. Clone the repository

```bash
git clone <your-repo-url>
cd <project-folder>
```

2. Install PHP dependencies

```bash
composer install
```

3. Create `.env` file

```bash
cp .env.example .env
```

4. Configure database in `.env`

```env
DB_DATABASE=your_database_name
DB_USERNAME=your_db_user
DB_PASSWORD=your_db_password
```

5. Generate app key

```bash
php artisan key:generate
```

6. Run migrations

```bash
php artisan migrate
```

7. Start Laravel server

```bash
php artisan serve
```

Backend will run on:

```
http://127.0.0.1:8000
```

---

### 💻 Frontend Setup (React + Vite)

1. Open a new terminal and go to frontend folder

```bash
cd ReactJS-social-frontend
```

2. Install dependencies

```bash
npm install
```

3. Start development server

```bash
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## 🔗 API Configuration

Make sure your frontend API base URL is pointing to Laravel backend.

Example (Axios config):

## baseURL: "http://127.0.0.1:8000/api"

---

## ✨ Features

* 📝 Create Posts
* ❤️ Like / Unlike Posts
* 💬 Comment System
* ↩️ Reply to Comments
* 👀 View Likes Modal
* ⚡ Optimistic UI Updates
* 🔄 Real-time feel without reload

---

## 📌 Notes

* Ensure backend is running before starting frontend
* Use correct API base URL in frontend
* Database must be created before migration

---

## 👨‍💻 Author

Developed by **Md. Tawshiqul Islam Rafi**

---

## 📄 License

This project is open-source and available under the MIT License.
