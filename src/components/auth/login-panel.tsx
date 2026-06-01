"use client";

import { FormEvent, useState, useTransition } from "react";
import { signIn } from "next-auth/react";

type LoginPanelProps = {
  availability: {
    microsoft: boolean;
    google: boolean;
    saml: boolean;
    resend: boolean;
  };
  samlProduct: string;
};

const providerBaseClass =
  "flex h-12 items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 text-sm font-medium text-white transition hover:border-cyan-300/40 hover:bg-white/10 disabled:cursor-not-allowed disabled:border-white/5 disabled:bg-white/[0.03] disabled:text-slate-500";

export function LoginPanel({ availability, samlProduct }: LoginPanelProps) {
  const [magicEmail, setMagicEmail] = useState("");
  const [ssoEmail, setSsoEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  async function handleProviderSignIn(provider: "microsoft-entra-id" | "google") {
    setMessage(null);
    await signIn(provider, { redirectTo: "/dashboard/overview" });
  }

  async function handleSso(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const domain = ssoEmail.split("@")[1]?.trim().toLowerCase();

    if (!domain) {
      setMessage("Enter a work email to look up your SSO domain.");
      return;
    }

    setMessage(null);
    await signIn(
      "boxyhq-saml",
      { redirectTo: "/dashboard/overview" },
      { tenant: domain, product: samlProduct },
    );
  }

  async function handleMagicLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!magicEmail.trim()) {
      setMessage("Enter an email address for a magic link.");
      return;
    }

    startTransition(async () => {
      const result = await signIn("resend", {
        email: magicEmail.trim(),
        redirect: false,
        redirectTo: "/dashboard/overview",
      });

      if (result?.error) {
        setMessage("Magic link sign-in is not configured yet.");
        return;
      }

      setMessage("Magic link sent. Check your inbox.");
      setMagicEmail("");
    });
  }

  return (
    <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-slate-950/85 p-8 shadow-2xl shadow-slate-950/30">
      <div className="space-y-3">
        <div className="inline-flex w-fit items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
          Brand Oracle
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold text-white">Sign in</h1>
          <p className="max-w-md text-sm text-slate-300">
            Access the Brand Oracle portal with enterprise SSO, Google, or a
            secure magic link.
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-3">
        <button
          className={providerBaseClass}
          disabled={!availability.microsoft}
          onClick={() => handleProviderSignIn("microsoft-entra-id")}
          type="button"
        >
          <span>Sign in with Microsoft</span>
          <span className="text-xs text-slate-400">Enterprise</span>
        </button>
        <button
          className={providerBaseClass}
          disabled={!availability.google}
          onClick={() => handleProviderSignIn("google")}
          type="button"
        >
          <span>Sign in with Google</span>
          <span className="text-xs text-slate-400">Workspace</span>
        </button>

        <form className="space-y-3 rounded-lg border border-white/10 bg-white/[0.03] p-4" onSubmit={handleSso}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-white">Sign in with SSO</span>
            <span className="text-xs text-slate-400">Domain lookup</span>
          </div>
          <input
            className="h-11 w-full rounded-lg border border-white/10 bg-slate-950 px-3 text-sm text-white outline-none ring-0 placeholder:text-slate-500 focus:border-cyan-300/40"
            disabled={!availability.saml}
            onChange={(event) => setSsoEmail(event.target.value)}
            placeholder="name@company.com"
            type="email"
            value={ssoEmail}
          />
          <button className={providerBaseClass} disabled={!availability.saml} type="submit">
            <span>Continue with SSO</span>
            <span className="text-xs text-slate-400">SAML</span>
          </button>
        </form>

        <form className="space-y-3 rounded-lg border border-white/10 bg-white/[0.03] p-4" onSubmit={handleMagicLink}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-white">Magic link</span>
            <span className="text-xs text-slate-400">Passwordless</span>
          </div>
          <input
            className="h-11 w-full rounded-lg border border-white/10 bg-slate-950 px-3 text-sm text-white outline-none ring-0 placeholder:text-slate-500 focus:border-cyan-300/40"
            disabled={!availability.resend || pending}
            onChange={(event) => setMagicEmail(event.target.value)}
            placeholder="name@advancedanalytica.co.uk"
            type="email"
            value={magicEmail}
          />
          <button
            className={providerBaseClass}
            disabled={!availability.resend || pending}
            type="submit"
          >
            <span>{pending ? "Sending magic link" : "Send magic link"}</span>
            <span className="text-xs text-slate-400">Email</span>
          </button>
        </form>
      </div>

      <div className="mt-4 min-h-6 text-sm text-slate-300">{message}</div>
    </div>
  );
}
