"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft, Phone, Mail, MapPin, Calendar, Target, Droplets, Ruler, Weight,
  TrendingUp, TrendingDown, MessageCircle, CreditCard, Dumbbell, Apple,
  Camera, Clock, Activity, Award, ChevronRight, Edit
} from "lucide-react";
import { cn, formatCurrency, formatDate, formatPhone, getWhatsAppLink } from "@/lib/utils";
import { MOCK_MEMBERS, MOCK_PAYMENTS, MOCK_WORKOUT_PLANS, MOCK_DIET_PLANS, MOCK_BODY_MEASUREMENTS } from "@/lib/mock-data";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

const attendanceStreak = [
  { day: "Mon", visited: true },
  { day: "Tue", visited: true },
  { day: "Wed", visited: true },
  { day: "Thu", visited: false },
  { day: "Fri", visited: true },
  { day: "Sat", visited: true },
  { day: "Sun", visited: false },
];

function StatusChip({ status }: { status: string }) {
  const styles: Record<string, string> = {
    active: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
    expiring: "bg-amber-400/10 text-amber-400 border-amber-400/20",
    expired: "bg-red-400/10 text-red-400 border-red-400/20",
    frozen: "bg-blue-400/10 text-blue-400 border-blue-400/20",
  };
  return (
    <span className={cn("text-xs font-semibold px-3 py-1 rounded-full border capitalize", styles[status] || styles.active)}>
      {status}
    </span>
  );
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-strong rounded-lg p-3 text-xs">
        <p className="text-neutral-400">{label}</p>
        <p className="text-white font-semibold font-mono">{payload[0].value} kg</p>
      </div>
    );
  }
  return null;
};

