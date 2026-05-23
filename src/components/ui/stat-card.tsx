import React from "react";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  subtitle?: string;
  className?: string;
}

export function StatCard({ title, value, icon, trend, subtitle, className }: StatCardProps) {
  return (
    <div className={cn("glass-strong rounded-2xl p-6 relative overflow-hidden group hover:scale-[1.02] transition-all duration-300", className)}>
      <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/[0.02] rounded-full blur-2xl group-hover:bg-white/[0.04] transition-colors" />
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className="p-3 bg-white/[0.03] rounded-xl border border-white/[0.06] text-neutral-400 group-hover:text-white group-hover:border-white/[0.1] transition-colors">
          {icon}
        </div>
        
        {trend && (
          <div className={cn(
            "flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full",
            trend.isPositive ? "text-emerald-400 bg-emerald-400/10" : "text-red-400 bg-red-400/10"
          )}>
            {trend.isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span>{Math.abs(trend.value)}%</span>
          </div>
        )}
      </div>
      
      <div className="relative z-10">
        <h3 className="text-sm font-medium text-neutral-400 mb-1">{title}</h3>
        <p 
          className="text-3xl font-bold font-mono tracking-tight text-white group-hover:text-[#FF4D00] transition-colors"
          suppressHydrationWarning
        >
          {value}
        </p>
        {subtitle && (
          <p className="text-xs text-neutral-500 mt-2">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
