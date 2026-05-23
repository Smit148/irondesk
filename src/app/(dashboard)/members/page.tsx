"use client";

import React, { useState, useMemo } from "react";
import { Search, Filter, MoreVertical, Phone, Mail, MessageCircle, UserPlus } from "lucide-react";
import { MOCK_MEMBERS } from "@/lib/mock-data";
import { StatusChip } from "@/components/ui/status-chip";
import { formatPhone, getWhatsAppLink, formatDate } from "@/lib/utils";
import { useToast } from "@/contexts/toast-context";
import Link from "next/link";

type FilterType = "All" | "Active" | "Expiring" | "Expired" | "PT Clients";

export default function MembersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterType>("All");
  const { addToast } = useToast();

  const filteredMembers = useMemo(() => {
    return MOCK_MEMBERS.filter((member) => {
      // Filter by search
      const matchesSearch =
        member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.phone.includes(searchQuery) ||
        member.email.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      // Filter by status/type
      switch (filter) {
        case "Active":
          return member.membershipStatus === "active";
        case "Expiring":
          return member.membershipStatus === "expiring";
        case "Expired":
          return member.membershipStatus === "expired";
        case "PT Clients":
          return member.isPTClient;
        case "All":
        default:
          return true;
      }
    });
  }, [searchQuery, filter]);

  const filters: FilterType[] = ["All", "Active", "Expiring", "Expired", "PT Clients"];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Members</h1>
          <p className="text-sm text-neutral-400 mt-1">
            Manage your gym members, memberships, and PT clients.
          </p>
        </div>
        <button
          onClick={() => addToast({ type: 'info', title: 'Add Member', message: 'Member registration form coming soon!' })}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF4D00] to-[#FF6B2C] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:scale-[1.02] min-h-[44px]"
        >
          <UserPlus className="h-4 w-4" />
          Add Member
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`whitespace-nowrap px-4 py-2 min-h-[44px] flex items-center justify-center rounded-xl text-sm font-medium transition-all ${
                filter === f
                  ? "bg-white/[0.1] text-white border border-white/[0.1]"
                  : "text-neutral-400 hover:text-white hover:bg-white/[0.05] border border-transparent"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-72 shrink-0">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-neutral-400" />
          </div>
          <input
            type="text"
            placeholder="Search by name, phone or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#FF4D00]/50 transition-colors min-h-[44px]"
          />
        </div>
      </div>

      {/* Members Table */}
      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-white/[0.02] border-b border-white/[0.06] text-neutral-400">
              <tr>
                <th className="px-6 py-4 font-semibold">Member</th>
                <th className="px-6 py-4 font-semibold">Contact</th>
                <th className="px-6 py-4 font-semibold">Plan & Status</th>
                <th className="px-6 py-4 font-semibold">PT Client</th>
                <th className="px-6 py-4 font-semibold">Joined / Expiry</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filteredMembers.length > 0 ? (
                filteredMembers.map((member) => (
                  <tr
                    key={member.id}
                    className="hover:bg-white/[0.04] transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Link href={`/members/${member.id}`} className="h-10 w-10 rounded-full bg-white/[0.08] flex items-center justify-center text-[#FF4D00] font-bold border border-white/[0.1] hover:scale-105 transition-transform">
                          {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
                        </Link>
                        <div>
                          <Link href={`/members/${member.id}`} className="font-medium text-white hover:text-[#FF4D00] transition-colors">
                            {member.name}
                          </Link>
                          <p className="text-xs text-neutral-500">ID: {member.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 text-neutral-300">
                          <Phone className="h-3 w-3 text-neutral-500" />
                          <span className="font-mono">{formatPhone(member.phone)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-neutral-400 text-xs">
                          <Mail className="h-3 w-3 text-neutral-500" />
                          {member.email}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col items-start gap-1.5">
                        <span className="text-neutral-300">{member.membershipPlan}</span>
                        <StatusChip status={member.membershipStatus} />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {member.isPTClient ? (
                        <div className="flex flex-col gap-1">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#FF4D00]/10 text-[#FF4D00] text-xs font-medium border border-[#FF4D00]/20 w-fit">
                            Yes
                          </span>
                          <span className="text-xs text-neutral-400">
                            with {member.trainerName}
                          </span>
                        </div>
                      ) : (
                        <span className="text-neutral-500">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-neutral-300">
                      <div className="flex flex-col gap-1">
                        <span className="text-xs text-neutral-400">Joined: {formatDate(member.joinDate)}</span>
                        <span>Exp: {formatDate(member.membershipExpiry)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={getWhatsAppLink(member.phone, `Hi ${member.name}, this is IronDesk Gym.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-neutral-400 hover:text-emerald-400 hover:bg-white/[0.05] rounded-xl transition-colors"
                          title="WhatsApp"
                        >
                          <MessageCircle className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => addToast({ type: 'info', title: member.name, message: 'Member actions menu coming soon!' })}
                          className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/[0.05] rounded-xl transition-colors"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-neutral-500">
                    No members found matching your criteria.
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
