'use client';

export default function GlobalError({ reset }) {
  return (
    <html lang="en">
      <body>
        <main className="grid min-h-screen place-items-center bg-[#11131a] px-6 text-center text-white">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/55">
              Something went wrong
            </p>
            <h1 className="mt-3 text-3xl font-semibold">The desktop stopped responding.</h1>
            <p className="mt-3 text-white/65">Reload this part of the portfolio and try again.</p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 min-h-11 rounded-full bg-white px-5 font-medium text-black transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
