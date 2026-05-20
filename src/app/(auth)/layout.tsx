import React from "react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Left Panel - Brand */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF4D00]/20 via-[#0a0a0a] to-[#FF6B2C]/10" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF4D00]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-[#FF6B2C]/8 rounded-full blur-[100px]" />

        <div className="relative z-10 max-w-md px-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF4D00] to-[#FF6B2C] flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(255,77,0,0.4)]">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-4">IronDesk<span className="text-[#FF4D00]">.</span></h1>
          <p className="text-lg text-neutral-400 leading-relaxed">
            The ultimate gym management platform built for Indian fitness centers.
          </p>
          <div className="mt-12 grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-2xl font-bold font-mono text-white">500+</p>
              <p className="text-xs text-neutral-500 mt-1">Active Gyms</p>
            </div>
            <div>
              <p className="text-2xl font-bold font-mono text-white">50K+</p>
              <p className="text-xs text-neutral-500 mt-1">Members</p>
            </div>
            <div>
              <p className="text-2xl font-bold font-mono text-white">99.9%</p>
              <p className="text-xs text-neutral-500 mt-1">Uptime</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
}
