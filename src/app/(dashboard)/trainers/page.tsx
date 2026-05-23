"use client";

import { useState } from "react";
import { MOCK_TRAINERS } from "@/lib/mock-data";
import { Plus, Star, Users, Phone, Mail, Award, Search, MoreVertical } from "lucide-react";
import { useToast } from "@/contexts/toast-context";

export default function TrainersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const { addToast } = useToast();

  const filteredTrainers = MOCK_TRAINERS.filter(
    (trainer) =>
      trainer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trainer.specialization.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 space-y-8 p-8 pt-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Trainers</h2>
          <p className="text-neutral-400 mt-1">Manage your training staff, schedules, and capacity.</p>
        </div>
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              placeholder="Search trainers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 bg-white/[0.05] border border-white/[0.08] text-white rounded-xl pl-10 pr-4 py-2 min-h-[44px] focus:outline-none focus:border-[#FF4D00] transition-colors placeholder:text-neutral-600"
            />
          </div>
          <button
            onClick={() => addToast({ type: 'info', title: 'Add Trainer', message: 'Trainer registration form coming soon!' })}
            className="flex items-center gap-2 bg-gradient-to-r from-[#FF4D00] to-[#FF6B2C] text-white px-4 py-2 rounded-xl hover:opacity-90 transition-opacity min-h-[44px] whitespace-nowrap"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium hidden sm:inline">Add Trainer</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredTrainers.map((trainer) => (
          <div
            key={trainer.id}
            className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-6 transition-all duration-200 hover:scale-[1.02] hover:bg-white/[0.04]"
          >
            <div className="flex justify-between items-start mb-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-neutral-900 border border-[#FF4D00]/30 flex items-center justify-center text-xl font-bold text-[#FF4D00] shadow-[0_0_15px_rgba(255,77,0,0.15)]">
                  {trainer.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{trainer.name}</h3>
                  <p className="text-sm text-[#FF4D00]">{trainer.specialization}</p>
                </div>
              </div>
              <button
                onClick={() => addToast({ type: 'info', title: trainer.name, message: 'Trainer actions coming soon!' })}
                className="text-neutral-500 hover:text-white transition-colors p-1"
              >
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white/[0.02] rounded-xl p-3 border border-white/[0.04]">
                <div className="flex items-center gap-2 text-neutral-400 mb-1">
                  <Users className="w-4 h-4" />
                  <span className="text-xs font-medium">Clients</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-mono font-bold text-white">
                    {trainer.assignedMembers}
                  </span>
                  <span className="text-xs font-mono text-neutral-500">
                    / {trainer.maxCapacity}
                  </span>
                </div>
                <div className="w-full bg-white/[0.05] h-1.5 rounded-full mt-2 overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      (trainer.assignedMembers / trainer.maxCapacity) > 0.8 
                        ? 'bg-[#FF4D00]' 
                        : 'bg-emerald-400'
                    }`}
                    style={{ width: `${(trainer.assignedMembers / trainer.maxCapacity) * 100}%` }}
                  />
                </div>
              </div>
              <div className="bg-white/[0.02] rounded-xl p-3 border border-white/[0.04] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-neutral-400 mb-1">
                    <Star className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-medium">Rating</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-mono font-bold text-white">
                      {trainer.rating}
                    </span>
                    <span className="text-xs font-mono text-neutral-500">/ 5.0</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-white/[0.04]">
                  <div className="text-xs text-neutral-500 mb-0.5">PT Rate</div>
                  <div className="text-sm font-mono font-medium text-white">₹{trainer.ptRate}/session</div>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-neutral-400">
                <Phone className="w-4 h-4 text-neutral-500" />
                <span className="font-mono">+91 {trainer.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-neutral-400">
                <Mail className="w-4 h-4 text-neutral-500" />
                <span className="truncate">{trainer.email}</span>
              </div>
            </div>

            <div className="flex items-center flex-wrap gap-2 mb-6">
              {trainer.certifications.map((cert, idx) => (
                <span
                  key={idx}
                  className="flex items-center gap-1 text-[11px] font-medium bg-white/[0.05] border border-white/[0.08] px-2.5 py-1 rounded-lg text-neutral-300"
                >
                  <Award className="w-3 h-3 text-[#FF4D00]" />
                  {cert}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
              <div className="flex items-center gap-2">
                {trainer.status === "active" ? (
                  <>
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-medium text-emerald-400 capitalize">
                      {trainer.status}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="h-2.5 w-2.5 rounded-full bg-neutral-600"></span>
                    <span className="text-xs font-medium text-neutral-500 capitalize">
                      {trainer.status}
                    </span>
                  </>
                )}
              </div>
              <button
                onClick={() => addToast({ type: 'info', title: trainer.name, message: 'Trainer profile view coming soon!' })}
                className="text-sm font-medium text-white hover:text-[#FF4D00] transition-colors"
              >
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
