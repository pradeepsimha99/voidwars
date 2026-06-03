"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/store/auth-store";
import { Monitor, Volume2, Keyboard, Eye, Save } from "lucide-react";
import toast from "react-hot-toast";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const tabs = [
  { id: "graphics", label: "Graphics", icon: Monitor },
  { id: "audio", label: "Audio", icon: Volume2 },
  { id: "controls", label: "Controls", icon: Keyboard },
  { id: "accessibility", label: "Accessibility", icon: Eye },
];

const qualityOptions = ["Low", "Medium", "High", "Ultra"];
const colorblindOptions = ["None", "Protanopia", "Deuteranopia", "Tritanopia"];
const resolutionOptions = ["1280x720", "1920x1080", "2560x1440", "3840x2160"];

export default function SettingsPage() {
  const { settings, updateSettings } = useAuthStore();
  const [activeTab, setActiveTab] = useState("graphics");
  const [localSettings, setLocalSettings] = useState({ ...settings });

  const update = (section: string, key: string, value: any) => {
    setLocalSettings((prev) => ({
      ...prev,
      [section]: { ...(prev as any)[section], [key]: value },
    }));
  };

  const save = () => {
    updateSettings(localSettings);
    toast.success("Settings saved!");
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">Settings</h1>
          <p className="text-gray-400 text-sm">Customize your experience</p>
        </div>
        <Button size="sm" icon={<Save className="w-4 h-4" />} onClick={save}>Save Changes</Button>
      </motion.div>

      {/* Tabs */}
      <motion.div variants={item}>
        <Card>
          <CardContent className="py-3">
            <div className="flex flex-wrap gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/20"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        <Card>
          <CardContent className="p-6">
            {activeTab === "graphics" && (
              <div className="space-y-5">
                <h3 className="text-lg font-bold text-white">Graphics Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Quality Preset</label>
                    <div className="flex rounded-lg bg-white/5 p-1">
                      {qualityOptions.map((q) => (
                        <button
                          key={q}
                          onClick={() => update("graphics", "quality", q)}
                          className={`flex-1 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                            localSettings.graphics.quality === q
                              ? "bg-cyan-500/20 text-cyan-400"
                              : "text-gray-500 hover:text-white"
                          }`}
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Resolution</label>
                    <div className="flex rounded-lg bg-white/5 p-1">
                      {resolutionOptions.map((r) => (
                        <button
                          key={r}
                          onClick={() => update("graphics", "resolution", r)}
                          className={`flex-1 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                            localSettings.graphics.resolution === r
                              ? "bg-cyan-500/20 text-cyan-400"
                              : "text-gray-500 hover:text-white"
                          }`}
                        >
                          {r.split("x")[1]}p
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                    <span className="text-sm text-gray-300">Shadows</span>
                    <button
                      onClick={() => update("graphics", "shadows", !localSettings.graphics.shadows)}
                      className={`w-10 h-5 rounded-full transition-colors ${localSettings.graphics.shadows ? "bg-cyan-500" : "bg-gray-600"}`}
                    >
                      <div className={`w-4 h-4 rounded-full bg-white transition-all mt-0.5 ${localSettings.graphics.shadows ? "ml-5" : "ml-0.5"}`} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                    <span className="text-sm text-gray-300">VSync</span>
                    <button
                      onClick={() => update("graphics", "vsync", !localSettings.graphics.vsync)}
                      className={`w-10 h-5 rounded-full transition-colors ${localSettings.graphics.vsync ? "bg-cyan-500" : "bg-gray-600"}`}
                    >
                      <div className={`w-4 h-4 rounded-full bg-white transition-all mt-0.5 ${localSettings.graphics.vsync ? "ml-5" : "ml-0.5"}`} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "audio" && (
              <div className="space-y-5">
                <h3 className="text-lg font-bold text-white">Audio Settings</h3>
                {["masterVolume", "musicVolume", "effectsVolume", "voiceVolume"].map((key) => (
                  <div key={key} className="space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300 capitalize">{key.replace("Volume", "")} Volume</span>
                      <span className="text-gray-400">{(localSettings.audio as any)[key]}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={(localSettings.audio as any)[key]}
                      onChange={(e) => update("audio", key, parseInt(e.target.value))}
                      className="w-full accent-cyan-500"
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === "controls" && (
              <div className="space-y-5">
                <h3 className="text-lg font-bold text-white">Controls</h3>
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-gray-300">Mouse Sensitivity</span>
                    <span className="text-gray-400">{localSettings.controls.mouseSensitivity}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={localSettings.controls.mouseSensitivity}
                    onChange={(e) => update("controls", "mouseSensitivity", parseInt(e.target.value))}
                    className="w-full accent-cyan-500"
                  />
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                  <span className="text-sm text-gray-300">Invert Y-Axis</span>
                  <button
                    onClick={() => update("controls", "invertY", !localSettings.controls.invertY)}
                    className={`w-10 h-5 rounded-full transition-colors ${localSettings.controls.invertY ? "bg-cyan-500" : "bg-gray-600"}`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-all mt-0.5 ${localSettings.controls.invertY ? "ml-5" : "ml-0.5"}`} />
                  </button>
                </div>
              </div>
            )}

            {activeTab === "accessibility" && (
              <div className="space-y-5">
                <h3 className="text-lg font-bold text-white">Accessibility</h3>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Colorblind Mode</label>
                  <div className="flex flex-wrap rounded-lg bg-white/5 p-1">
                    {colorblindOptions.map((mode) => (
                      <button
                        key={mode}
                        onClick={() => update("accessibility", "colorblindMode", mode)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                          localSettings.accessibility.colorblindMode === mode
                            ? "bg-cyan-500/20 text-cyan-400"
                            : "text-gray-500 hover:text-white"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                  <span className="text-sm text-gray-300">Subtitles</span>
                  <button
                    onClick={() => update("accessibility", "subtitles", !localSettings.accessibility.subtitles)}
                    className={`w-10 h-5 rounded-full transition-colors ${localSettings.accessibility.subtitles ? "bg-cyan-500" : "bg-gray-600"}`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-all mt-0.5 ${localSettings.accessibility.subtitles ? "ml-5" : "ml-0.5"}`} />
                  </button>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-gray-300">UI Scale</span>
                    <span className="text-gray-400">{localSettings.accessibility.uiScale}%</span>
                  </div>
                  <input
                    type="range"
                    min={75}
                    max={150}
                    value={localSettings.accessibility.uiScale}
                    onChange={(e) => update("accessibility", "uiScale", parseInt(e.target.value))}
                    className="w-full accent-cyan-500"
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
