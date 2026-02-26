import Sidebar from "@/components/internal/Sidebar";

export default function InternalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#f9f9f6]">
      <Sidebar />
      <main className="flex-1 px-8 py-10">{children}</main>
    </div>
  );
}
