"use client";

import React from "react";
import { StatCard } from "@/components/ui/stat-card";
import { 
  Users, 
  IndianRupee, 
  Dumbbell, 
  Activity, 
  AlertCircle,
  ArrowRight,
  Clock,
  CheckCircle2,
  CreditCard,
  UserPlus
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from "recharts";
import { 
  MOCK_MEMBERS, 
  MOCK_REVENUE_DATA, 
  MOCK_ATTENDANCE_DATA,
  MOCK_RECENT_ACTIVITY,
  MOCK_TRAINERS
} from "@/lib/mock-data";
import Link from "next/link";

// Custom tooltip for Area chart
const CustomAreaTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#111111] border border-[#333333] p-3 rounded-lg shadow-xl">
        <p className="text-neutral-400 mb-1">{label}</p>
        <p className="text-[#FF4D00] font-mono font-bold">
          ₹{payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

// Custom tooltip for Bar chart
const CustomBarTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#111111] border border-[#333333] p-3 rounded-lg shadow-xl">
        <p className="text-neutral-400 mb-1">Day {label}</p>
        <p className="text-[#FF4D00] font-mono font-bold">
          {payload[0].value} <span className="font-sans font-normal text-sm text-neutral-400">check-ins</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const currentRevenue = MOCK_REVENUE_DATA[MOCK_REVENUE_DATA.length - 1].revenue;
  const previousRevenue = MOCK_REVENUE_DATA[MOCK_REVENUE_DATA.length - 2].revenue;
  const revenueTrend = Math.round(((currentRevenue - previousRevenue) / previousRevenue) * 100);

  const currentMembers = MOCK_REVENUE_DATA[MOCK_REVENUE_DATA.length - 1].members;
  const previousMembers = MOCK_REVENUE_DATA[MOCK_REVENUE_DATA.length - 2].members;
  const memberTrend = Math.round(((currentMembers - previousMembers) / previousMembers) * 100);

  const todayAttendance = MOCK_ATTENDANCE_DATA[MOCK_ATTENDANCE_DATA.length - 1].count;
  const yesterdayAttendance = MOCK_ATTENDANCE_DATA[MOCK_ATTENDANCE_DATA.length - 2].count;
  const attendanceTrend = Math.round(((todayAttendance - yesterdayAttendance) / yesterdayAttendance) * 100);

  const activeTrainers = MOCK_TRAINERS.filter(t => t.status === "active").length;

  const expiringMembers = MOCK_MEMBERS.filter(
    (m) => m.membershipStatus === "expiring" || m.membershipStatus === "expired"
  ).slice(0, 5);

  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'attendance': return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      case 'payment': return <CreditCard className="w-4 h-4 text-[#FF4D00]" />;
      case 'membership': return <UserPlus className="w-4 h-4 text-blue-400" />;
      case 'workout': return <Dumbbell className="w-4 h-4 text-purple-400" />;
      default: return <Activity className="w-4 h-4 text-neutral-400" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Dashboard</h1>
        <p className="text-sm text-neutral-400 mt-1">
          Welcome back. Here's what's happening at IronDesk today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Monthly Revenue"
          value={`₹${currentRevenue.toLocaleString()}`}
          icon={<IndianRupee className="w-5 h-5" />}
          trend={{ value: revenueTrend, isPositive: revenueTrend >= 0 }}
          subtitle="vs last month"
        />
        <StatCard
          title="Total Members"
          value={currentMembers}
          icon={<Users className="w-5 h-5" />}
          trend={{ value: memberTrend, isPositive: memberTrend >= 0 }}
          subtitle="Active memberships"
        />
        <StatCard
          title="Today's Attendance"
          value={todayAttendance}
          icon={<Activity className="w-5 h-5" />}
          trend={{ value: attendanceTrend, isPositive: attendanceTrend >= 0 }}
          subtitle="vs yesterday"
        />
        <StatCard
          title="Active Trainers"
          value={activeTrainers}
          icon={<Dumbbell className="w-5 h-5" />}
          subtitle="On schedule today"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-6 hover:border-white/[0.1] transition-all duration-300">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
            <div>
              <h2 className="text-lg font-semibold text-white">Revenue Overview</h2>
              <p className="text-sm text-neutral-400">Past 6 months performance</p>
            </div>
            <select className="bg-white/[0.05] border border-white/[0.08] rounded-xl px-3 py-1.5 text-sm text-white outline-none focus:border-[#FF4D00]/50 transition-colors cursor-pointer">
              <option value="6m" className="bg-[#111111]">Last 6 Months</option>
              <option value="1y" className="bg-[#111111]">Last Year</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_REVENUE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF4D00" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#FF4D00" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="month" 
                  stroke="rgba(255,255,255,0.2)" 
                  tick={{ fill: '#888', fontSize: 12 }} 
                  tickLine={false}
                  axisLine={false}
                  dy={10}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.2)" 
                  tick={{ fill: '#888', fontSize: 12, fontFamily: 'monospace' }} 
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `₹${value / 1000}k`}
                  dx={-10}
                />
                <Tooltip content={<CustomAreaTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, strokeDasharray: '3 3' }} />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#FF4D00" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                  activeDot={{ r: 6, fill: '#FF4D00', stroke: '#0a0a0a', strokeWidth: 3 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attendance Chart */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-6 hover:border-white/[0.1] transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Attendance Trends</h2>
              <p className="text-sm text-neutral-400">Past 30 days check-ins</p>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_ATTENDANCE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="day" 
                  stroke="rgba(255,255,255,0.2)" 
                  tick={{ fill: '#888', fontSize: 12 }} 
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val) => (parseInt(val) % 5 === 0 ? val : '')}
                  dy={10}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.2)" 
                  tick={{ fill: '#888', fontSize: 12, fontFamily: 'monospace' }} 
                  tickLine={false}
                  axisLine={false}
                  dx={-10}
                />
                <Tooltip content={<CustomBarTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} />
                <Bar 
                  dataKey="count" 
                  radius={[4, 4, 0, 0]} 
                  maxBarSize={40}
                >
                  {MOCK_ATTENDANCE_DATA.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={index === MOCK_ATTENDANCE_DATA.length - 1 ? '#FF4D00' : 'rgba(255,255,255,0.1)'} 
                      className="transition-all duration-300 hover:opacity-80"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Expiring Memberships */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-6 lg:col-span-1 flex flex-col h-full hover:border-white/[0.1] transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">Expiring Soon</h2>
            <Link href="/members" className="text-[#FF4D00] text-sm font-medium hover:underline flex items-center gap-1 group">
              View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="space-y-3 flex-1">
            {expiringMembers.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors border border-transparent hover:border-white/[0.06] group cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/[0.05] flex items-center justify-center text-white font-medium border border-white/[0.08] group-hover:border-white/[0.15] transition-colors">
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white group-hover:text-[#FF4D00] transition-colors">{member.name}</p>
                    <p className="text-xs text-neutral-400">{member.membershipPlan}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end gap-1 mb-1">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-xs font-medium text-amber-400">
                      {member.membershipStatus === "expired" ? "Expired" : "Expiring"}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 font-mono">{member.membershipExpiry}</p>
                </div>
              </div>
            ))}
            {expiringMembers.length === 0 && (
              <div className="h-full flex items-center justify-center text-neutral-500 text-sm py-8">
                No memberships expiring soon.
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-6 lg:col-span-2 flex flex-col h-full hover:border-white/[0.1] transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
          </div>
          <div className="space-y-3 flex-1 overflow-y-auto pr-2 custom-scrollbar" style={{ maxHeight: '400px' }}>
            {MOCK_RECENT_ACTIVITY.map((activity) => (
              <div key={activity.id} className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors border border-transparent hover:border-white/[0.06] group">
                <div className="w-10 h-10 rounded-full bg-[#111111] border border-white/[0.08] flex items-center justify-center group-hover:scale-110 transition-transform duration-300 group-hover:border-[#FF4D00]/30 group-hover:bg-[#FF4D00]/10">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="text-sm text-neutral-300">
                      <span className="font-medium text-white group-hover:text-[#FF4D00] transition-colors">{activity.memberName}</span>{" "}
                      {activity.action}
                      {activity.amount && (
                        <span className="text-emerald-400 font-mono ml-1 bg-emerald-400/10 px-1.5 py-0.5 rounded-md text-xs font-medium">₹{activity.amount}</span>
                      )}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <Clock className="w-3.5 h-3.5 text-neutral-500" />
                      <span className="text-xs text-neutral-500 font-mono" suppressHydrationWarning>{formatTime(activity.time)}</span>
                    </div>
                  </div>
                  <div className="hidden sm:flex px-2 py-1 bg-white/[0.03] rounded-lg border border-white/[0.05] text-[10px] uppercase tracking-wider font-semibold text-neutral-500 group-hover:text-neutral-300 group-hover:border-white/[0.1] transition-all">
                    {activity.type}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
