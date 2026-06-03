"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Swords, Trophy, Users, Award, Sparkles, BarChart3 } from "lucide-react";

const features = [
  { icon: Swords, title: "Multiplayer Combat", description: "Real-time arena battles with up to 16 players. Fast-paced action with smooth netcode.", color: "text-cyan-400" },
  { icon: Trophy, title: "Ranked Matches", description: "Climb the competitive ladder from Bronze to Champion. Earn exclusive rewards.", color: "text-yellow-400" },
  { icon: Users, title: "Friends & Parties", description: "Connect with friends, create parties, and dominate the arena together.", color: "text-purple-400" },
  { icon: Award, title: "Achievements", description: "Unlock over 50 achievements and showcase your accomplishments.", color: "text-pink-400" },
  { icon: Sparkles, title: "Cosmetics", description: "Customize your character with exclusive skins, emotes, and weapon skins.", color: "text-cyan-300" },
  { icon: BarChart3, title: "Leaderboards", description: "Compete globally with detailed stats and weekly leaderboard rankings.", color: "text-green-400" },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            <span className="cyber-gradient-text">Everything</span>{" "}
            <span className="text-white">You Need</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A complete competitive gaming platform built for modern players.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card glow className="p-6 group">
                <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${feature.color}`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
