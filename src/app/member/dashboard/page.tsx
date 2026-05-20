"use client";

import React from "react";
import Link from "next/link";
import { QrCode, Activity, Dumbbell, ChevronRight, Flame, Droplets, Target, Calendar } from "lucide-react";
import { MOCK_MEMBERS, MOCK_WORKOUT_PLANS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function MemberDashboardPage() {
  const member = MOCK_MEMBERS[0]; // Assuming logged in as Rahul
  const todayWorkout = MOCK_WORKOUT_PLANS.find(p => p.day === "Monday"); // Mock today is Monday

  return (
    <div className="p-4 space-y-6 animate-fade-in pb-8">
      {/* Greeting & Quick Stats */}
      <div className="flex justify-between items-end">
        <div>
          <p className="text-neutral-400 text-sm">Good morning,</p>
          <h1 className="text-2xl font-bold tracking-tight">{member.name.split(" ")[0]}</h1>
        </div>
        <div className="flex gap-2">
          <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.1] flex items-center justify-center">
            <Flame size={20} className="text-[#FF4D00]" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF4D00] rounded-full text-[10px] font-bold flex items-center justify-center text-white border-2 border-[#0a0a0a]">3</span>
          </div>
        </div>
      </div>

      {/* Primary Action Card: Entry QR */}
      <div className="rounded-3xl bg-gradient-to-br from-[#FF4D00] to-[#FF6B2C] p-6 relative overflow-hidden shadow-[0_10px_30px_rgba(255,77,0,0.3)]">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-white/80 text-sm font-medium">Gym Access Code</p>
            <p className="text-white text-2xl font-bold font-mono tracking-wider">ID: {member.id}</p>
          </div>
          <button className="w-14 h-14 bg-white text-[#FF4D00] rounded-2xl flex items-center justify-center shadow-lg transform active:scale-95 transition-transform">
            <QrCode size={28} />
          </button>
        </div>
        <div className="relative z-10 mt-6 pt-4 border-t border-white/20 flex justify-between items-center text-white/90 text-sm">
          <span>Active Plan</span>
          <span className="font-semibold">{member.membershipPlan}</span>
        </div>
      </div>

      {/* Quick Metrics */}
      <div className="grid grid-cols-2 gap-3">
        <div className="glass-strong rounded-2xl p-4 flex flex-col items-center text-center">
          <Activity size={24} className="text-emerald-400 mb-2" />
          <span className="text-2xl font-bold font-mono">{member.attendancePercentage}%</span>
          <span className="text-xs text-neutral-400 mt-1">Attendance Rate</span>
        </div>
        <div className="glass-strong rounded-2xl p-4 flex flex-col items-center text-center">
          <Target size={24} className="text-blue-400 mb-2" />
          <span className="text-2xl font-bold font-mono">{member.weight}kg</span>
          <span className="text-xs text-neutral-400 mt-1">Current Weight</span>
        </div>
      </div>

      {/* Today's Workout */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Today's Plan</h2>
          <Link href="/member/workouts" className="text-[#FF4D00] text-sm font-medium hover:underline">
            View All
          </Link>
        </div>

        {todayWorkout ? (
          <Link href="/member/workouts" className="block glass-strong rounded-2xl p-5 border border-white/[0.08] hover:border-[#FF4D00]/50 transition-colors group">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#FF4D00]/10 flex items-center justify-center">
                  <Dumbbell size={24} className="text-[#FF4D00]" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{todayWorkout.name}</h3>
                  <p className="text-xs text-neutral-400">{todayWorkout.exercises.length} Exercises • 45 Min</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-neutral-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
            </div>
            
            {/* Preview first 3 exercises */}
            <div className="space-y-2">
              {todayWorkout.exercises.slice(0, 3).map((ex, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm py-1.5 border-t border-white/[0.04]">
                  <span className="text-neutral-300">{ex.name}</span>
                  <span className="text-neutral-500 font-mono text-xs">{ex.sets}x{ex.reps}</span>
                </div>
              ))}
              {todayWorkout.exercises.length > 3 && (
                <p className="text-xs text-center text-neutral-500 pt-2">+ {todayWorkout.exercises.length - 3} more</p>
              )}
            </div>
          </Link>
        ) : (
          <div className="glass-strong rounded-2xl p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-white/[0.05] flex items-center justify-center mx-auto mb-3">
              <Calendar size={24} className="text-neutral-500" />
            </div>
            <p className="text-white font-medium">Rest Day</p>
            <p className="text-xs text-neutral-400 mt-1">Take time to recover today</p>
          </div>
        )}
      </div>

      {/* Water Tracking Placeholder */}
      <div className="glass-strong rounded-2xl p-5 flex items-center justify-between border border-white/[0.08]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
            <Droplets size={24} className="text-blue-400" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Hydration</h3>
            <p className="text-xs text-neutral-400">1.2L / 3.0L</p>
          </div>
        </div>
        <button className="w-10 h-10 rounded-full bg-[#FF4D00] text-white flex items-center justify-center text-xl font-medium shadow-[0_0_15px_rgba(255,77,0,0.3)] hover:scale-105 transition-transform">
          +
        </button>
      </div>
    </div>
  );
}
