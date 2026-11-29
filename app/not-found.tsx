import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center px-6 text-center">
      <div>
        <p className="text-gradient animate-gradient font-display text-8xl font-bold">404</p>
        <p className="mt-4 text-mist">This page took a wrong turn.</p>
        <Link href="/" className="glass mt-8 inline-block rounded-full px-6 py-3 text-sm font-medium">
          Back home
        </Link>
      </div>
    </main>
  );
}
