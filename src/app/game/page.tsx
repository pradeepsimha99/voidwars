"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial, OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Swords, Crosshair, Zap, Shield, ArrowLeft, Search, X, Target, Move } from "lucide-react";
import Link from "next/link";
import * as THREE from "three";
import toast from "react-hot-toast";

function Arena() {
  return (
    <group>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#0a0a1a" metalness={0.8} roughness={0.3} />
      </mesh>
      
      {/* Grid floor */}
      <gridHelper args={[20, 20, "#00f0ff", "#1a1a3e"]} position={[0, -1.99, 0]} />

      {/* Neon rings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.9, 0]}>
        <ringGeometry args={[4, 4.1, 64]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>

      {/* Center pillar */}
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.5, 3, 8]} />
          <MeshDistortMaterial color="#8b5cf6" distort={0.1} speed={1} metalness={0.9} roughness={0.1} />
        </mesh>
      </Float>

      {/* Floating orbs */}
      {[-3, 3].map((x) => (
        <Float key={x} speed={1.5} floatIntensity={1}>
          <Sphere args={[0.15, 16, 16]} position={[x, 0.5, 0]}>
            <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.5} />
          </Sphere>
        </Float>
      ))}

      {/* Walls */}
      {[[-8, 0, 0], [8, 0, 0], [0, 0, -8], [0, 0, 8]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} rotation={i < 2 ? [0, 0, 0] : [0, Math.PI / 2, 0]}>
          <planeGeometry args={[16, 6]} />
          <meshStandardMaterial color="#1a1a2e" wireframe transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
      ))}

      {/* Pillars */}
      {[[-5, 0, -5], [5, 0, -5], [-5, 0, 5], [5, 0, 5]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <boxGeometry args={[0.5, 4, 0.5]} />
          <meshStandardMaterial color="#2a2a4e" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}

      {/* Target dummies for practice mode */}
      {[[-4, -1.5, 4], [4, -1.5, -4], [-3, -1.5, -4], [5, -1.5, 3]].map((pos, i) => (
        <group key={`enemy-${i}`} position={pos as [number, number, number]}>
          <mesh>
            <capsuleGeometry args={[0.3, 0.8, 8, 16]} />
            <meshStandardMaterial color="#ff3355" emissive="#ff3355" emissiveIntensity={0.2} />
          </mesh>
          <Sphere args={[0.25, 8, 8]} position={[0, 1.2, 0]}>
            <meshStandardMaterial color="#ff6600" emissive="#ff6600" emissiveIntensity={0.1} />
          </Sphere>
        </group>
      ))}

      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 10, 5]} intensity={0.3} />
      <pointLight position={[0, 3, 0]} intensity={1} color="#8b5cf6" distance={15} />
      <pointLight position={[-5, 2, -5]} intensity={0.5} color="#00f0ff" />
      <pointLight position={[5, 2, 5]} intensity={0.5} color="#ff00aa" />
    </group>
  );
}

