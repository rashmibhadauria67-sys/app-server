import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";

import connectDB from "./src/config/db.js";
import errorHandler from "./src/middleware/errorHandler.js";

import authRoutes from "./src/routes/auth.js";
import postRoutes from "./src/routes/post.js";
import friendRoutes from "./src/routes/friend.js";
import chatRoutes from "./src/routes/chat.js";
import userRoutes from "./src/routes/user.js";

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: { origin: "*", methods: ["GET", "POST", "PUT", "PATCH", "DELETE"] }
});

// Middleware
app.use(cors());
app.use(express.json({ limit: "1mb" }));

// ✅ Health check route
app.get("/health", (req, res) => {
    res.json({ ok: true, service: "ghosain-backend" });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/friends", friendRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/user", userRoutes);

// Error handler
app.use(errorHandler);

// Socket.io
io.on("connection", (socket) => {
    socket.on("join", (userId) => socket.join(String(userId)));

    socket.on("send_message", (payload) => {
        const { sender, receiver, text, voice } = payload || {};
        io.to(String(receiver)).emit("receive_message", {
            sender,
            receiver,
            text,
            voice,
            createdAt: new Date().toISOString()
        });
    });
});

const PORT = process.env.PORT || 4000;

(async () => {
    await connectDB();
    httpServer.listen(PORT, () => {
        console.log(`✅ Server running on port ${PORT}`);
    });
})();