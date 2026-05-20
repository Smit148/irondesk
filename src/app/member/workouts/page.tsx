"use client";

import React, { useState } from "react";
import { Dumbbell, Clock, Flame, Play, CheckCircle2 } from "lucide-react";
import { MOCK_WORKOUT_PLANS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function MemberWorkoutsPage() {
  const [activeDay, setActiveDay] = useState("Monday");
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  
  const selectedPlan = MOCK_WORKOUT_PLANS.find(p => p.day === activeDay);

  return (
    <div className="p-4 space-y-6 animate-fade-in pb-8 h-full flex flex-col">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Your Workouts</h1>
        <p className="text-neutral-400 text-sm mt-1">Assigned by Vikram Singh</p>
      </div>

      {/* Day Selector - Horizontal Scroll */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar -mx-4 px-4 pb-2">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={cn(
              "px-5 py-2.5 rounded-2xl text-sm font-medium whitespace-nowrap transition-all border",
              activeDay === day
                ? "bg-[#FF4D00] text-white border-[#FF4D00] shadow-[0_4px_15px_rgba(255,77,0,0.3)]"
                : "bg-white/[0.03] text-neutral-400 border-white/[0.08] hover:bg-white/[0.06] hover:text-white"
            )}
          >
            {day.substring(0, 3)}
          </button>
        ))}
      </div>

      {selectedPlan ? (
        <div className="flex-1 flex flex-col space-y-6">
          {/* Plan Summary */}
          <div className="glass-strong rounded-3xl p-6 relative overflow-hidden border border-white/[0.08]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF4D00] opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <h2 className="text-xl font-bold mb-4 relative z-10">{selectedPlan.name}</h2>
            
            <div className="flex gap-4 relative z-10">
              <div className="flex items-center gap-1.5 text-sm text-neutral-300">
                <Dumbbell size={16} className="text-[#FF4D00]" />
                <span>{selectedPlan.exercises.length} Exercises</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-neutral-300">
                <Clock size={16} className="text-emerald-400" />
                <span>45 Min</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-neutral-300">
                <Flame size={16} className="text-amber-400" />
                <span>350 Cal</span>
              </div>
            </div>

            <button className="w-full mt-6 py-3.5 rounded-2xl bg-white text-[#0a0a0a] font-bold flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors relative z-10">
              <Play size={18} fill="currentColor" />
              Start Workout
            </button>
          </div>

          {/* Exercise List */}
          <div className="flex-1 space-y-3">
            <h3 className="font-semibold text-white/90">Exercises</h3>
            {selectedPlan.exercises.map((ex, idx) => (
              <div key={idx} className="glass rounded-2xl p-4 flex items-center gap-4 border border-white/[0.04]">
                <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center font-mono text-xl font-bold text-neutral-500 shrink-0">
                  {idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-white truncate text-sm">{ex.name}</h4>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-neutral-400 bg-white/[0.05] px-2 py-0.5 rounded font-mono">
                      {ex.sets} Sets
                    </span>
                    <span className="text-xs text-neutral-400 bg-white/[0.05] px-2 py-0.5 rounded font-mono">
                      {ex.reps} Reps
                    </span>
                    {ex.weight && (
                      <span className="text-xs text-[#FF4D00] font-medium font-mono">
                        {ex.weight}
                      </span>
                    )}
                  </div>
                </div>
                <button className="w-8 h-8 rounded-full border border-white/[0.1] text-neutral-600 flex items-center justify-center hover:bg-emerald-500/20 hover:border-emerald-500/50 hover:text-emerald-400 transition-all shrink-0">
                  <CheckCircle2 size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 glass-strong rounded-3xl border border-white/[0.05]">
          <div className="w-20 h-20 rounded-full bg-white/[0.03] flex items-center justify-center mb-4">
            <CheckCircle2 size={40} className="text-neutral-500" />
          </div>
          <h2 className="text-xl font-bold mb-2">Rest Day</h2>
          <p className="text-neutral-400 text-sm max-w-[200px]">
            No workout scheduled for {activeDay}. Take time to recover and hydrate.
          </p>
        </div>
      )}
    </div>
  );
}
