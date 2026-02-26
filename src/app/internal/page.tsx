import LeadsTable from "@/components/internal/LeadsTable";

export default function InternalPage() {
  return (
    <div>
      <h1 className="text-[22px] font-extrabold text-[var(--alma-black)] mb-6">
        Leads
      </h1>
      <LeadsTable />
    </div>
  );
}
