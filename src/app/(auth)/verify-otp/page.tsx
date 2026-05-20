"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowLeft, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export default function VerifyOTPPage() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const router = useRouter();

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value[value.length - 1];
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (newOtp.every((d) => d !== "")) {
      setIsVerifying(true);
      setTimeout(() => {
        router.push("/");
      }, 1500);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pasted.length === 6) {
      const newOtp = pasted.split("");
      setOtp(newOtp);
      inputRefs.current[5]?.focus();
      setIsVerifying(true);
      setTimeout(() => router.push("/"), 1500);
    }
  };

  return (
    <div className="animate-fade-in">
      <Link href="/forgot-password" className="inline-flex items-center gap-2 text-neutral-400 hover:text-white text-sm mb-8 transition-colors">
        <ArrowLeft size={16} /> Back
      </Link>

      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-[#FF4D00]/10 border border-[#FF4D00]/20 flex items-center justify-center mx-auto mb-6">
          <ShieldCheck size={32} className="text-[#FF4D00]" />
        </div>
        <h2 className="text-3xl font-bold tracking-tight mb-2">Verify OTP</h2>
        <p className="text-neutral-400 text-sm">Enter the 6-digit code sent to +91 98765 ***10</p>
      </div>

      {/* OTP Inputs */}
      <div className="flex gap-3 justify-center mb-8" onPaste={handlePaste}>
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => { inputRefs.current[index] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className={cn(
              "w-12 h-14 rounded-xl text-center text-xl font-bold font-mono transition-all",
              "bg-white/[0.05] border focus:outline-none",
              digit
                ? "border-[#FF4D00]/50 text-white shadow-[0_0_10px_rgba(255,77,0,0.15)]"
                : "border-white/[0.08] text-white focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30"
            )}
            disabled={isVerifying}
          />
        ))}
      </div>

      {/* Verifying State */}
      {isVerifying && (
        <div className="text-center mb-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 text-[#FF4D00] text-sm font-medium">
            <div className="w-4 h-4 border-2 border-[#FF4D00] border-t-transparent rounded-full animate-spin" />
            Verifying...
          </div>
        </div>
      )}

      {/* Resend */}
      <div className="text-center">
        {resendTimer > 0 ? (
          <p className="text-sm text-neutral-500">
            Resend code in <span className="text-white font-mono font-semibold">{resendTimer}s</span>
          </p>
        ) : (
          <button
            onClick={() => setResendTimer(30)}
            className="text-sm text-[#FF4D00] hover:text-[#FF6B2C] font-medium transition-colors"
          >
            Resend OTP
          </button>
        )}
      </div>

      <p className="text-center text-xs text-neutral-600 mt-8">
        By verifying, you agree to our Terms of Service and Privacy Policy
      </p>
    </div>
  );
}
