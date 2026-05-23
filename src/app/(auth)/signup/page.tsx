"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowLeft, Building2, User, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/contexts/toast-context";
import { useAuth } from "@/contexts/auth-context";

const STEPS = ["Gym Details", "Owner Details", "Choose Plan"];

export default function SignupPage() {
  const [step, setStep] = useState(0);
  const router = useRouter();
  const { addToast } = useToast();
  const { login } = useAuth();

  return (
    <div className="animate-fade-in">
      <div className="lg:hidden flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF4D00] to-[#FF6B2C] flex items-center justify-center shadow-[0_0_20px_rgba(255,77,0,0.4)]">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
        </div>
        <span className="text-2xl font-bold tracking-tight">IronDesk<span className="text-[#FF4D00]">.</span></span>
      </div>

      <div className="space-y-2 mb-8">
        <h2 className="text-3xl font-bold tracking-tight">Get Started</h2>
        <p className="text-neutral-400">Set up your gym in under 2 minutes</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-2 mb-8">
        {STEPS.map((s, idx) => (
          <React.Fragment key={s}>
            <div className="flex items-center gap-2">
              <div className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all",
                idx < step ? "bg-emerald-500 text-white" :
                idx === step ? "bg-[#FF4D00] text-white shadow-[0_0_10px_rgba(255,77,0,0.4)]" :
                "bg-white/[0.05] text-neutral-500 border border-white/[0.1]"
              )}>
                {idx < step ? <Check size={14} /> : idx + 1}
              </div>
              <span className={cn("text-xs font-medium hidden sm:inline", idx === step ? "text-white" : "text-neutral-500")}>{s}</span>
            </div>
            {idx < STEPS.length - 1 && <div className={cn("flex-1 h-px", idx < step ? "bg-emerald-500" : "bg-white/[0.08]")} />}
          </React.Fragment>
        ))}
      </div>

      {/* Step 1: Gym Details */}
      {step === 0 && (
        <div className="space-y-4 animate-fade-in">
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300">Gym Name</label>
            <input type="text" placeholder="e.g., Iron Paradise Gym" className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl py-3.5 px-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30 transition-all min-h-[48px]" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300">City</label>
            <input type="text" placeholder="e.g., Mumbai" className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl py-3.5 px-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30 transition-all min-h-[48px]" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300">Full Address</label>
            <textarea placeholder="Enter gym address" rows={3} className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl py-3.5 px-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30 transition-all resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-300">Opening Time</label>
              <input type="time" defaultValue="05:30" className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl py-3.5 px-4 text-sm text-white focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30 transition-all min-h-[48px]" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-300">Closing Time</label>
              <input type="time" defaultValue="23:00" className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl py-3.5 px-4 text-sm text-white focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30 transition-all min-h-[48px]" />
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Owner Details */}
      {step === 1 && (
        <div className="space-y-4 animate-fade-in">
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300">Full Name</label>
            <input type="text" placeholder="Your full name" className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl py-3.5 px-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30 transition-all min-h-[48px]" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300">Phone Number</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 text-sm">+91</span>
              <input type="tel" placeholder="98765 43210" className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl py-3.5 pl-12 pr-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30 transition-all min-h-[48px]" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300">Email</label>
            <input type="email" placeholder="you@example.com" className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl py-3.5 px-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30 transition-all min-h-[48px]" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300">Password</label>
            <input type="password" placeholder="Min 8 characters" className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl py-3.5 px-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30 transition-all min-h-[48px]" />
          </div>
        </div>
      )}

      {/* Step 3: Choose Plan */}
      {step === 2 && (
        <div className="space-y-4 animate-fade-in">
          {[
            { name: "Starter", price: "Free", desc: "Up to 50 members", features: ["Basic member management", "Attendance tracking", "Payment tracking"], popular: false },
            { name: "Pro", price: "₹999/mo", desc: "Up to 200 members", features: ["Everything in Starter", "WhatsApp notifications", "Trainer management", "Analytics dashboard"], popular: true },
            { name: "Enterprise", price: "₹2,499/mo", desc: "Unlimited members", features: ["Everything in Pro", "Multi-branch", "API access", "Priority support", "Custom branding"], popular: false },
          ].map((plan) => (
            <button
              key={plan.name}
              className={cn(
                "w-full text-left p-5 rounded-2xl border-2 transition-all",
                plan.popular
                  ? "border-[#FF4D00] bg-[#FF4D00]/5 shadow-[0_0_20px_rgba(255,77,0,0.1)]"
                  : "border-white/[0.08] bg-white/[0.02] hover:border-white/[0.15]"
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-white">{plan.name}</h3>
                  {plan.popular && <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#FF4D00] text-white">RECOMMENDED</span>}
                </div>
                <span className="text-lg font-bold font-mono text-white">{plan.price}</span>
              </div>
              <p className="text-xs text-neutral-500 mb-3">{plan.desc}</p>
              <div className="flex flex-wrap gap-2">
                {plan.features.map((f) => (
                  <span key={f} className="text-[11px] bg-white/[0.04] text-neutral-400 px-2.5 py-1 rounded-md">{f}</span>
                ))}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-3 mt-8">
        {step > 0 && (
          <button
            onClick={() => setStep(step - 1)}
            className="px-6 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-neutral-300 font-medium text-sm hover:bg-white/[0.08] transition-all min-h-[48px] flex items-center gap-2"
          >
            <ArrowLeft size={16} /> Back
          </button>
        )}
        <button
          onClick={() => { if (step < 2) { setStep(step + 1); } else { login('owner'); addToast({ type: 'success', title: 'Welcome to IronDesk!', message: 'Your gym account has been created successfully.' }); router.push('/'); } }}
          className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#FF4D00] to-[#FF6B2C] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(255,77,0,0.4)] transition-all min-h-[48px] group"
        >
          {step < 2 ? "Continue" : "Create Account"}
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <p className="text-center text-sm text-neutral-500 mt-6">
        Already have an account?{" "}
        <Link href="/login" className="text-[#FF4D00] hover:text-[#FF6B2C] font-medium transition-colors">Sign In</Link>
      </p>
    </div>
  );
}
