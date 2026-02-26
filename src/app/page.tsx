import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white">
      <div className="text-center">
        <h1 className="text-5xl font-bold tracking-tight mb-2 text-black">
          almã
        </h1>
        <p className="text-gray-500 mb-10 text-sm">Immigration case assessment platform</p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/lead"
            className="px-6 py-3 rounded-md text-white text-sm font-medium bg-black hover:bg-gray-800"
          >
            Start Assessment
          </Link>
          <Link
            href="/login"
            className="px-6 py-3 rounded-md text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Internal Login
          </Link>
        </div>
      </div>
    </main>
  );
}
