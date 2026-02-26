import LeadsTable from "@/components/internal/LeadsTable";

export default function InternalPage() {
  return (
    <div>
      <h1 className="text-[22px] font-extrabold text-[var(--alma-black)] mb-1.5">
        Leads
      </h1>
      <p className="text-sm text-[var(--alma-text-faint)] mb-7">
        Manage and follow up on submitted immigration assessments.
      </p>
      <LeadsTable />
    </div>
  );
}
