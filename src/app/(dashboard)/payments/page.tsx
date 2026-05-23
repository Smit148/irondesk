"use client";

import React, { useState, useMemo } from "react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { MOCK_PAYMENTS } from "@/lib/mock-data";
import { Search, Download, Plus, AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { useToast } from "@/contexts/toast-context";

export default function PaymentsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "paid" | "due">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { addToast } = useToast();

  const filteredPayments = useMemo(() => {
    return MOCK_PAYMENTS.filter((payment) => {
      // Tab filter
      if (activeTab === "paid" && payment.status !== "paid") return false;
      if (activeTab === "due" && payment.status !== "due" && payment.status !== "overdue") return false;

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          payment.memberName.toLowerCase().includes(query) ||
          payment.invoiceNo.toLowerCase().includes(query) ||
          payment.id.toLowerCase().includes(query)
        );
      }

      return true;
    });
  }, [activeTab, searchQuery]);

  const summary = useMemo(() => {
    let totalCollected = 0;
    let pendingDues = 0;
    let overdueDues = 0;

    MOCK_PAYMENTS.forEach((p) => {
      if (p.status === "paid") {
        totalCollected += p.amount;
      } else if (p.status === "due") {
        pendingDues += p.amount;
      } else if (p.status === "overdue") {
        pendingDues += p.amount;
        overdueDues += p.amount;
      }
    });

    return { totalCollected, pendingDues, overdueDues };
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Payment & Billing</h1>
          <p className="text-sm text-neutral-400 mt-1">Manage member subscriptions and invoices.</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button
            onClick={() => addToast({ type: 'success', title: 'Export Started', message: 'Payment report will be downloaded shortly.' })}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] rounded-xl text-white font-medium transition-all duration-200 min-h-[44px]"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button
            onClick={() => addToast({ type: 'info', title: 'Collect Payment', message: 'Payment collection form coming soon!' })}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FF4D00] to-[#FF6B2C] rounded-xl text-white font-medium transition-all duration-200 hover:scale-[1.02] min-h-[44px]"
          >
            <Plus className="w-4 h-4" />
            <span>Collect Payment</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-5 hover:scale-[1.02] transition-all duration-200">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-400">Total Collected</p>
              <h3 className="text-2xl font-bold font-mono text-white mt-1" suppressHydrationWarning>
                {formatCurrency(summary.totalCollected)}
              </h3>
            </div>
            <div className="p-3 bg-emerald-400/10 rounded-xl">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <p className="text-xs text-neutral-500 mt-4">Current month revenue</p>
        </div>

        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-5 hover:scale-[1.02] transition-all duration-200">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-400">Pending Dues</p>
              <h3 className="text-2xl font-bold font-mono text-white mt-1" suppressHydrationWarning>
                {formatCurrency(summary.pendingDues)}
              </h3>
            </div>
            <div className="p-3 bg-amber-400/10 rounded-xl">
              <Clock className="w-5 h-5 text-amber-400" />
            </div>
          </div>
          <p className="text-xs text-neutral-500 mt-4">Includes upcoming dues</p>
        </div>

        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-5 hover:scale-[1.02] transition-all duration-200">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-400">Overdue Payments</p>
              <h3 className="text-2xl font-bold font-mono text-red-400 mt-1" suppressHydrationWarning>
                {formatCurrency(summary.overdueDues)}
              </h3>
            </div>
            <div className="p-3 bg-red-400/10 rounded-xl">
              <AlertCircle className="w-5 h-5 text-red-400" />
            </div>
          </div>
          <p className="text-xs text-neutral-500 mt-4">Requires immediate action</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-4 border-b border-white/[0.06] flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div className="flex gap-2">
            {(["all", "paid", "due"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 min-h-[44px] ${
                  activeTab === tab
                    ? "bg-[#FF4D00]/10 text-[#FF4D00] border border-[#FF4D00]/20"
                    : "text-neutral-400 hover:bg-white/[0.05] border border-transparent"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              placeholder="Search member or invoice..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF4D00]/50 transition-colors min-h-[44px]"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-white/[0.06] text-xs uppercase tracking-wider text-neutral-500 bg-white/[0.01]">
                <th className="p-4 font-medium">Invoice / Date</th>
                <th className="p-4 font-medium">Member</th>
                <th className="p-4 font-medium">Plan Details</th>
                <th className="p-4 font-medium">Amount</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filteredPayments.length > 0 ? (
                filteredPayments.map((payment) => (
                  <tr
                    key={payment.id}
                    className="hover:bg-white/[0.04] transition-colors group"
                  >
                    <td className="p-4">
                      <div className="font-mono text-sm text-white">{payment.invoiceNo}</div>
                      <div className="text-xs text-neutral-500 mt-1">
                        {payment.date ? formatDate(payment.date) : `Due: ${formatDate(payment.dueDate)}`}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm font-medium text-white">{payment.memberName}</div>
                      <div className="text-xs text-neutral-500 mt-1 font-mono text-[11px] uppercase">
                        {payment.method || "pending"}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-neutral-300">{payment.plan}</div>
                      <div className="text-xs text-neutral-500 mt-1 truncate max-w-[200px]">
                        {payment.description}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-mono text-sm font-medium text-white">
                        {formatCurrency(payment.amount)}
                      </div>
                    </td>
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                          payment.status === "paid"
                            ? "bg-emerald-400/10 text-emerald-400 border-emerald-400/20"
                            : payment.status === "overdue"
                            ? "bg-red-400/10 text-red-400 border-red-400/20"
                            : "bg-amber-400/10 text-amber-400 border-amber-400/20"
                        }`}
                      >
                        {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      {payment.status !== "paid" ? (
                        <button
                          onClick={() => addToast({ type: 'info', title: 'Collect from ' + payment.memberName, message: 'Payment of ' + formatCurrency(payment.amount) + ' collection coming soon!' })}
                          className="text-sm font-medium text-[#FF4D00] hover:text-[#FF6B2C] transition-colors"
                        >
                          Collect
                        </button>
                      ) : (
                        <button
                          onClick={() => addToast({ type: 'success', title: 'Receipt Generated', message: 'Receipt for ' + payment.memberName + ' downloaded.' })}
                          className="text-sm font-medium text-neutral-400 hover:text-white transition-colors"
                        >
                          Receipt
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-neutral-500 text-sm">
                    No payments found matching your criteria.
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
