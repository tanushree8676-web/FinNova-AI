"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Shield, Zap, BarChart3, Bot, LayoutDashboard } from "lucide-react";

export default function Home() {
  return (
    <div className="relative overflow-hidden flex flex-col min-h-screen">
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#10B981]/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#8B5CF6]/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Navbar Placeholder */}
      <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto w-full z-10">
        <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <Bot className="w-8 h-8 text-[#10B981]" />
          <span>FinNova<span className="text-[#10B981]">AI</span></span>
        </div>
        <div className="space-x-4">
          <Link href="/dashboard" className="px-6 py-2 rounded-full glass-card hover:bg-white/10 transition-colors">
            Login
          </Link>
          <Link href="/dashboard" className="px-6 py-2 rounded-full bg-gradient-to-r from-[#10B981] to-[#06B6D4] text-white font-medium shadow-[0_0_15px_rgba(16,185,129,0.5)] hover:shadow-[0_0_25px_rgba(16,185,129,0.7)] transition-all">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 z-10 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            The Future of <br className="hidden md:block" />
            <span className="neon-text">Smart Wealth Management</span>
          </h1>
          <p className="text-lg md:text-xl text-[var(--color-text-muted)] mb-10 max-w-2xl mx-auto">
            Experience the ultimate AI-powered personal finance ecosystem. Track, budget, and grow your wealth with enterprise-grade security and futuristic insights.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard" className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
              <LayoutDashboard className="w-5 h-5" />
              Open Dashboard
            </Link>
            <Link href="#features" className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full glass-card hover:bg-white/10 transition-colors">
              Explore Features
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-20 w-full max-w-5xl rounded-2xl border border-white/10 bg-[#0F172A]/80 backdrop-blur-xl shadow-2xl overflow-hidden"
        >
          <div className="h-8 bg-black/40 flex items-center px-4 gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-70">
            <div className="glass-card h-32 flex flex-col justify-center p-6">
              <div className="text-sm text-[var(--color-text-muted)]">Total Balance</div>
              <div className="text-3xl font-bold text-[#10B981]">$124,500.00</div>
            </div>
            <div className="glass-card h-32 flex flex-col justify-center p-6">
              <div className="text-sm text-[var(--color-text-muted)]">Monthly Spend</div>
              <div className="text-3xl font-bold text-[#EF4444]">$4,230.50</div>
            </div>
            <div className="glass-card h-32 flex flex-col justify-center p-6">
              <div className="text-sm text-[var(--color-text-muted)]">AI Insights</div>
              <div className="text-lg font-medium text-[#8B5CF6]">Optimized saving strategy available.</div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Features Section */}
      <section id="features" className="py-24 z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Enterprise-Grade Architecture</h2>
          <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto">Built for the future with bleeding-edge technology to ensure your financial data is secure, fast, and actionable.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-8 group hover:-translate-y-2 transition-transform">
            <Shield className="w-12 h-12 text-[#10B981] mb-6 group-hover:animate-pulse" />
            <h3 className="text-xl font-semibold mb-3">Bank-Level Security</h3>
            <p className="text-[var(--color-text-muted)]">AES-encrypted databases and robust token exchange architecture keep your money safe.</p>
          </div>
          <div className="glass-card p-8 group hover:-translate-y-2 transition-transform">
            <Bot className="w-12 h-12 text-[#8B5CF6] mb-6 group-hover:animate-pulse" />
            <h3 className="text-xl font-semibold mb-3">Local AI Processing</h3>
            <p className="text-[var(--color-text-muted)]">Ollama integration provides completely private, secure, and personalized financial insights.</p>
          </div>
          <div className="glass-card p-8 group hover:-translate-y-2 transition-transform">
            <BarChart3 className="w-12 h-12 text-[#06B6D4] mb-6 group-hover:animate-pulse" />
            <h3 className="text-xl font-semibold mb-3">Real-time Analytics</h3>
            <p className="text-[var(--color-text-muted)]">WebSockets and Redis caching provide instantaneous updates to your financial dashboards.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
