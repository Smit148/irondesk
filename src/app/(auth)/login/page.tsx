"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Phone, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { cn } from "@/lib/utils";
import { UserRole } from "@/lib/types";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState<"phone" | "email">("phone");
  const [selectedRole, setSelectedRole] = useState<UserRole>("owner");
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(selectedRole);
    router.push("/");
  };

  return (
    <div className="animate-fade-in">
      {/* Mobile Logo */}
      <div className="lg:hidden flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF4D00] to-[#FF6B2C] flex items-center justify-center shadow-[0_0_20px_rgba(255,77,0,0.4)]">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
        </div>
        <span className="text-2xl font-bold tracking-tight">IronDesk<span className="text-[#FF4D00]">.</span></span>
      </div>

      <div className="space-y-2 mb-8">
        <h2 className="text-3xl font-bold tracking-tight">Welcome back</h2>
        <p className="text-neutral-400">Sign in to manage your gym</p>
      </div>

      {/* Role Selector */}
      <div className="mb-6">
        <label className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-3 block">Select Role</label>
        <div className="grid grid-cols-2 gap-2">
          {(["owner", "receptionist", "trainer", "member"] as UserRole[]).map((role) => (
            <button
              key={role}
              onClick={() => setSelectedRole(role)}
              className={cn(
                "py-2.5 px-3 rounded-xl text-sm font-medium capitalize transition-all min-h-[44px] border",
                selectedRole === role
                  ? "bg-[#FF4D00]/10 text-[#FF4D00] border-[#FF4D00]/30 shadow-[0_0_10px_rgba(255,77,0,0.1)]"
                  : "bg-white/[0.03] text-neutral-400 border-white/[0.06] hover:bg-white/[0.06] hover:text-white"
              )}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      {/* Login Method Toggle */}
      <div className="flex bg-white/[0.03] rounded-xl p-1 mb-6 border border-white/[0.06]">
        <button
          onClick={() => setLoginMethod("phone")}
          className={cn(
            "flex-1 py-2 rounded-lg text-sm font-medium transition-all",
            loginMethod === "phone" ? "bg-white/[0.08] text-white" : "text-neutral-500 hover:text-neutral-300"
          )}
        >
          Phone
        </button>
        <button
          onClick={() => setLoginMethod("email")}
          className={cn(
            "flex-1 py-2 rounded-lg text-sm font-medium transition-all",
            loginMethod === "email" ? "bg-white/[0.08] text-white" : "text-neutral-500 hover:text-neutral-300"
          )}
        >
          Email
        </button>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        {/* Phone/Email Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">
            {loginMethod === "phone" ? "Phone Number" : "Email Address"}
          </label>
          <div className="relative">
            {loginMethod === "phone" && (
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 text-sm">+91</span>
            )}
            <input
              type={loginMethod === "phone" ? "tel" : "email"}
              placeholder={loginMethod === "phone" ? "98765 43210" : "you@example.com"}
              className={cn(
                "w-full bg-white/[0.05] border border-white/[0.08] rounded-xl py-3.5 px-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30 transition-all min-h-[48px]",
                loginMethod === "phone" && "pl-12"
              )}
            />
          </div>
        </div>

        {/* Password Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-neutral-300">Password</label>
            <Link href="/forgot-password" className="text-xs text-[#FF4D00] hover:text-[#FF6B2C] transition-colors">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl py-3.5 px-4 pr-12 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30 transition-all min-h-[48px]"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Remember Me */}
        <div className="flex items-center gap-2">
          <input type="checkbox" id="remember" defaultChecked className="w-4 h-4 rounded border-white/[0.2] bg-white/[0.05] text-[#FF4D00] focus:ring-[#FF4D00]/30" />
          <label htmlFor="remember" className="text-sm text-neutral-400">Remember me</label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FF4D00] to-[#FF6B2C] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(255,77,0,0.4)] transition-all min-h-[48px] group"
        >
          Sign In
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>

        {/* OTP Alternative */}
        <button
          type="button"
          className="w-full py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-neutral-300 font-medium text-sm hover:bg-white/[0.08] transition-all min-h-[48px]"
        >
          Sign in with OTP
        </button>
      </form>

      <p className="text-center text-sm text-neutral-500 mt-8">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-[#FF4D00] hover:text-[#FF6B2C] font-medium transition-colors">
          Get Started
        </Link>
      </p>
    </div>
  );
}
