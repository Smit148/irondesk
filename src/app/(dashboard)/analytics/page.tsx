"use client";

import React, { useState } from "react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Users, CreditCard, UserCheck, TrendingUp, Calendar, Download, ChevronDown } from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { MOCK_REVENUE_DATA, MOCK_ATTENDANCE_DATA, MOCK_PEAK_HOURS } from "@/lib/mock-data";
import { cn, formatCurrency } from "@/lib/utils";

const COLORS = ["#FF4D00", "#FF6B2C", "#FF8F5C", "#FFB38C"];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-strong rounded-xl p-3 border border-white/[0.08]">
        <p className="text-neutral-400 text-xs mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-white font-semibold font-mono text-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            {entry.name === "revenue" ? formatCurrency(entry.value) : entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("Last 6 Months");

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics Overview</h1>
          <p className="text-neutral-400 mt-1">Deep dive into your gym's performance</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-48">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="w-full appearance-none bg-white/[0.05] border border-white/[0.08] rounded-xl py-2.5 pl-10 pr-10 text-sm text-white focus:outline-none focus:border-[#FF4D00]/50 min-h-[44px]"
            >
              <option>Last 30 Days</option>
              <option>Last 3 Months</option>
              <option>Last 6 Months</option>
              <option>This Year</option>
            </select>
            <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
          </div>
          <button className="h-[44px] px-4 rounded-xl bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.08] text-white flex items-center gap-2 transition-colors shrink-0">
            <Download size={16} />
            <span className="hidden sm:inline text-sm font-medium">Export</span>
          </button>
        </div>
      </div>

      {/* Primary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(1023000)}
          icon={<CreditCard size={20} />}
          trend={{ value: 12.5, isPositive: true }}
          subtitle="vs previous period"
        />
        <StatCard
          title="New Members"
          value={142}
          icon={<Users size={20} />}
          trend={{ value: 8.2, isPositive: true }}
          subtitle="vs previous period"
        />
        <StatCard
          title="Avg Attendance"
          value="45/day"
          icon={<UserCheck size={20} />}
          trend={{ value: 3.1, isPositive: false }}
          subtitle="vs previous period"
        />
        <StatCard
          title="Retention Rate"
          value="84%"
          icon={<TrendingUp size={20} />}
          trend={{ value: 5.4, isPositive: true }}
          subtitle="vs previous period"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <CreditCard size={18} className="text-[#FF4D00]" />
              Revenue Growth
            </h2>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_REVENUE_DATA} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF4D00" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#FF4D00" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#666", fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#666", fontSize: 12 }} tickFormatter={(value) => `₹${value / 1000}k`} dx={-10} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="revenue" stroke="#FF4D00" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Member Growth Chart */}
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Users size={18} className="text-[#FF4D00]" />
              Member Growth
            </h2>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_REVENUE_DATA} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMembers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D26A" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#00D26A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#666", fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#666", fontSize: 12 }} dx={-10} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="members" stroke="#00D26A" strokeWidth={3} fillOpacity={1} fill="url(#colorMembers)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Peak Hours Chart */}
        <div className="glass rounded-2xl p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <UserCheck size={18} className="text-[#FF4D00]" />
              Peak Gym Hours
            </h2>
            <p className="text-xs text-neutral-500">Average check-ins per hour</p>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_PEAK_HOURS} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fill: "#666", fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#666", fontSize: 12 }} dx={-10} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {MOCK_PEAK_HOURS.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.count > 30 ? "#FF4D00" : entry.count > 15 ? "#FF6B2C" : "rgba(255, 77, 0, 0.2)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Membership Breakdown */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <CreditCard size={18} className="text-[#FF4D00]" />
            Membership Breakdown
          </h2>
          <div className="h-[250px] flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: "Monthly", value: 45 },
                    { name: "Quarterly", value: 30 },
                    { name: "Half-Yearly", value: 15 },
                    { name: "Annual", value: 10 },
                  ]}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {[
                    { name: "Monthly", value: 45 },
                    { name: "Quarterly", value: 30 },
                    { name: "Half-Yearly", value: 15 },
                    { name: "Annual", value: 10 },
                  ].map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="w-1/2 space-y-3">
              {[
                { name: "Monthly", value: "45%", color: COLORS[0] },
                { name: "Quarterly", value: "30%", color: COLORS[1] },
                { name: "Half-Yearly", value: "15%", color: COLORS[2] },
                { name: "Annual", value: "10%", color: COLORS[3] },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-neutral-400">{item.name}</span>
                  </div>
                  <span className="font-semibold">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trainer Performance */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <TrendingUp size={18} className="text-[#FF4D00]" />
            Top Trainers by PT Revenue
          </h2>
          <div className="space-y-4">
            {[
              { name: "Vikram Singh", revenue: 45000, clients: 8 },
              { name: "Neha Kapoor", revenue: 38000, clients: 10 },
              { name: "Deepak Chauhan", revenue: 27000, clients: 6 },
            ].map((trainer, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.03]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#FF4D00]/10 flex items-center justify-center text-[#FF4D00] font-bold text-sm">
                    #{idx + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{trainer.name}</p>
                    <p className="text-xs text-neutral-500">{trainer.clients} PT Clients</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold font-mono text-[#FF4D00]">{formatCurrency(trainer.revenue)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