function SceneController() {
  const { camera, gl } = useThree();
  
  useFrame(() => {
    // Gentle auto-rotation when idle
    const time = Date.now() * 0.0001;
    camera.position.x = Math.sin(time) * 12;
    camera.position.z = Math.cos(time) * 12;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function GamePage() {
  const [health, setHealth] = useState(100);
  const [ammo, setAmmo] = useState(30);
  const [score, setScore] = useState(0);
  const [kills, setKills] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [matchTimer, setMatchTimer] = useState(0);
  const [isPracticeMode, setIsPracticeMode] = useState(false);
  const [showHelp, setShowHelp] = useState(true);

  useEffect(() => {
    if (!isSearching) return;
    const interval = setInterval(() => setMatchTimer((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [isSearching]);

  const startMatch = () => {
    setIsSearching(true);
    toast.loading("Searching for match...", { id: "match" });
    setTimeout(() => {
      setIsSearching(false);
      setMatchTimer(0);
      toast.success("Match found! Loading arena...", { id: "match" });
    }, 3000);
  };

  const startPractice = () => {
    setIsPracticeMode(true);
    setShowHelp(true);
    toast.success("Practice mode activated! Use mouse to look around, scroll to zoom.");
    setTimeout(() => setShowHelp(false), 5000);
  };

  const handleShoot = useCallback(() => {
    if (ammo <= 0) return;
    setAmmo((a) => a - 1);
    setScore((s) => s + 10);
    const hitChance = Math.random() > 0.5;
    if (hitChance) {
      setKills((k) => k + 1);
      toast.success("Target eliminated!", { duration: 800 });
    }
  }, [ammo]);

  // Keyboard controls
  useEffect(() => {
    if (!isPracticeMode) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "KeyF") {
        e.preventDefault();
        handleShoot();
      }
      if (e.code === "KeyR" && ammo < 30) {
        setAmmo(30);
        toast("Reloaded!", { duration: 500, icon: "🔄" });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPracticeMode, handleShoot, ammo]);

  return (
    <div className="fixed inset-0 bg-black">
      {/* 3D Scene */}
      <Canvas camera={{ position: [0, 5, 12], fov: 60 }}>
        <Arena />
        {!isPracticeMode && <SceneController />}
        {isPracticeMode && (
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={3}
            maxDistance={25}
            maxPolarAngle={Math.PI / 2.2}
            target={[0, 0, 0]}
          />
        )}
      </Canvas>

      {/* HUD Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top HUD */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
          <Link href="/dashboard" className="pointer-events-auto">
            <Button variant="ghost" size="sm" icon={<ArrowLeft className="w-4 h-4" />}>
              Exit Arena
            </Button>
          </Link>
          
          <div className="flex items-center gap-4">
            <Badge variant="cyan">
              {isPracticeMode ? "Practice Mode" : "Deathmatch"}
            </Badge>
            <Badge variant="default">Score: {score}</Badge>
            {isSearching && (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                <span className="text-yellow-400 text-sm font-medium">Searching... {matchTimer}s</span>
              </div>
            )}
          </div>
        </div>

        {/* Help overlay */}
        {showHelp && isPracticeMode && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-20 left-1/2 -translate-x-1/2 pointer-events-auto"
          >
            <div className="glass-strong rounded-xl px-6 py-3 text-center">
              <p className="text-sm text-cyan-400 font-medium">🖱️ Click & drag to look around · Scroll to zoom · <span className="text-yellow-400">Space/F</span> to shoot · <span className="text-green-400">R</span> to reload</p>
            </div>
          </motion.div>
        )}

        {/* Center Crosshair */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <Crosshair className="w-8 h-8 text-white/50" />
            {isPracticeMode && (
              <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-red-400 animate-pulse" />
            )}
          </div>
        </div>

        {/* Bottom HUD */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-end justify-between">
            {/* Health & Shield */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-red-400" />
                <div className="w-48 h-3 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${health}%`,
                      background: health > 50 ? `linear-gradient(90deg, #00ff88, #00cc66)` : `linear-gradient(90deg, #ff3355, #ff6600)`,
                    }}
                  />
                </div>
                <span className="text-xs text-gray-400 font-mono">{health}</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <div className="w-48 h-3 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-600" style={{ width: "75%" }} />
                </div>
                <span className="text-xs text-gray-400 font-mono">75</span>
              </div>
            </div>

            {/* Controls hint */}
            {isPracticeMode && (
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1"><Move className="w-3 h-3" /> Drag to look</span>
                <span className="flex items-center gap-1"><Target className="w-3 h-3" /> Space to shoot</span>
              </div>
            )}

            {/* Ammo & Kills */}
            <div className="text-right">
              <div className="flex items-center gap-2 justify-end">
                <span className="text-3xl font-bold text-white font-mono">{ammo}</span>
                <span className="text-xs text-gray-500">/ 30</span>
              </div>
              <div className="text-xs text-gray-500 mb-2">AMMO</div>
              <div className="flex items-center gap-2 justify-end">
                <Swords className="w-4 h-4 text-red-400" />
                <span className="text-lg font-bold text-white">{kills}</span>
                <span className="text-xs text-gray-500">KILLS</span>
              </div>
              {isPracticeMode && (
                <div className="text-xs text-yellow-400 mt-1">
                  Press R to reload
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="absolute bottom-1/2 right-8 -translate-y-1/2 pointer-events-auto">
          {!isSearching && !isPracticeMode && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col gap-3"
            >
              <Button onClick={startMatch} icon={<Search className="w-5 h-5" />}>
                Find Match
              </Button>
              <Button variant="secondary" icon={<Swords className="w-4 h-4" />} onClick={startPractice}>
                Practice Arena
              </Button>
            </motion.div>
          )}
          {isSearching && (
            <Button variant="danger" icon={<X className="w-4 h-4" />} onClick={() => { setIsSearching(false); setMatchTimer(0); toast.dismiss("match"); }}>
              Cancel Search
            </Button>
          )}
          {isPracticeMode && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col gap-3"
            >
              <Button onClick={handleShoot} icon={<Crosshair className="w-5 h-5" />}>
                Shoot (Space)
              </Button>
              <Button variant="secondary" icon={<Swords className="w-4 h-4" />} onClick={() => {
                setKills(0);
                setScore(0);
                setAmmo(30);
                toast.success("Practice reset!");
              }}>
                Reset
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setIsPracticeMode(false)} icon={<ArrowLeft className="w-4 h-4" />}>
                Exit Practice
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
