"use client";

import { motion } from "framer-motion";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowUpRight, ArrowDownRight, Bot } from "lucide-react";

const data = [
  { name: "Jan", income: 4000, expense: 2400 },
  { name: "Feb", income: 3000, expense: 1398 },
  { name: "Mar", income: 2000, expense: 9800 },
  { name: "Apr", income: 2780, expense: 3908 },
  { name: "May", income: 1890, expense: 4800 },
  { name: "Jun", income: 2390, expense: 3800 },
  { name: "Jul", income: 3490, expense: 4300 },
];

export default function DashboardOverview() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Financial Overview</h1>
        <p className="text-[var(--color-text-muted)]">Here's your financial summary powered by AI.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[var(--color-text-muted)] font-medium">Total Balance</h3>
            <div className="w-10 h-10 rounded-full bg-[#10B981]/10 flex items-center justify-center">
              <span className="text-[#10B981] font-bold">$</span>
            </div>
          </div>
          <div className="text-4xl font-bold mb-2">$124,500.00</div>
          <div className="flex items-center text-sm text-[#10B981]">
            <ArrowUpRight className="w-4 h-4 mr-1" />
            <span>+12.5% from last month</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[var(--color-text-muted)] font-medium">Monthly Spending</h3>
            <div className="w-10 h-10 rounded-full bg-[#EF4444]/10 flex items-center justify-center">
              <span className="text-[#EF4444] font-bold">$</span>
            </div>
          </div>
          <div className="text-4xl font-bold mb-2">$4,230.50</div>
          <div className="flex items-center text-sm text-[#EF4444]">
            <ArrowUpRight className="w-4 h-4 mr-1" />
            <span>+5.2% from last month</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 border-[#8B5CF6]/30 bg-gradient-to-br from-[#8B5CF6]/10 to-transparent"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#8B5CF6] font-medium flex items-center gap-2">
              <Bot className="w-5 h-5" />
              AI Insight
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-white/90">
            Based on your recent spending habits, you are projected to save $1,200 this month. Consider moving $500 to your investment portfolio to maximize returns.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6">
          <h3 className="text-xl font-bold mb-6">Cash Flow</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#94A3B8" />
                <YAxis stroke="#94A3B8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: 'rgba(255,255,255,0.1)' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="income" stroke="#10B981" fillOpacity={1} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="expense" stroke="#EF4444" fillOpacity={1} fill="url(#colorExpense)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col">
          <h3 className="text-xl font-bold mb-6">Recent Transactions</h3>
          <div className="flex-1 space-y-4">
            {[
              { name: "Netflix Subscription", amount: "-$15.99", date: "Today", icon: "🎬", color: "bg-red-500/10 text-red-500" },
              { name: "Salary Deposit", amount: "+$4,500.00", date: "Yesterday", icon: "💰", color: "bg-green-500/10 text-green-500" },
              { name: "Uber Ride", amount: "-$24.50", date: "Aug 12", icon: "🚗", color: "bg-blue-500/10 text-blue-500" },
              { name: "Whole Foods", amount: "-$124.30", date: "Aug 10", icon: "🛒", color: "bg-orange-500/10 text-orange-500" },
            ].map((tx, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/10">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.color}`}>
                    {tx.icon}
                  </div>
                  <div>
                    <div className="font-medium">{tx.name}</div>
                    <div className="text-xs text-[var(--color-text-muted)]">{tx.date}</div>
                  </div>
                </div>
                <div className={`font-semibold ${tx.amount.startsWith('+') ? 'text-[#10B981]' : ''}`}>
                  {tx.amount}
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 rounded-lg border border-white/10 text-sm hover:bg-white/5 transition-colors">
            View All Transactions
          </button>
        </div>
      </div>
    </div>
  );
}
