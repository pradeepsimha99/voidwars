"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useChatStore } from "@/store/chat-store";
import { useGameStore } from "@/store/game-store";
import { MessageCircle, Users, Send, Globe, User } from "lucide-react";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const chatTabs = [
  { id: "global", label: "Global", icon: Globe },
  { id: "party", label: "Party", icon: Users },
];

export default function ChatPage() {
  const { messages, activeChat, setActiveChat, sendMessage, fetchMessages } = useChatStore();
  const { friends } = useGameStore();
  const [newMessage, setNewMessage] = useState("");
  const [activePrivate, setActivePrivate] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Fetch messages from API on mount and when chat changes
  useEffect(() => {
    fetchMessages(activeChat === "global" ? "global" : activeChat === "party" ? "party" : "private");
  }, [activeChat, fetchMessages]);

  const filteredMessages = activeChat === "global"
    ? messages.filter((m) => m.type === "global")
    : activeChat === "party"
    ? messages.filter((m) => m.type === "party")
    : messages.filter((m) => m.type === "private" && (m.senderId === activePrivate || m.receiverId === activePrivate));

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [filteredMessages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    sendMessage(newMessage, activeChat === "party" ? "party" : activePrivate ? "private" : "global", activePrivate || undefined);
    setNewMessage("");
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <h1 className="text-2xl md:text-3xl font-bold text-white">Chat</h1>
        <p className="text-gray-400 text-sm">Connect with the community</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <motion.div variants={item} className="lg:col-span-1">
          <Card>
            <CardHeader>
              <h3 className="font-bold text-white flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-cyan-400" /> Channels
              </h3>
            </CardHeader>
            <CardContent className="space-y-1">
              {chatTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => { setActiveChat(tab.id as any); setActivePrivate(null); }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                    activeChat === tab.id && !activePrivate
                      ? "bg-cyan-500/10 text-cyan-400"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
              <div className="pt-3 border-t border-white/5 mt-3">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-2 px-3">Direct Messages</p>
                {friends.slice(0, 5).map((f) => (
                  <button
                    key={f.id}
                    onClick={() => { setActivePrivate(f.id); setActiveChat(f.id); }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                      activePrivate === f.id
                        ? "bg-cyan-500/10 text-cyan-400"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <User className="w-4 h-4" />
                    <span className="truncate">{f.username}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Chat Area */}
        <motion.div variants={item} className="lg:col-span-3">
          <Card className="h-[600px] flex flex-col">
            <CardHeader className="border-b border-white/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {activePrivate ? (
                    <User className="w-5 h-5 text-cyan-400" />
                  ) : activeChat === "global" ? (
                    <Globe className="w-5 h-5 text-cyan-400" />
                  ) : (
                    <Users className="w-5 h-5 text-purple-400" />
                  )}
                  <h3 className="font-bold text-white capitalize">
                    {activePrivate ? friends.find((f) => f.id === activePrivate)?.username || "Private" : `${activeChat} Chat`}
                  </h3>
                </div>
                <Badge variant="cyan" size="sm">{filteredMessages.length} messages</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto space-y-2 py-4">
              {filteredMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${msg.senderId === "user-1" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${
                    msg.senderId === "user-1" ? "bg-cyan-500/20 text-cyan-400" : "bg-purple-500/20 text-purple-400"
                  }`}>
                    {msg.senderUsername[0]}
                  </div>
                  <div className={`max-w-[75%] ${msg.senderId === "user-1" ? "text-right" : ""}`}>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-medium text-gray-300">{msg.senderUsername}</span>
                      <span className="text-[10px] text-gray-600">
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                    <div className={`px-3 py-2 rounded-lg text-sm ${
                      msg.senderId === "user-1"
                        ? "bg-cyan-500/20 text-cyan-100 rounded-tr-none"
                        : "bg-white/10 text-gray-200 rounded-tl-none"
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </CardContent>
            <div className="p-4 border-t border-white/5">
              <form onSubmit={handleSend} className="flex gap-2">
                <input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder={`Type a message in ${activePrivate ? "private" : activeChat} chat...`}
                  className="cyber-input flex-1"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
