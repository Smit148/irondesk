import React from "react";
import { cn } from "@/lib/utils";

interface StatusChipProps {
  status: "active" | "expiring" | "expired" | string;
  className?: string;
}

export function StatusChip({ status, className }: StatusChipProps) {
  let baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border";
  let colorClasses = "";

  switch (status.toLowerCase()) {
    case "active":
      colorClasses = "bg-emerald-400/10 text-emerald-400 border-emerald-400/20";
      break;
    case "expiring":
      colorClasses = "bg-amber-400/10 text-amber-400 border-amber-400/20";
      break;
    case "expired":
      colorClasses = "bg-red-400/10 text-red-400 border-red-400/20";
      break;
    default:
      colorClasses = "bg-neutral-400/10 text-neutral-400 border-neutral-400/20";
  }

  return (
    <span className={cn(baseClasses, colorClasses, className)}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
