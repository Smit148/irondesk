"use client";

import React, { useState } from "react";
import { Settings as SettingsIcon, Building2, CreditCard, Bell, Palette, MapPin, Save, Plus, Pencil, Trash2, Phone, Mail, Globe, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { MEMBERSHIP_PLANS } from "@/lib/types";
import { useToast } from "@/contexts/toast-context";
import { formatCurrency } from "@/lib/utils";

const TABS = [
  { id: "general", label: "General", icon: <Building2 size={18} /> },
  { id: "plans", label: "Plans", icon: <CreditCard size={18} /> },
  { id: "notifications", label: "Notifications", icon: <Bell size={18} /> },
  { id: "theme", label: "Theme", icon: <Palette size={18} /> },
];

function InputField({ label, value, placeholder, type = "text", icon }: { label: string; value: string; placeholder?: string; type?: string; icon?: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-neutral-300">{label}</label>
      <div className="relative">
        {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500">{icon}</div>}
        <input
          type={type}
          defaultValue={value}
          placeholder={placeholder}
          className={cn(
            "w-full bg-white/[0.05] border border-white/[0.08] rounded-xl py-3 px-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#FF4D00]/50 focus:ring-1 focus:ring-[#FF4D00]/30 transition-all min-h-[44px]",
            icon && "pl-10"
          )}
        />
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState("general");
  const [darkMode, setDarkMode] = useState(true);
  const [notifPrefs, setNotifPrefs] = useState([true, true, true, false, true, false]);
  const [accentColor, setAccentColor] = useState('#FF4D00');

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-neutral-400 mt-1">Manage your gym configuration and preferences</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all min-h-[44px]",
              activeTab === tab.id
                ? "bg-[#FF4D00]/10 text-[#FF4D00] border border-[#FF4D00]/20"
                : "text-neutral-400 hover:text-white hover:bg-white/[0.04] border border-transparent"
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* General Tab */}
      {activeTab === "general" && (
        <div className="space-y-6 animate-fade-in">
          <div className="glass rounded-2xl p-6 space-y-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Building2 size={20} className="text-[#FF4D00]" />
              Gym Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField label="Gym Name" value="Iron Paradise Gym" icon={<Building2 size={16} />} />
              <InputField label="Owner Name" value="Rajesh Malhotra" />
              <InputField label="Phone Number" value="+91 98765 43200" icon={<Phone size={16} />} />
              <InputField label="Email" value="info@ironparadise.com" icon={<Mail size={16} />} />
              <div className="md:col-span-2">
                <InputField label="Address" value="Plot 42, Andheri West, Mumbai, Maharashtra 400058" icon={<MapPin size={16} />} />
              </div>
              <InputField label="Website" value="www.ironparadise.com" icon={<Globe size={16} />} />
              <InputField label="GST Number" value="27AADCI1234F1Z5" />
            </div>
          </div>

          <div className="glass rounded-2xl p-6 space-y-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Clock size={20} className="text-[#FF4D00]" />
              Operating Hours
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField label="Opening Time" value="05:30" type="time" />
              <InputField label="Closing Time" value="23:00" type="time" />
            </div>
          </div>

          <div className="glass rounded-2xl p-6 space-y-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <CreditCard size={20} className="text-[#FF4D00]" />
              Payment Configuration
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField label="UPI ID" value="ironparadise@paytm" placeholder="your-upi@bank" />
              <InputField label="Bank Account" value="XXXX XXXX 4523" />
              <InputField label="IFSC Code" value="SBIN0001234" />
              <InputField label="Account Holder" value="Iron Paradise Fitness Pvt Ltd" />
            </div>
          </div>

          <div className="flex justify-end">
            <button onClick={() => addToast({ type: 'success', title: 'Settings Saved', message: 'Your gym settings have been updated successfully.' })} className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF4D00] to-[#FF6B2C] text-white font-semibold flex items-center gap-2 hover:shadow-[0_0_20px_rgba(255,77,0,0.3)] transition-all min-h-[44px]">
              <Save size={18} />
              Save Changes
            </button>
          </div>
        </div>
      )}

      {/* Plans Tab */}
      {activeTab === "plans" && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Membership Plans</h2>
            <button onClick={() => addToast({ type: 'info', title: 'Add Plan', message: 'Custom plan creation coming soon!' })} className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FF4D00] to-[#FF6B2C] text-white text-sm font-medium flex items-center gap-2 hover:shadow-[0_0_15px_rgba(255,77,0,0.3)] transition-all min-h-[44px]">
              <Plus size={16} />
              Add Plan
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {MEMBERSHIP_PLANS.map((plan) => (
              <div key={plan.id} className={cn(
                "glass rounded-2xl p-6 relative overflow-hidden group hover:scale-[1.02] transition-all duration-300",
                plan.isPopular && "gradient-border"
              )}>
                {plan.isPopular && (
                  <div className="absolute top-3 right-3 bg-[#FF4D00] text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                    POPULAR
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-white">{plan.name}</h3>
                    <p className="text-xs text-neutral-500 mt-0.5">{plan.duration} {plan.duration === 1 ? "month" : "months"}</p>
                  </div>

                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold font-mono text-white">{formatCurrency(plan.price)}</span>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-neutral-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />
                        {feature}
                      </div>
                    ))}
                    {plan.ptSessions && (
                      <div className="flex items-center gap-2 text-sm text-[#FF4D00] font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />
                        {plan.ptSessions} PT sessions/month
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button onClick={() => addToast({ type: 'info', title: 'Edit ' + plan.name, message: 'Plan editor coming soon!' })} className="flex-1 py-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-sm text-neutral-300 hover:bg-white/[0.08] flex items-center justify-center gap-1.5 transition-colors min-h-[40px]">
                      <Pencil size={14} /> Edit
                    </button>
                    <button onClick={() => addToast({ type: 'warning', title: 'Delete ' + plan.name + '?', message: 'Plan deletion requires confirmation.' })} className="py-2 px-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 flex items-center justify-center transition-colors min-h-[40px]">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === "notifications" && (
        <div className="space-y-6 animate-fade-in">
          <div className="glass rounded-2xl p-6 space-y-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Bell size={20} className="text-[#FF4D00]" />
              Notification Preferences
            </h2>

            {[
              { title: "Membership Expiry Alerts", desc: "Notify when memberships are about to expire", enabled: true },
              { title: "Payment Due Reminders", desc: "Send reminders for pending payments", enabled: true },
              { title: "Attendance Inactivity", desc: "Alert when members are inactive for 7+ days", enabled: true },
              { title: "New Registration", desc: "Notify when a new member registers", enabled: false },
              { title: "WhatsApp Notifications", desc: "Send notifications via WhatsApp", enabled: true },
              { title: "Email Notifications", desc: "Send notifications via email", enabled: false },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-3 border-b border-white/[0.04] last:border-0">
                <div>
                  <p className="text-sm font-medium text-white">{item.title}</p>
                  <p className="text-xs text-neutral-500 mt-0.5">{item.desc}</p>
                </div>
                <button onClick={() => setNotifPrefs(prev => prev.map((v, i) => i === idx ? !v : v))} className={cn(
                  "w-11 h-6 rounded-full relative transition-colors duration-300 shrink-0",
                  notifPrefs[idx] ? "bg-[#FF4D00]/20 border border-[#FF4D00]/50" : "bg-[#222] border border-[#333]"
                )}>
                  <div className={cn(
                    "absolute top-[2px] w-[18px] h-[18px] rounded-full transition-transform duration-300",
                    notifPrefs[idx] ? "bg-[#FF4D00] translate-x-[22px]" : "bg-neutral-500 translate-x-[2px]"
                  )} />
                </button>
              </div>
            ))}
          </div>

          <div className="glass rounded-2xl p-6 space-y-6">
            <h2 className="text-lg font-semibold">Reminder Schedule</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-300">Expiry Reminder (days before)</label>
                <select className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#FF4D00]/50 min-h-[44px] appearance-none">
                  <option value="3">3 days before</option>
                  <option value="5">5 days before</option>
                  <option value="7">7 days before</option>
                  <option value="14">14 days before</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-300">Payment Reminder</label>
                <select className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#FF4D00]/50 min-h-[44px] appearance-none">
                  <option value="due">On due date</option>
                  <option value="1">1 day after due</option>
                  <option value="3">3 days after due</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Theme Tab */}
      {activeTab === "theme" && (
        <div className="space-y-6 animate-fade-in">
          <div className="glass rounded-2xl p-6 space-y-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Palette size={20} className="text-[#FF4D00]" />
              Appearance
            </h2>

            <div className="space-y-4">
              <p className="text-sm text-neutral-400">Choose your preferred theme</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => setDarkMode(true)}
                  className={cn(
                    "p-6 rounded-2xl border-2 transition-all text-left",
                    darkMode ? "border-[#FF4D00] bg-[#FF4D00]/5" : "border-white/[0.08] bg-white/[0.02] hover:border-white/[0.15]"
                  )}
                >
                  <div className="w-full h-24 rounded-xl bg-[#0a0a0a] border border-[#222] mb-4 flex items-end p-3 gap-2">
                    <div className="w-8 h-3 rounded bg-[#FF4D00]" />
                    <div className="w-12 h-3 rounded bg-white/[0.1]" />
                    <div className="w-6 h-3 rounded bg-white/[0.06]" />
                  </div>
                  <p className="font-semibold text-sm">Dark Mode</p>
                  <p className="text-xs text-neutral-500 mt-0.5">Premium dark theme with orange accents</p>
                </button>
                <button
                  onClick={() => setDarkMode(false)}
                  className={cn(
                    "p-6 rounded-2xl border-2 transition-all text-left",
                    !darkMode ? "border-[#FF4D00] bg-[#FF4D00]/5" : "border-white/[0.08] bg-white/[0.02] hover:border-white/[0.15]"
                  )}
                >
                  <div className="w-full h-24 rounded-xl bg-[#111] border border-[#1a1a1a] mb-4 flex items-end p-3 gap-2">
                    <div className="w-8 h-3 rounded bg-[#FF4D00]/50" />
                    <div className="w-12 h-3 rounded bg-white/[0.06]" />
                    <div className="w-6 h-3 rounded bg-white/[0.03]" />
                  </div>
                  <p className="font-semibold text-sm">Darker Mode</p>
                  <p className="text-xs text-neutral-500 mt-0.5">Ultra-dark AMOLED theme</p>
                </button>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/[0.06]">
              <p className="text-sm text-neutral-400">Accent Color</p>
              <div className="flex gap-3">
                {[
                  { color: "#FF4D00", label: "Orange" },
                  { color: "#FF2D2D", label: "Red" },
                  { color: "#3B82F6", label: "Blue" },
                  { color: "#8B5CF6", label: "Purple" },
                  { color: "#00D26A", label: "Green" },
                ].map((c) => (
                  <button
                    key={c.color}
                    onClick={() => { setAccentColor(c.color); addToast({ type: 'success', title: c.label + ' Theme', message: 'Accent color updated to ' + c.label }); }}
                    className={cn(
                      "w-10 h-10 rounded-full border-2 transition-all hover:scale-110",
                      c.color === accentColor ? "border-white ring-2 ring-white/20" : "border-transparent"
                    )}
                    style={{ backgroundColor: c.color }}
                    title={c.label}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
