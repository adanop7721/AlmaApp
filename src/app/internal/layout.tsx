import Sidebar from "@/components/internal/Sidebar";

export default function InternalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen internal-layout-bg">
      <Sidebar />
      <main className="flex-1 px-8 py-10">{children}</main>
    </div>
  );
}
