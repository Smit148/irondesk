"use client";

import { useState, useMemo } from "react";
import { Search, UserCheck, UserX, Clock, Users, ArrowRight } from "lucide-react";
import { MOCK_ATTENDANCE, MOCK_MEMBERS } from "@/lib/mock-data";
import { Member, AttendanceRecord } from "@/lib/types";

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(MOCK_ATTENDANCE);
  const [searchQuery, setSearchQuery] = useState("");
  
  const activeCheckIns = attendance.filter(a => a.status === "checked-in").length;
  const totalVisitsToday = attendance.length;

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return MOCK_MEMBERS.filter(m => 
      m.name.toLowerCase().includes(query) || 
      m.phone.includes(query) ||
      m.id.toLowerCase().includes(query)
    ).slice(0, 5); // top 5 results
  }, [searchQuery]);

  const handleCheckIn = (member: Member) => {
    // Check if already checked in
    const existing = attendance.find(a => a.memberId === member.id && a.status === "checked-in");
    if (existing) return;

    const newRecord: AttendanceRecord = {
      id: `a${Date.now()}`,
      memberId: member.id,
      memberName: member.name,
      checkInTime: new Date().toISOString(),
      date: new Date().toISOString().split('T')[0],
      status: "checked-in"
    };

    setAttendance([newRecord, ...attendance]);
    setSearchQuery("");
  };

  const handleCheckOut = (memberId: string) => {
    setAttendance(attendance.map(a => {
      if (a.memberId === memberId && a.status === "checked-in") {
        return {
          ...a,
          status: "checked-out",
          checkOutTime: new Date().toISOString()
        };
      }
      return a;
    }));
  };

  const isCheckedIn = (memberId: string) => {
    return attendance.some(a => a.memberId === memberId && a.status === "checked-in");
  };

  const formatTime = (isoString?: string) => {
    if (!isoString) return "--";
    const d = new Date(isoString);
    return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Reception & Attendance</h1>
        <p className="text-neutral-400 mt-1">Fast check-in and live attendance tracking</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-6 flex items-center justify-between transition-all duration-200 hover:scale-[1.02]">
          <div>
            <p className="text-neutral-400 text-sm font-medium mb-1">Currently in Gym</p>
            <div className="text-4xl font-bold text-[#FF4D00] font-mono">{activeCheckIns}</div>
          </div>
          <div className="bg-[#FF4D00]/10 p-4 rounded-xl">
            <Users className="w-8 h-8 text-[#FF4D00]" />
          </div>
        </div>

        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-6 flex items-center justify-between transition-all duration-200 hover:scale-[1.02]">
          <div>
            <p className="text-neutral-400 text-sm font-medium mb-1">Total Visits Today</p>
            <div className="text-4xl font-bold text-white font-mono">{totalVisitsToday}</div>
          </div>
          <div className="bg-white/5 p-4 rounded-xl">
            <Clock className="w-8 h-8 text-neutral-400" />
          </div>
        </div>
      </div>

      {/* Fast Check-In Section */}
      <div className="bg-white/[0.03] backdrop-blur-xl border border-[#FF4D00]/30 rounded-2xl p-6 relative overflow-visible transition-all duration-200">
        <div className="absolute inset-0 bg-gradient-to-r from-[#FF4D00]/5 to-transparent rounded-2xl pointer-events-none" />
        
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-[#FF4D00]" />
          Fast Check-in
        </h2>
        
        <div className="relative z-10">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-neutral-400" />
            <input
              type="text"
              placeholder="Search member by name, phone, or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/[0.05] border border-white/[0.08] focus:border-[#FF4D00] rounded-xl pl-14 pr-4 py-4 text-lg text-white placeholder-neutral-500 transition-all outline-none"
            />
          </div>

          {/* Search Results Dropdown */}
          {searchQuery.trim() && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-[#1a1a1a] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden z-50">
              {searchResults.length > 0 ? (
                <div className="max-h-[300px] overflow-y-auto">
                  {searchResults.map(member => (
                    <div key={member.id} className="p-4 border-b border-white/[0.05] last:border-0 hover:bg-white/[0.06] transition-colors flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-lg font-semibold text-white">
                          {member.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-white">{member.name}</div>
                          <div className="text-sm text-neutral-400 font-mono">{member.phone}</div>
                        </div>
                      </div>
                      
                      {isCheckedIn(member.id) ? (
                        <button
                          onClick={() => handleCheckOut(member.id)}
                          className="min-h-[44px] px-6 py-2 bg-white/[0.05] hover:bg-white/[0.1] text-white rounded-xl font-medium transition-all flex items-center gap-2"
                        >
                          <UserX className="w-4 h-4" />
                          Check Out
                        </button>
                      ) : (
                        <button
                          onClick={() => handleCheckIn(member)}
                          className="min-h-[44px] px-6 py-2 bg-gradient-to-r from-[#FF4D00] to-[#FF6B2C] text-white rounded-xl font-medium transition-all hover:scale-[1.02] active:scale-95 flex items-center gap-2 shadow-[0_0_20px_rgba(255,77,0,0.3)]"
                        >
                          <ArrowRight className="w-4 h-4" />
                          Check In
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-neutral-400">
                  No members found matching "{searchQuery}"
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Today's Log */}
      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl overflow-hidden transition-all duration-200">
        <div className="p-6 border-b border-white/[0.06]">
          <h2 className="text-lg font-semibold text-white">Today's Attendance Log</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.06] text-xs uppercase tracking-wider text-neutral-500 bg-white/[0.02]">
                <th className="p-4 font-medium">Member</th>
                <th className="p-4 font-medium">Check In</th>
                <th className="p-4 font-medium">Check Out</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.02]">
              {attendance.map((record) => (
                <tr key={record.id} className="hover:bg-white/[0.04] transition-colors">
                  <td className="p-4">
                    <div className="font-medium text-white">{record.memberName}</div>
                    <div className="text-xs text-neutral-500 font-mono">ID: {record.memberId}</div>
                  </td>
                  <td className="p-4 font-mono text-sm text-neutral-300" suppressHydrationWarning>
                    {formatTime(record.checkInTime)}
                  </td>
                  <td className="p-4 font-mono text-sm text-neutral-300" suppressHydrationWarning>
                    {formatTime(record.checkOutTime)}
                  </td>
                  <td className="p-4">
                    {record.status === "checked-in" ? (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-400/10 text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse"></span>
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-white/5 text-neutral-400">
                        Completed
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    {record.status === "checked-in" && (
                      <button
                        onClick={() => handleCheckOut(record.memberId)}
                        className="text-sm text-neutral-400 hover:text-white transition-colors py-2 px-4 rounded-xl hover:bg-white/5"
                      >
                        Check Out
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {attendance.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-neutral-500">
                    No attendance records for today.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
