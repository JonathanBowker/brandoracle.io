import { authAvailability, samlProduct } from "@/lib/auth-options";
import { LoginPanel } from "@/components/auth/login-panel";
import { UseCaseCards } from "@/components/auth/use-case-cards";

export default function LoginPage() {
  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(24rem,32rem)]">
        <section className="flex flex-col justify-between rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(14,23,42,0.94),rgba(8,14,26,0.9))] p-8">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300/70">
              Brand Oracle Portal
            </div>
            <h2 className="mt-6 max-w-2xl text-4xl font-semibold leading-tight text-white">
              Enterprise brand governance for teams shipping with AI.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              Foundation shell for identity, dashboard routing, and file-based
              publishing workflows over the existing backend.
            </p>
          </div>
          <UseCaseCards />
        </section>

        <LoginPanel
          availability={authAvailability}
          samlProduct={samlProduct}
        />
      </div>
    </main>
  );
}
