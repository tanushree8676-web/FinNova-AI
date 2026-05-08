import { Bell, Search, User } from "lucide-react";

export default function DashboardTopbar() {
  return (
    <header className="h-20 border-b border-white/10 bg-[#050816]/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-8">
      <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-full px-4 py-2 w-96 focus-within:ring-1 focus-within:ring-[#10B981] transition-all">
        <Search className="w-5 h-5 text-[var(--color-text-muted)]" />
        <input 
          type="text" 
          placeholder="Search transactions, insights..." 
          className="bg-transparent border-none outline-none w-full text-sm text-white placeholder-[var(--color-text-muted)]"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative text-[var(--color-text-muted)] hover:text-white transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#050816]"></span>
        </button>
        <div className="flex items-center gap-3 pl-6 border-l border-white/10 cursor-pointer group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#10B981] to-[#06B6D4] flex items-center justify-center p-[2px]">
            <div className="w-full h-full bg-[#050816] rounded-full flex items-center justify-center overflow-hidden">
              <User className="w-5 h-5 text-[var(--color-text-muted)] group-hover:text-white transition-colors" />
            </div>
          </div>
          <div className="hidden md:block">
            <div className="text-sm font-medium">John Doe</div>
            <div className="text-xs text-[var(--color-text-muted)]">Premium Member</div>
          </div>
        </div>
      </div>
    </header>
  );
}
