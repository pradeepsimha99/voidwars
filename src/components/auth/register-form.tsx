"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/store/auth-store";
import { UserPlus, Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";

function PasswordStrength({ password }: { password: string }) {
  const getStrength = () => {
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  };

  const strength = getStrength();
  const percentage = (strength / 6) * 100;
  const label = strength <= 2 ? "Weak" : strength <= 4 ? "Medium" : "Strong";
  const color = strength <= 2 ? "bg-red-500" : strength <= 4 ? "bg-yellow-500" : "bg-green-500";

  return (
    <div className="space-y-1">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className={cn(
              "h-1 flex-1 rounded-full transition-colors",
              i <= strength ? color : "bg-white/10"
            )}
          />
        ))}
      </div>
      {password && (
        <p className={cn("text-xs", strength <= 2 ? "text-red-400" : strength <= 4 ? "text-yellow-400" : "text-green-400")}>
          {label}
        </p>
      )}
    </div>
  );
}

export function RegisterForm() {
  const [form, setForm] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { register, isLoading } = useAuthStore();
  const router = useRouter();

  const update = (field: string, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.username.trim()) errs.username = "Username is required";
    else if (form.username.length < 3) errs.username = "Username must be at least 3 characters";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email address";
    if (!form.password) errs.password = "Password is required";
    else if (form.password.length < 6) errs.password = "Password must be at least 6 characters";
    if (form.password !== form.confirmPassword) errs.confirmPassword = "Passwords do not match";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const success = await register(form.username, form.email, form.password);
    if (success) {
      toast.success("Account created! Welcome to VoidWars!");
      router.push("/dashboard");
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <Input
        label="Username"
        type="text"
        placeholder="Choose your username"
        value={form.username}
        onChange={(e) => update("username", e.target.value)}
        error={errors.username}
        icon={<User className="w-4 h-4" />}
      />

      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
        value={form.email}
        onChange={(e) => update("email", e.target.value)}
        error={errors.email}
        icon={<Mail className="w-4 h-4" />}
      />

      <div className="relative">
        <label className="block text-sm font-medium text-gray-400 mb-1.5">Password</label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Create a password"
            value={form.password}
            onChange={(e) => update("password", e.target.value)}
            className="cyber-input w-full px-4 py-2.5 pr-10 bg-white/5 border border-white/10 rounded-lg text-gray-100 placeholder-gray-500 transition-all duration-300 focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(0,240,255,0.15)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
        <PasswordStrength password={form.password} />
        {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password}</p>}
      </div>

      <Input
        label="Confirm Password"
        type="password"
        placeholder="Confirm your password"
        value={form.confirmPassword}
        onChange={(e) => update("confirmPassword", e.target.value)}
        error={errors.confirmPassword}
        icon={<Lock className="w-4 h-4" />}
      />

      <Button type="submit" loading={isLoading} className="w-full" icon={<UserPlus className="w-4 h-4" />}>
        Create Account
      </Button>

      <p className="text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link href="/login" className="text-cyan-400 hover:text-cyan-300 transition-colors font-medium">
          Sign in
        </Link>
      </p>
    </motion.form>
  );
}
