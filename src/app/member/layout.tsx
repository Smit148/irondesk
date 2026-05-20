"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Dumbbell, Calendar, User, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const BOTTOM_NAV = [
  { href: "/member/dashboard", icon: <Home size={24} />, label: "Home" },
  { href: "/member/workouts", icon: <Dumbbell size={24} />, label: "Workouts" },
  { href: "/member/attendance", icon: <Calendar size={24} />, label: "Visits" },
  { href: "/member/profile", icon: <User size={24} />, label: "Profile" },
];

export default function MemberLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-[100dvh] bg-[#0a0a0a] text-white flex flex-col pb-[80px] lg:pb-0">
      {/* Mobile Top Header */}
      <header className="sticky top-0 z-30 h-[60px] glass-strong border-b border-white/[0.08] px-4 flex items-center justify-between lg:hidden">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF4D00] to-[#FF6B2C] flex items-center justify-center">
            <Zap size={16} className="text-white" fill="currentColor" />
          </div>
          <span className="font-bold tracking-tight">IronDesk<span className="text-[#FF4D00]">.</span></span>
        </div>
        <div className="w-8 h-8 rounded-full bg-[#1a1a1a] border border-white/[0.1] flex items-center justify-center">
          <span className="text-xs font-semibold">RS</span>
        </div>
      </header>

      {/* Main Content Area - constrained for mobile feel on desktop */}
      <main className="flex-1 overflow-x-hidden relative">
        <div className="max-w-md mx-auto w-full h-full lg:border-x lg:border-white/[0.08] lg:min-h-screen bg-[#0a0a0a]">
          {children}
        </div>
      </main>

      {/* Bottom Navigation for Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 h-[80px] glass-strong border-t border-white/[0.08] z-40 lg:hidden">
        <div className="max-w-md mx-auto h-full flex items-center justify-around px-2">
          {BOTTOM_NAV.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center justify-center w-16 h-14 relative group"
              >
                <div className={cn(
                  "transition-all duration-300",
                  isActive ? "text-[#FF4D00] -translate-y-1" : "text-neutral-500 group-hover:text-neutral-300"
                )}>
                  {item.icon}
                </div>
                <span className={cn(
                  "text-[10px] font-medium absolute bottom-0 opacity-0 transition-all duration-300",
                  isActive ? "opacity-100 text-[#FF4D00]" : "text-neutral-500 group-hover:opacity-100"
                )}>
                  {item.label}
                </span>
                {isActive && (
                  <div className="absolute top-0 w-8 h-1 bg-gradient-to-r from-[#FF4D00] to-[#FF6B2C] rounded-full blur-[2px]" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Desktop sidebar placeholder so it doesn't look totally empty on huge screens */}
      <div className="hidden lg:flex fixed left-0 top-0 bottom-0 w-[calc(50vw-224px)] bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 border-r border-white/[0.08]" />
      <div className="hidden lg:flex fixed right-0 top-0 bottom-0 w-[calc(50vw-224px)] bg-[#0a0a0a] border-l border-white/[0.08] items-center justify-center p-12">
        <div className="max-w-sm text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#FF4D00]/10 border border-[#FF4D00]/20 flex items-center justify-center mx-auto mb-6">
            <Zap size={32} className="text-[#FF4D00]" fill="currentColor" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight mb-2">Member App Preview</h2>
          <p className="text-neutral-500 text-sm">You are viewing the mobile-first member experience. On desktop, it is constrained to a mobile viewport for optimal layout.</p>
        </div>
      </div>
    </div>
  );
}
