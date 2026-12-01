import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-6 overflow-hidden bg-night px-6 text-center">
      <div className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-orchid/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-96 w-96 rounded-full bg-coral/20 blur-3xl" />
      <p className="relative font-display text-[clamp(6rem,24vw,16rem)] font-bold leading-none">
        <span className="bg-gradient-to-r from-slate via-orchid to-coral bg-clip-text text-transparent">404</span>
      </p>
      <h1 className="relative font-display text-3xl font-bold">This page took a wrong turn.</h1>
      <p className="relative max-w-md text-white/70">
        The page you are looking for does not exist. Let’s get you back to the portfolio.
      </p>
      <Link
        href="/"
        className="relative rounded-full bg-coral px-8 py-3 font-medium transition hover:brightness-110"
      >
        Back to home
      </Link>
    </main>
  );
}
