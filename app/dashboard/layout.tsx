import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardTopbar from "@/components/DashboardTopbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-[var(--color-primary-bg)] overflow-hidden">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col relative overflow-y-auto">
        <DashboardTopbar />
        <main className="p-8 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
