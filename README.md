# 📊 Social Media Dashboard

A full-stack social media analytics dashboard built with the **MERN stack** (MongoDB, Express, React, Node.js) featuring real-time notifications via **Socket.IO**, caching with **Redis**, and media uploads through **Cloudinary**.

![Dashboard Preview](https://img.shields.io/badge/Status-Production%20Ready-brightgreen) ![License](https://img.shields.io/badge/License-MIT-blue) ![Node](https://img.shields.io/badge/Node-18%2B-green)

---

## ✨ Features

| Feature | Description |
|---|---|
| 📈 **Analytics Dashboard** | 6 interactive charts (Area, Bar, Pie, Line) with Recharts |
| 🔔 **Real-time Notifications** | Socket.IO powered instant like/comment/follow alerts |
| 🔐 **JWT Authentication** | Secure login with access + refresh tokens, HTTP-only cookies |
| 🎨 **Dark/Light Theme** | Persistent theme switching with system preference detection |
| 👥 **Audience Insights** | Gender, age, location demographics with visual breakdowns |
| 📝 **Post Management** | Create, like, comment with real-time feed updates |
| 📤 **Data Export** | Export analytics as CSV, JSON, or PDF |
| ☁️ **Media Uploads** | Cloudinary integration for image/video uploads |
| ⚡ **Redis Caching** | Cached analytics and post feeds for fast responses |
| 🛡️ **Security** | Helmet, CORS, rate limiting, bcrypt password hashing |

---

## 🖥️ Tech Stack

**Frontend:** React 18 · Vite · Tailwind CSS · Recharts · Socket.IO Client · React Router  
**Backend:** Express.js · MongoDB/Mongoose · Socket.IO · Redis (ioredis) · JWT · Cloudinary  
**DevOps:** Node.js 18+ · npm scripts · Environment-based config

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [MongoDB Atlas](https://cloud.mongodb.com/) account (free M0 cluster)

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/social-media-dashboard.git
cd social-media-dashboard

# Install all dependencies
cd client && npm install && cd ..
cd server && npm install && cd ..
```

### 2. Configure Environment

```bash
cd server
cp .env.example .env
```

Edit `server/.env` with your credentials (see [API Keys Setup](#-api-keys-setup) below).

### 3. Seed Demo Data

```bash
cd server
npm run seed
```

This creates a demo user with sample posts. Credentials are printed after seeding.

### 4. Run the App

```bash
# Terminal 1 — Backend
cd server
npm run dev

# Terminal 2 — Frontend
cd client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and login with the demo credentials.

> **💡 Demo Mode:** The frontend works without the backend! Just enter any email/password on the login page — it auto-detects the offline backend and enters demo mode with sample data.

---

## 🔑 API Keys Setup

### MongoDB Atlas (Required - Free)

1. Go to [cloud.mongodb.com](https://cloud.mongodb.com/)
2. Click **"Create a Free Cluster"** → Select **M0 (Free Forever)**
3. Create a database user with a username & password
4. Go to **Network Access** → Click **"Add IP Address"** → Select **"Allow Access from Anywhere"**
5. Go to **Clusters** → Click **"Connect"** → Select **"Drivers"**
6. Copy the connection string and replace `<password>` with your database user password
7. Paste into `MONGO_URI` in your `.env`

### JWT Secrets (Required - Generate Locally)

Run this command twice (once for each secret):

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Paste the outputs into `JWT_SECRET` and `JWT_REFRESH_SECRET`.

### Cloudinary (Optional - Free)

1. Go to [cloudinary.com](https://cloudinary.com/) → Sign up free
2. Go to **Dashboard** → Copy your **Cloud Name**, **API Key**, and **API Secret**
3. Paste into `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`

> Free tier: 25K transformations/month, 25GB storage

### Redis / Upstash (Optional - Free)

1. Go to [upstash.com](https://upstash.com/) → Create a free Redis database
2. Copy the **Redis URL** (starts with `rediss://`)
3. Paste into `REDIS_URL`

> The app works without Redis — it just skips caching. No errors.

---

## 📁 Project Structure

```
├── client/                     # React Frontend
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/              # Route pages
│   │   ├── context/            # Auth, Socket, Theme providers
│   │   ├── services/           # API client (Axios)
│   │   └── index.css           # Design system + Tailwind
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/                     # Express Backend
│   ├── config/                 # DB, Redis, Cloudinary setup
│   ├── controllers/            # Route handlers
│   ├── middleware/              # Auth & error handling
│   ├── models/                 # Mongoose schemas
│   ├── routes/                 # API route definitions
│   ├── scripts/                # Seed scripts
│   ├── sockets/                # Socket.IO events
│   └── server.js               # Entry point
│
├── .gitignore
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/auth/register` | ❌ | Register new user |
| POST | `/api/v1/auth/login` | ❌ | Login with credentials |
| POST | `/api/v1/auth/refresh` | ❌ | Refresh access token |
| POST | `/api/v1/auth/logout` | ✅ | Logout (clear cookies) |
| GET | `/api/v1/auth/me` | ✅ | Get current user |
| GET | `/api/v1/posts` | ✅ | Get post feed |
| POST | `/api/v1/posts` | ✅ | Create post (with media) |
| POST | `/api/v1/like` | ✅ | Toggle like on post |
| POST | `/api/v1/comment` | ✅ | Add comment to post |
| POST | `/api/v1/follow` | ✅ | Toggle follow user |
| GET | `/api/v1/analytics` | ✅ | Get dashboard analytics |
| GET | `/api/v1/users/:username` | ✅ | Get user profile |

---

## 📜 License

MIT © 2024

---

Built with ❤️ using the MERN Stack
