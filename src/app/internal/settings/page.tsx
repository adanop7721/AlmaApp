import Link from "next/link";

export default function SettingsPage() {
  return (
    <div>
      <Link
        href="/internal"
        className="inline-block text-[13px] text-[var(--alma-text-muted)] hover:text-[var(--alma-black)] mb-5 no-underline"
      >
        ← Back to Leads
      </Link>
      <h1 className="text-[22px] font-extrabold text-[var(--alma-black)] mb-6">
        Settings
      </h1>
      <p className="text-sm text-[var(--alma-text-faint)]">Coming soon.</p>
    </div>
  );
}
