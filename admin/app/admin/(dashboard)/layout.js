import RequireAuth from "@/components/RequireAuth";
import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({ children }) {
  return (
    <RequireAuth>
      <div className="flex min-h-dvh">
        <Sidebar />
        <main className="flex-1 overflow-auto bg-slate-950 p-6 lg:p-10">
          {children}
        </main>
      </div>
    </RequireAuth>
  );
}
