import Link from "next/link";

export default function CheckEmailPage() {
  return (
    <section className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-6 py-24">
      <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted">
        Account
      </p>

      <h1 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
        Check your email
      </h1>

      <p className="mt-4 max-w-md text-base leading-7 text-ink/80">
        We sent you a magic link. Open it on this device to finish signing in.
        The link expires shortly, so request a new one if it no longer works.
      </p>

      <Link
        href="/signin"
        className="mt-8 inline-flex w-fit items-center rounded-sm text-sm text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      >
        Back to sign in
      </Link>
    </section>
  );
}
