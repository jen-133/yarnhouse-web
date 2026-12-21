import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-white px-5 py-24 dark:bg-black">
      <main className="flex max-w-md flex-col items-center gap-4 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Yarn House
        </h1>
        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          A cozy color sort puzzle. Unravel knitted pictures one strand at a
          time.
        </p>
        <nav className="mt-4 flex gap-6 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/support">Support</Link>
        </nav>
      </main>
    </div>
  );
}
