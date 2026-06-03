import { Server as HTTPServer } from "http";
import { Server } from "socket.io";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";

let io: Server | null = null;

export function getIO() {
  return io;
}

export function initSocketServer(httpServer: HTTPServer) {
  if (io) return io;

  io = new Server(httpServer, {
    cors: {
      origin: process.env.NEXTAUTH_URL || "http://localhost:3000",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log(`Client connected: ${socket.id}`);

    // Join global chat room
    socket.join("global");

    // Handle joining user-specific room
    socket.on("join-user", (userId: string) => {
      socket.join(`user:${userId}`);
      socket.data.userId = userId;

      // Broadcast online status
      io?.to("global").emit("user-online", { userId, status: "online" });
    });

    // Handle chat messages
    socket.on("send-message", async (data: {
      content: string;
      type: "global" | "party" | "private";
      receiverId?: string;
      senderId?: string;
      senderUsername?: string;
    }) => {
      try {
        const message = {
          id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15),
          senderId: data.senderId || socket.data.userId,
          senderUsername: data.senderUsername || "Unknown",
          content: data.content,
          type: data.type,
          timestamp: new Date(),
          receiverId: data.receiverId,
        };

        // Save to database if senderId is available
        if (data.senderId) {
          await prisma.message.create({
            data: {
              senderId: data.senderId,
              content: data.content,
              type: data.type,
              receiverId: data.receiverId || null,
            },
          }).catch(() => {}); // Silently fail if DB error
        }

        // Emit to appropriate room
        if (data.type === "global") {
          io?.to("global").emit("new-message", message);
        } else if (data.type === "private" && data.receiverId) {
          io?.to(`user:${data.receiverId}`).emit("new-message", message);
          io?.to(`user:${data.senderId}`).emit("new-message", message);
        } else if (data.type === "party") {
          io?.to("global").emit("new-message", message);
        }
      } catch (error) {
        console.error("Socket message error:", error);
      }
    });

    // Handle typing indicators
    socket.on("typing", (data: { userId: string; username: string; isTyping: boolean }) => {
      socket.to("global").emit("user-typing", data);
    });

    // Handle friend request notifications
    socket.on("friend-request", (data: { toUserId: string; fromUsername: string }) => {
      io?.to(`user:${data.toUserId}`).emit("friend-request-received", {
        message: `${data.fromUsername} sent you a friend request`,
      });
    });

    // Handle match invitations
    socket.on("match-invite", (data: { toUserId: string; fromUsername: string; mode: string }) => {
      io?.to(`user:${data.toUserId}`).emit("match-invite-received", {
        message: `${data.fromUsername} invited you to ${data.mode}`,
        mode: data.mode,
        fromUsername: data.fromUsername,
      });
    });

    // Handle disconnect
    socket.on("disconnect", () => {
      if (socket.data.userId) {
        io?.to("global").emit("user-offline", {
          userId: socket.data.userId,
          status: "offline",
        });
      }
      console.log(`Client disconnected: ${socket.id}`);
    });
  });

  return io;
}
