import { create } from "zustand";
import type { Message } from "@/types";

type ChatState = {
  messages: Message[];
  activeChat: "global" | "party" | string;
  isTyping: Record<string, boolean>;
  isLoading: boolean;
  fetchMessages: (type?: string) => Promise<void>;
  sendMessage: (content: string, type: Message["type"], receiverId?: string) => void;
  addMessage: (message: Message) => void;
  setActiveChat: (chat: "global" | "party" | string) => void;
  setTyping: (userId: string, typing: boolean) => void;
};

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  activeChat: "global",
  isTyping: {},
  isLoading: false,

  fetchMessages: async (type) => {
    set({ isLoading: true });
    try {
      const params = type ? `?type=${type}` : "";
      const res = await fetch(`/api/chat${params}`);
      if (res.ok) {
        const data = await res.json();
        set({ messages: data, isLoading: false });
      }
    } catch (err) {
      console.error("Fetch messages error:", err);
      set({ isLoading: false });
    }
  },

  sendMessage: (content, type, receiverId) => {
    // Local optimistic update + API call
    fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content, type, receiverId }),
    }).catch((err) => console.error("Send message error:", err));
  },

  setActiveChat: (chat) => set({ activeChat: chat }),

  addMessage: (message) =>
    set((state) => ({
      messages: [...state.messages, message],
    })),

  setTyping: (userId, typing) =>
    set((state) => ({
      isTyping: { ...state.isTyping, [userId]: typing },
    })),
}));
