"use client";

import { useEffect, useRef, useCallback } from "react";
import { io, Socket } from "socket.io-client";
import { useChatStore } from "@/store/chat-store";
import { useGameStore } from "@/store/game-store";

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:3000";

let globalSocket: Socket | null = null;

export function getSocket() {
  return globalSocket;
}

export function useSocket(userId?: string, username?: string) {
  const socketRef = useRef<Socket | null>(null);
  const { addMessage, setTyping } = useChatStore();
  const { addNotification } = useGameStore();

  useEffect(() => {
    if (!userId) return;

    const socket = io(SOCKET_URL, {
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
    });
    
    socketRef.current = socket;
    globalSocket = socket;

    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
      socket.emit("join-user", userId);
    });

    socket.on("connect_error", (err) => {
      console.warn("Socket connection error (server may not be running):", err.message);
    });

    socket.on("new-message", (message) => {
      addMessage(message);
    });

    socket.on("user-typing", (data) => {
      setTyping(data.userId, data.isTyping);
    });

    socket.on("friend-request-received", (data) => {
      addNotification({
        type: "friend_request",
        title: "Friend Request",
        description: data.message,
        actionUrl: "/dashboard/friends",
      });
    });

    socket.on("match-invite-received", (data) => {
      addNotification({
        type: "match_invite",
        title: "Match Invite",
        description: data.message,
        actionUrl: "/game",
      });
    });

    return () => {
      socket.disconnect();
      globalSocket = null;
    };
  }, [userId, addMessage, addNotification, setTyping]);

  const sendMessage = useCallback(
    (content: string, type: "global" | "party" | "private" = "global", receiverId?: string) => {
      if (!socketRef.current?.connected) {
        // Fallback to API if socket not connected
        fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content, type, receiverId }),
        }).catch(() => {});
        return;
      }
      socketRef.current.emit("send-message", {
        content,
        type,
        receiverId,
        senderId: userId,
        senderUsername: username,
      });
    },
    [userId, username]
  );

  const sendTyping = useCallback((isTyping: boolean) => {
    if (!socketRef.current?.connected) return;
    socketRef.current.emit("typing", { isTyping });
  }, []);

  return { sendMessage, sendTyping, isConnected: socketRef.current?.connected ?? false };
}
