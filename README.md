# 🚀 Advanced Broadcast Server

A scalable real-time broadcast server built using WebSockets, Redis Pub/Sub, and Node.js.

## ✨ Features

* Real-time messaging with Socket.IO
* Redis Pub/Sub for horizontal scaling
* JWT Authentication
* Rate limiting (anti-spam)
* CLI-based server control
* Graceful shutdown
* Minimal React frontend

## 🧱 Tech Stack

* Node.js + Express
* Socket.IO
* Redis
* React

## ⚙️ Setup

```bash
git clone https://github.com/Abhi-046/Broadcast-server.git
cd Broadcast-server
npm install
```

### Start Redis

```bash
redis-server
```

### Start Backend

```bash
node cli.js start
```

### Start Frontend

```bash
cd client
npm install
npm run dev
```

## 💻 CLI Usage

```bash
broadcast-server start
broadcast-server connect
```

## 🧠 Architecture

* WebSocket layer handles real-time communication
* Redis Pub/Sub distributes messages across instances
* Middleware ensures security and rate limiting

## 🚀 Future Improvements

* MongoDB for message persistence
* Room-based chat
* Docker deployment
* Load balancing with NGINX

## 👨‍💻 Author

Abhinav
https://roadmap.sh/projects/broadcast-server
