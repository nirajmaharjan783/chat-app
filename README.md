# Chat App

Real-time chat application using React, Node.js, Express, MongoDB and Socket.IO.

## Features

- Real-time messaging
- Edit/Delete messages
- Emoji support
- Image upload
- Typing indicator
- Online users count

---

# Frontend Setup

```bash
cd chat-frontend
npm install
npm run dev
```

---

# Backend Setup

```bash
cd chat-backend
npm install
npm run dev
```

---

# Build Backend

```bash
npm run build
npm start
```

---

# Environment Variables

Create `.env` file inside `chat-backend`

Example:

```env
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
PORT=5000
```