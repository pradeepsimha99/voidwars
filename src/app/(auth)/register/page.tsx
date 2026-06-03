import { RegisterForm } from "@/components/auth/register-form";
import { Gamepad2 } from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 cyber-grid">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 via-transparent to-cyan-500/5" />
      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
              <Gamepad2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold cyber-gradient-text">VoidWars</span>
          </Link>
          <h1 className="text-3xl font-bold text-white">Join the Battle</h1>
          <p className="text-gray-400 mt-1">Create your account and enter the arena</p>
        </div>

        <div className="glass-strong rounded-2xl p-6">
          <RegisterForm />
        </div>

        <p className="text-center mt-6">
          <Link href="/" className="text-sm text-gray-500 hover:text-cyan-400 transition-colors">
            ← Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}
