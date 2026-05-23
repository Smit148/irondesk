"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  CreditCard, 
  Dumbbell, 
  Bell, 
  Settings,
  LogOut,
  ChevronRight,
  Menu,
  X,
  Zap
} from "lucide-react";
import { NavItem } from "@/lib/types";

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/", icon: "LayoutDashboard", roles: ["owner"] },
  { label: "Dashboard", href: "/member/dashboard", icon: "LayoutDashboard", roles: ["member"] },
  { label: "Members", href: "/members", icon: "Users", roles: ["owner", "receptionist", "trainer"] },
  { label: "Attendance", href: "/attendance", icon: "UserCheck", roles: ["owner", "receptionist", "trainer"] },
  { label: "Payments", href: "/payments", icon: "CreditCard", roles: ["owner", "receptionist"] },
  { label: "Trainers", href: "/trainers", icon: "Dumbbell", roles: ["owner", "receptionist"] },
  { label: "Workouts", href: "/member/workouts", icon: "Dumbbell", roles: ["member"] },
  { label: "Notifications", href: "/notifications", icon: "Bell", badge: 3, roles: ["owner", "receptionist", "trainer", "member"] },
  { label: "Settings", href: "/settings", icon: "Settings", roles: ["owner"] },
];

export function Sidebar({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (val: boolean) => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, role, logout } = useAuth();
  
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "LayoutDashboard": return <LayoutDashboard size={20} />;
      case "Users": return <Users size={20} />;
      case "UserCheck": return <UserCheck size={20} />;
      case "CreditCard": return <CreditCard size={20} />;
      case "Dumbbell": return <Dumbbell size={20} />;
      case "Bell": return <Bell size={20} />;
      case "Settings": return <Settings size={20} />;
      default: return <LayoutDashboard size={20} />;
    }
  };

  const filteredNavItems = NAV_ITEMS.filter((item) => item.roles.includes(role));

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden animate-overlay-in"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Content */}
      <aside className={cn(
        "fixed top-0 left-0 bottom-0 z-50 w-[280px] glass-strong flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 border-r border-white/[0.08]",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Brand Area */}
        <div className="h-[72px] flex items-center px-6 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF4D00] to-[#FF6B2C] flex items-center justify-center shadow-[0_0_15px_rgba(255,77,0,0.4)]">
              <Zap size={18} className="text-white" fill="currentColor" />
            </div>
            <span className="font-bold text-xl tracking-tight">IronDesk<span className="text-[#FF4D00]">.</span></span>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="ml-auto lg:hidden text-neutral-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* User Profile Snippet */}
        <div className="p-6 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-white/[0.1] flex items-center justify-center overflow-hidden">
              <span className="text-sm font-semibold">{user?.name.substring(0, 2).toUpperCase()}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
              <p className="text-xs text-neutral-400 capitalize truncate">{role}</p>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-1 hide-scrollbar">
          {filteredNavItems.map((item) => {
            const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== "/");
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative",
                  isActive 
                    ? "bg-[#FF4D00]/10 text-white" 
                    : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-2 bottom-2 w-1 bg-[#FF4D00] rounded-r-full shadow-[0_0_10px_rgba(255,77,0,0.6)]" />
                )}
                <div className={cn(
                  "transition-colors",
                  isActive ? "text-[#FF4D00]" : "group-hover:text-white"
                )}>
                  {getIcon(item.icon)}
                </div>
                <span className={cn(
                  "font-medium text-sm",
                  isActive ? "font-semibold" : ""
                )}>{item.label}</span>
                
                {item.badge && (
                  <span className="ml-auto bg-[#FF4D00] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Logout Button */}
        <div className="p-4 border-t border-white/[0.08]">
          <button
            onClick={() => { logout(); router.push('/login'); }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200 w-full text-left"
          >
            <LogOut size={20} />
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
