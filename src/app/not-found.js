import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#11131a] px-6 text-center text-white">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/55">404</p>
        <h1 className="mt-3 text-3xl font-semibold">This file is not on the desktop.</h1>
        <p className="mt-3 text-white/65">Return to the portfolio to keep exploring.</p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center rounded-full bg-white px-5 font-medium text-black transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Return to desktop
        </Link>
      </div>
    </main>
  );
}
