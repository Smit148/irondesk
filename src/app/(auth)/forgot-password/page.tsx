"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Phone, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ForgotPasswordPage() {
  const [method, setMethod] = useState<"phone" | "email">("phone");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="animate-fade-in text-center">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
        </div>
        <h2 className="text-2xl font-bold tracking-tight mb-2">Check your {method}</h2>
        <p className="text-neutral-400 text-sm mb-8">
          {method === "phone"
            ? "We've sent a 6-digit OTP to your phone number"
            : "We've sent a reset link to your email"}
        </p>
        <Link
          href="/verify-otp"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF4D00] to-[#FF6B2C] text-white font-semibold text-sm hover:shadow-[0_0_25px_rgba(255,77,0,0.4)] transition-all min-h-[48px]"
        >
          Enter OTP <ArrowRight size={16} />
        </Link>
        <p className="text-sm text-neutral-500 mt-6">
          <Link href="/login" className="text-[#FF4D00] hover:text-[#FF6B2C] font-medium">Back to Login</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <Link href="/login" className="inline-flex items-center gap-2 text-neutral-400 hover:text-white text-sm mb-8 transition-colors">
        <ArrowLeft size={16} /> Back to Login
      </Link>

      <div className="space-y-2 mb-8">
        <h2 className="text-3xl font-bold tracking-tight">Reset Password</h2>
        <p className="text-neutral-400">Enter your phone number or email to receive a reset code</p>
      </div>

      <div className="flex bg-white/[0.03] rounded-xl p-1 mb-6 border border-white/[0.06]">
        <button onClick={() => setMethod("phone")} className={cn("flex-1 py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all", method === "phone" ? "bg-white/[0.08] text-white" : "text-neutral-500 hover:text-neutral-300")}>
          <Phone size={14} /> Phone
        </button>
        <button onClick={() => setMethod("email")} className={cn("flex-1 py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all", method === "email" ? "bg-white/[0.08] text-white" : "text-neutral-500 hover:text-neutral-300")}>
          <Mail size={14} /> Email
        </button>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">
            {method === "phone" ? "Phone Number" : "Email Address"}
          </label>
          <div className="relative">
            {method === "phone" && <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 text-sm">+91</span>}
            <input
              type={method === "phone" ? "tel" : "email"}
              placeholder={method === "phone" ? "98765 43210" : "you@example.com"}
              className={cn(
                "w-full bg-white/[0.05] border border-white/[0.08] rounded-xl py-3.5 px-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30 transition-all min-h-[48px]",
                method === "phone" && "pl-12"
              )}
            />
          </div>
        </div>

        <button type="submit" className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FF4D00] to-[#FF6B2C] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(255,77,0,0.4)] transition-all min-h-[48px] group">
          Send Reset Code
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </form>
    </div>
  );
}
