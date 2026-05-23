"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { Search, Bell, Menu, Plus, QrCode } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/contexts/toast-context";
import { cn } from "@/lib/utils";

export function TopNavbar({ onMenuClick }: { onMenuClick: () => void }) {
  const { user, role, hasPermission } = useAuth();
  const router = useRouter();
  const { addToast } = useToast();
  const pathname = usePathname();
  const isReceptionMode = pathname === "/attendance";

  const handleReceptionToggle = () => {
    if (isReceptionMode) {
      router.push("/");
    } else {
      router.push("/attendance");
    }
  };

  return (
    <header className="sticky top-0 z-30 h-[72px] glass-strong border-b border-white/[0.08] px-4 lg:px-8 flex items-center justify-between gap-4">
      {/* Left side */}
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={onMenuClick}
          className="p-2 -ml-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.04] lg:hidden"
        >
          <Menu size={24} />
        </button>
        
        {/* Search Bar - hidden on mobile, shown on tablet+ */}
        <div className="hidden md:flex relative max-w-md w-full group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4 group-focus-within:text-[#FF4D00] transition-colors" />
          <input 
            type="text" 
            placeholder="Search members, phone, or ID (Cmd+K)" 
            className="w-full bg-[#111111] border border-[#222] rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/50 transition-all"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <kbd className="hidden lg:inline-flex h-5 items-center gap-1 rounded border border-[#333] bg-[#1a1a1a] px-1.5 font-mono text-[10px] font-medium text-neutral-500">
              <span className="text-xs">⌘</span>K
            </kbd>
          </div>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2 lg:gap-4 shrink-0">
        
        {/* Reception Mode Toggle */}
        {hasPermission(["owner", "receptionist"]) && (
          <div className="hidden md:flex items-center gap-2 mr-2">
            <span className="text-xs font-medium text-neutral-400">Reception Mode</span>
            <button 
              onClick={handleReceptionToggle}
              className={cn(
                "w-10 h-5 rounded-full relative transition-colors duration-300",
                isReceptionMode ? "bg-emerald-500/20 border border-emerald-500/50" : "bg-[#222] border border-[#333]"
              )}
            >
              <div className={cn(
                "absolute top-[1px] bottom-[1px] w-[16px] rounded-full transition-transform duration-300",
                isReceptionMode ? "bg-emerald-500 translate-x-[20px]" : "bg-neutral-500 translate-x-[1px]"
              )} />
            </button>
          </div>
        )}

        {/* Quick Action Buttons */}
        {hasPermission(["owner", "receptionist"]) && (
          <div className="hidden sm:flex items-center gap-2 mr-2">
            <button
              onClick={() => addToast({ type: 'info', title: 'QR Scanner', message: 'Point camera at member QR code to check in.' })}
              className="h-9 px-3 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] text-sm font-medium flex items-center gap-2 transition-colors"
            >
              <QrCode size={16} className="text-neutral-400" />
              <span>Scan</span>
            </button>
            <button
              onClick={() => { router.push('/members'); addToast({ type: 'info', title: 'Add Member', message: 'Redirecting to member management...' }); }}
              className="h-9 px-3 rounded-lg bg-gradient-to-r from-[#FF4D00] to-[#FF6B2C] text-white text-sm font-medium flex items-center gap-2 hover:shadow-[0_0_15px_rgba(255,77,0,0.3)] transition-all"
            >
              <Plus size={16} />
              <span className="hidden lg:inline">Add Member</span>
            </button>
          </div>
        )}

        {/* Search Mobile */}
        <button className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.04] md:hidden">
          <Search size={20} />
        </button>

        {/* Notifications */}
        <button
          onClick={() => router.push('/notifications')}
          className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.04] relative"
        >
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF2D2D] border border-[#0a0a0a]" />
        </button>

        {/* Avatar Mobile */}
        <button className="ml-1 w-8 h-8 rounded-full bg-[#1a1a1a] border border-white/[0.1] flex items-center justify-center lg:hidden">
          <span className="text-xs font-semibold">{user?.name.substring(0, 2).toUpperCase()}</span>
        </button>

      </div>
    </header>
  );
}
