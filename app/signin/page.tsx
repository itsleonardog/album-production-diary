"use client";

import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useId, useState } from "react";
import type { FormEvent } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignInPage() {
  const router = useRouter();
  const emailId = useId();
  const errorId = useId();

  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedEmail = email.trim();

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      const result = await signIn("email", {
        email: trimmedEmail,
        redirect: false,
      });

      if (result?.error) {
        setError("We could not send the magic link. Please try again.");
        return;
      }

      router.push("/signin/check-email");
    } catch {
      setError("We could not send the magic link. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-6 py-24">
      <p className="text-xs font-medium uppercase tracking-[0.35em] text-muted">
        Account
      </p>

      <h1 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
        Sign in
      </h1>

      <p className="mt-4 max-w-md text-base leading-7 text-ink/80">
        No password needed: enter your email address and we will send you a magic
        link.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor={emailId} className="text-sm font-medium text-ink">
            Email address
          </label>

          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            placeholder="you@example.com"
            className="w-full rounded-sm border border-muted/40 bg-paper/60 px-4 py-3 font-body text-base text-ink transition-colors placeholder:text-muted/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-ochre focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          />

          {error ? (
            <p id={errorId} role="alert" className="text-sm text-dust">
              {error}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-sm bg-ink px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-dust focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Sending…" : "Send magic link"}
        </button>
      </form>

      {process.env.NODE_ENV === "development" ? (
        <p className="mt-8 rounded-sm border border-muted/30 bg-paper/60 px-4 py-3 text-sm leading-6 text-muted">
          In development, the magic link is printed to the server terminal.
        </p>
      ) : null}
    </section>
  );
}
