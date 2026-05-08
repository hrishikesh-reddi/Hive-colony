# 🐝 HIVE — Social Media Feed
### Project 8 | Full-Stack MERN Assignment

A full-stack social networking application built with **MongoDB, Express.js, React, Node.js, and EJS (JSP-equivalent)**.

---

## Architecture

```
hive_extracted/
├── server/               ← Node.js + Express backend
│   ├── index.js          ← Entry: Express + Socket.io
│   ├── models/           ← Mongoose schemas (User, Post, Follow, Notification)
│   ├── routes/           ← REST API routes
│   ├── middleware/       ← JWT auth middleware
│   └── views/profile.ejs ← Public profile (JSP-equivalent via EJS)
│
└── src/                  ← React + Vite frontend
    ├── lib/api.ts        ← API client (JWT auto-attach)
    ├── context/          ← AppContext (auth + Socket.io)
    ├── pages/            ← Home, Login, Profile, Notifications
    └── components/       ← FeedCard, Navbar, etc.
```

---

## Setup

### Prerequisites
- **Node.js** v18+
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- **Cloudinary** account (free tier works) for image uploads

### 1. Backend Setup

```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI, JWT secret, and Cloudinary credentials
npm install
npm run dev     # Starts server on http://localhost:4000
```

### 2. Frontend Setup

```bash
# From project root
npm install
# .env.local already has VITE_API_URL=http://localhost:4000
npm run dev     # Starts React on http://localhost:3000
```

### 3. Access the app

| URL | Description |
|-----|-------------|
| http://localhost:3000 | React SPA |
| http://localhost:4000/api/health | API health check |
| http://localhost:4000/u/:username | **Public profile (EJS/JSP)** |

---

## API Reference

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account, returns JWT |
| POST | `/api/auth/login` | Login, returns JWT |
| GET | `/api/auth/me` | Get current user |

### Feed
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/feed` | Personalized feed (follows-based) |
| GET | `/api/feed/explore` | Public trending posts |

### Posts
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/posts` | Create post |
| DELETE | `/api/posts/:id` | Delete own post |
| POST | `/api/posts/:id/like` | Toggle like |
| POST | `/api/posts/:id/comment` | Add comment |
| GET | `/api/posts/:id/comments` | Get comments |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/:username/profile` | Public profile + posts |
| POST | `/api/users/:id/follow` | Follow user |
| DELETE | `/api/users/:id/follow` | Unfollow user |

### Upload
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload` | Upload image to Cloudinary |

### Notifications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notifications` | Get all notifications |
| PATCH | `/api/notifications/:id/read` | Mark as read |
| PATCH | `/api/notifications/read-all` | Mark all as read |

---

## Real-time Features (Socket.io)

Events broadcast from server to client:
- `notification:new` — new like, comment, or follow notification
- `post:liked` — live like count update  
- `post:commented` — new comment appears in real-time

Client emits:
- `join` — joins personal room on login (`user:<userId>`)

---

## JSP-Equivalent (EJS Public Profiles)

Public profile pages at `/u/:username` are **server-side rendered** using EJS templates (labeled as JSP-equivalent in this assignment). They:
- Are accessible without login
- Show bio, stats, and recent posts
- Include a CTA to join Hive
- Have proper Open Graph meta tags for link previews

---

## Technologies Used

| Layer | Technology |
|-------|-----------|
| Database | MongoDB + Mongoose |
| Backend | Node.js + Express.js |
| Authentication | JWT (jsonwebtoken) |
| Real-time | Socket.io |
| Image Upload | Cloudinary + Multer |
| Template Engine | EJS (JSP-equivalent) |
| Frontend | React 19 + Vite |
| Styling | Tailwind CSS v4 |
| State | React Context + localStorage |
| Routing | React Router v7 |
| Animations | Framer Motion |