export default function MemberProfilePage() {
  const params = useParams();
  const id = params?.id as string;
  const member = MOCK_MEMBERS.find((m) => m.id === id) || MOCK_MEMBERS[0];
  const payments = MOCK_PAYMENTS.filter((p) => p.memberId === member.id);

  const [activeSection, setActiveSection] = useState("overview");

  const sections = [
    { id: "overview", label: "Overview" },
    { id: "workouts", label: "Workouts" },
    { id: "diet", label: "Diet" },
    { id: "progress", label: "Progress" },
    { id: "payments", label: "Payments" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Back Button */}
      <Link href="/members" className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors text-sm">
        <ArrowLeft size={16} /> Back to Members
      </Link>

      {/* Profile Header */}
      <div className="glass rounded-2xl p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Avatar */}
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FF4D00] to-[#FF6B2C] flex items-center justify-center text-2xl font-bold text-white shadow-[0_0_30px_rgba(255,77,0,0.3)]">
            {member.name.split(" ").map((n) => n[0]).join("")}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold tracking-tight">{member.name}</h1>
              <StatusChip status={member.membershipStatus} />
              {member.isPTClient && (
                <span className="text-xs font-semibold px-3 py-1 rounded-full border bg-[#FF4D00]/10 text-[#FF4D00] border-[#FF4D00]/20">PT Client</span>
              )}
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-400">
              <span className="flex items-center gap-1.5"><Phone size={14} /> {formatPhone(member.phone)}</span>
              <span className="flex items-center gap-1.5"><Mail size={14} /> {member.email}</span>
              <span className="flex items-center gap-1.5"><MapPin size={14} /> {member.address}</span>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-3 text-sm text-neutral-500">
              <span>Joined {formatDate(member.joinDate)}</span>
              <span>Plan: <span className="text-white font-medium">{member.membershipPlan}</span></span>
              <span>Expires {formatDate(member.membershipExpiry)}</span>
              {member.trainerName && <span>Trainer: <span className="text-[#FF4D00]">{member.trainerName}</span></span>}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-2 shrink-0">
            <a
              href={getWhatsAppLink(member.phone, `Hi ${member.name.split(" ")[0]}, `)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 transition-colors min-h-[44px]"
            >
              <MessageCircle size={20} />
            </a>
            <button className="p-3 rounded-xl bg-white/[0.05] border border-white/[0.08] text-neutral-300 hover:bg-white/[0.08] transition-colors min-h-[44px]">
              <Edit size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Stat Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 stagger-children">
        {[
          { label: "Attendance", value: `${member.attendancePercentage}%`, sub: `${member.totalVisits} visits`, color: "text-emerald-400" },
          { label: "Weight", value: `${member.weight} kg`, sub: member.goal, color: "text-blue-400" },
          { label: "Pending Dues", value: formatCurrency(member.pendingDues), sub: member.pendingDues > 0 ? "Due now" : "All clear", color: member.pendingDues > 0 ? "text-red-400" : "text-emerald-400" },
          { label: "Blood Group", value: member.bloodGroup, sub: `Height: ${member.height} cm`, color: "text-amber-400" },
        ].map((stat) => (
          <div key={stat.label} className="glass rounded-2xl p-5 hover:scale-[1.02] transition-all duration-200">
            <p className="text-xs text-neutral-500 mb-1">{stat.label}</p>
            <p className={cn("text-2xl font-bold font-mono", stat.color)}>{stat.value}</p>
            <p className="text-xs text-neutral-500 mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Section Tabs */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all min-h-[40px]",
              activeSection === s.id
                ? "bg-[#FF4D00]/10 text-[#FF4D00] border border-[#FF4D00]/20"
                : "text-neutral-400 hover:text-white hover:bg-white/[0.04] border border-transparent"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Overview Section */}
      {activeSection === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
          {/* Weekly Streak */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Activity size={18} className="text-[#FF4D00]" /> This Week
            </h3>
            <div className="flex gap-3 justify-between">
              {attendanceStreak.map((day) => (
                <div key={day.day} className="flex flex-col items-center gap-2">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-all",
                    day.visited
                      ? "bg-[#FF4D00]/20 text-[#FF4D00] border border-[#FF4D00]/30"
                      : "bg-white/[0.03] text-neutral-600 border border-white/[0.06]"
                  )}>
                    {day.visited ? "✓" : "·"}
                  </div>
                  <span className="text-[10px] text-neutral-500 font-medium">{day.day}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm text-neutral-400">
              <Award size={14} className="text-[#FF4D00]" />
              <span>5 day streak! Keep it going 🔥</span>
            </div>
          </div>

          {/* Weight Progress */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <TrendingDown size={18} className="text-emerald-400" /> Weight Progress
            </h3>
            <div className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_BODY_MEASUREMENTS}>
                  <defs>
                    <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF4D00" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#FF4D00" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" tick={{ fill: "#666", fontSize: 11 }} tickFormatter={(v) => new Date(v).toLocaleDateString("en-IN", { month: "short" })} axisLine={false} tickLine={false} />
                  <YAxis domain={["dataMin - 2", "dataMax + 2"]} tick={{ fill: "#666", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="weight" stroke="#FF4D00" strokeWidth={2} fill="url(#weightGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Body Measurements */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Ruler size={18} className="text-[#FF4D00]" /> Latest Measurements
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Chest", value: "42\"", change: "+2\"" },
                { label: "Waist", value: "31.5\"", change: "-2.5\"" },
                { label: "Biceps", value: "15\"", change: "+1\"" },
                { label: "Thighs", value: "24\"", change: "+1\"" },
                { label: "Body Fat", value: "17%", change: "-5%" },
                { label: "Hips", value: "36.5\"", change: "-1.5\"" },
              ].map((m) => (
                <div key={m.label} className="bg-white/[0.03] rounded-xl p-3 border border-white/[0.04]">
                  <p className="text-xs text-neutral-500">{m.label}</p>
                  <p className="text-lg font-bold font-mono text-white">{m.value}</p>
                  <p className={cn("text-xs font-medium", m.change.startsWith("+") && m.label !== "Waist" && m.label !== "Body Fat" && m.label !== "Hips" ? "text-emerald-400" : m.change.startsWith("-") && (m.label === "Waist" || m.label === "Body Fat" || m.label === "Hips") ? "text-emerald-400" : "text-amber-400")}>
                    {m.change}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Clock size={18} className="text-[#FF4D00]" /> Recent Activity
            </h3>
            <div className="space-y-4">
              {[
                { action: "Checked in at 6:15 AM", time: "Today", icon: <Activity size={14} />, color: "text-emerald-400" },
                { action: "Workout plan updated by Vikram", time: "Yesterday", icon: <Dumbbell size={14} />, color: "text-blue-400" },
                { action: "Paid ₹3,600 for membership", time: "May 1, 2026", icon: <CreditCard size={14} />, color: "text-[#FF4D00]" },
                { action: "Body measurements recorded", time: "May 1, 2026", icon: <Ruler size={14} />, color: "text-amber-400" },
                { action: "Completed 100 visit milestone", time: "Apr 22, 2026", icon: <Award size={14} />, color: "text-purple-400" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className={cn("mt-0.5 p-1.5 rounded-lg bg-white/[0.05]", item.color)}>{item.icon}</div>
                  <div className="flex-1">
                    <p className="text-sm text-white">{item.action}</p>
                    <p className="text-xs text-neutral-500">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Workouts Section */}
      {activeSection === "workouts" && (
        <div className="space-y-4 animate-fade-in">
          {MOCK_WORKOUT_PLANS.map((plan) => (
            <div key={plan.id} className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                  <p className="text-xs text-neutral-500">{plan.day} • Assigned by {plan.assignedBy}</p>
                </div>
                <span className="text-xs text-neutral-500 bg-white/[0.05] px-3 py-1 rounded-full">{plan.exercises.length} exercises</span>
              </div>
              <div className="space-y-2">
                {plan.exercises.map((ex, idx) => (
                  <div key={idx} className="flex items-center justify-between py-2.5 px-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors border border-white/[0.03]">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-neutral-600 w-5">{idx + 1}.</span>
                      <span className="text-sm font-medium text-white">{ex.name}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-neutral-400 font-mono">
                      <span>{ex.sets} × {ex.reps}</span>
                      {ex.weight && <span className="text-[#FF4D00]">{ex.weight}</span>}
                      {ex.restTime && <span>Rest: {ex.restTime}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Diet Section */}
      {activeSection === "diet" && (
        <div className="animate-fade-in">
          {MOCK_DIET_PLANS.map((plan) => (
            <div key={plan.id} className="space-y-4">
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                  <span className="text-xs text-neutral-500">By {plan.assignedBy}</span>
                </div>
                <div className="flex gap-6 text-sm">
                  <span className="text-neutral-400">Target: <span className="text-white font-mono font-semibold">{plan.targetCalories}</span> cal</span>
                  <span className="text-neutral-400">Protein: <span className="text-[#FF4D00] font-mono font-semibold">{plan.targetProtein}g</span></span>
                </div>
              </div>
              {plan.meals.map((meal, idx) => (
                <div key={idx} className="glass rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#FF4D00]/10">
                        <Apple size={16} className="text-[#FF4D00]" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold">{meal.name}</h4>
                        <p className="text-xs text-neutral-500">{meal.time}</p>
                      </div>
                    </div>
                    <div className="flex gap-4 text-xs font-mono">
                      <span className="text-neutral-400">{meal.calories} cal</span>
                      <span className="text-[#FF4D00]">{meal.protein}g protein</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {meal.items.map((item, itemIdx) => (
                      <span key={itemIdx} className="text-xs bg-white/[0.04] text-neutral-300 px-3 py-1.5 rounded-lg border border-white/[0.06]">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Progress Section */}
      {activeSection === "progress" && (
        <div className="space-y-4 animate-fade-in">
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4">Body Measurement History</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.06] text-neutral-500">
                    <th className="text-left py-3 px-4 font-medium">Date</th>
                    <th className="text-right py-3 px-4 font-medium">Weight</th>
                    <th className="text-right py-3 px-4 font-medium">Chest</th>
                    <th className="text-right py-3 px-4 font-medium">Waist</th>
                    <th className="text-right py-3 px-4 font-medium">Biceps</th>
                    <th className="text-right py-3 px-4 font-medium">Body Fat</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_BODY_MEASUREMENTS.map((m) => (
                    <tr key={m.date} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                      <td className="py-3 px-4 text-neutral-300">{formatDate(m.date)}</td>
                      <td className="py-3 px-4 text-right font-mono text-white">{m.weight} kg</td>
                      <td className="py-3 px-4 text-right font-mono text-neutral-400">{m.chest}&quot;</td>
                      <td className="py-3 px-4 text-right font-mono text-neutral-400">{m.waist}&quot;</td>
                      <td className="py-3 px-4 text-right font-mono text-neutral-400">{m.biceps}&quot;</td>
                      <td className="py-3 px-4 text-right font-mono text-neutral-400">{m.bodyFat}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Transformation Photos placeholder */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Camera size={18} className="text-[#FF4D00]" /> Transformation Photos
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {["Jan 2026", "Feb 2026", "Mar 2026", "May 2026"].map((label) => (
                <div key={label} className="aspect-[3/4] rounded-xl bg-white/[0.03] border border-white/[0.06] flex flex-col items-center justify-center gap-2 text-neutral-500 hover:border-[#FF4D00]/30 hover:bg-[#FF4D00]/5 transition-all cursor-pointer">
                  <Camera size={24} />
                  <span className="text-xs font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Payments Section */}
      {activeSection === "payments" && (
        <div className="glass rounded-2xl p-6 animate-fade-in">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <CreditCard size={18} className="text-[#FF4D00]" /> Payment History
          </h3>
          <div className="space-y-3">
            {payments.length > 0 ? payments.map((p) => (
              <div key={p.id} className="flex items-center justify-between py-3 px-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.03] transition-colors">
                <div>
                  <p className="text-sm font-medium text-white">{p.description}</p>
                  <p className="text-xs text-neutral-500">{p.invoiceNo} • {formatDate(p.date || p.dueDate)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold font-mono text-white">{formatCurrency(p.amount)}</p>
                  <p className={cn(
                    "text-xs font-medium capitalize",
                    p.status === "paid" ? "text-emerald-400" : p.status === "overdue" ? "text-red-400" : "text-amber-400"
                  )}>{p.status}</p>
                </div>
              </div>
            )) : (
              <div className="text-center py-8 text-neutral-500">
                <CreditCard size={32} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">No payment history found</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
