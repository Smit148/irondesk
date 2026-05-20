"use client";

import { useState } from "react";
import { 
  Bell, 
  CheckCircle2, 
  Clock, 
  CreditCard, 
  UserCheck, 
  Info, 
  Users,
  AlertTriangle
} from "lucide-react";
import { MOCK_NOTIFICATIONS } from "@/lib/mock-data";
import { Notification } from "@/lib/types";

type FilterTab = "all" | "unread" | "high";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, isRead: true } : n)
    );
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === "unread") return !n.isRead;
    if (activeTab === "high") return n.priority === "high";
    return true; // "all"
  });

  const getIconForType = (type: string) => {
    switch (type) {
      case "expiry": return <Clock className="w-5 h-5" />;
      case "payment": return <CreditCard className="w-5 h-5" />;
      case "attendance": return <UserCheck className="w-5 h-5" />;
      case "trainer": return <Users className="w-5 h-5" />;
      case "system":
      default: 
        return <Info className="w-5 h-5" />;
    }
  };

  const getPriorityColors = (priority: string) => {
    switch (priority) {
      case "high":
        return {
          bg: "bg-red-500/10",
          text: "text-red-400",
          border: "border-red-500/20",
        };
      case "medium":
        return {
          bg: "bg-amber-500/10",
          text: "text-amber-400",
          border: "border-amber-500/20",
        };
      case "low":
        return {
          bg: "bg-emerald-500/10",
          text: "text-emerald-400",
          border: "border-emerald-500/20",
        };
      default:
        return {
          bg: "bg-neutral-500/10",
          text: "text-neutral-400",
          border: "border-white/[0.06]",
        };
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <Bell className="w-8 h-8 text-[#FF4D00]" />
            Notifications
          </h1>
          <p className="text-sm text-neutral-400 mt-1">
            You have {unreadCount} unread message{unreadCount !== 1 ? 's' : ''}.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllAsRead}
            className="flex items-center gap-2 px-4 py-2 bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] rounded-xl text-sm font-medium text-white transition-all duration-200 hover:scale-[1.02]"
          >
            <CheckCircle2 className="w-4 h-4 text-[#FF4D00]" />
            Mark all as read
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 p-1 bg-white/[0.02] border border-white/[0.06] rounded-xl w-fit">
        {(["all", "unread", "high"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 capitalize ${
              activeTab === tab
                ? "bg-[#FF4D00] text-white shadow-lg shadow-[#FF4D00]/20"
                : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {filteredNotifications.length === 0 ? (
          <div className="p-12 text-center bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl">
            <Bell className="w-12 h-12 text-neutral-600 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold text-white mb-2">No notifications found</h3>
            <p className="text-neutral-400">You're all caught up!</p>
          </div>
        ) : (
          filteredNotifications.map((notification) => {
            const colors = getPriorityColors(notification.priority);
            const date = new Date(notification.timestamp);
            
            return (
              <div
                key={notification.id}
                className={`relative group bg-white/[0.03] backdrop-blur-xl border rounded-2xl p-5 transition-all duration-200 hover:scale-[1.01] ${
                  notification.isRead ? "border-white/[0.06] opacity-75" : `border-[#FF4D00]/30 shadow-sm shadow-[#FF4D00]/5`
                }`}
              >
                {/* Unread indicator */}
                {!notification.isRead && (
                  <div className="absolute top-5 right-5 w-2.5 h-2.5 rounded-full bg-[#FF4D00] shadow-[0_0_8px_rgba(255,77,0,0.5)]" />
                )}

                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl flex-shrink-0 ${colors.bg} ${colors.text} ${colors.border} border`}>
                    {getIconForType(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0 pr-8">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-base font-semibold text-white truncate">
                        {notification.title}
                      </h3>
                      {notification.priority === "high" && (
                        <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full border border-red-500/20">
                          <AlertTriangle className="w-3 h-3" />
                          High Priority
                        </span>
                      )}
                    </div>
                    
                    <p className="text-sm text-neutral-400 mb-3">
                      {notification.message}
                    </p>

                    <div className="flex items-center gap-4 text-xs font-mono text-neutral-500">
                      <time dateTime={notification.timestamp}>
                        {date.toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </time>
                      {notification.memberName && (
                        <span className="flex items-center gap-1.5 before:content-['•'] before:text-neutral-700">
                          <UserCheck className="w-3.5 h-3.5" />
                          {notification.memberName}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {/* Action buttons (only show if unread) */}
                  {!notification.isRead && (
                    <button
                      onClick={() => handleMarkAsRead(notification.id)}
                      className="absolute right-5 bottom-5 opacity-0 group-hover:opacity-100 p-2 text-neutral-400 hover:text-[#FF4D00] hover:bg-white/[0.06] rounded-lg transition-all duration-200"
                      title="Mark as read"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
