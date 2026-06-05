"use client";

import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";

function GlobalNav() {
  const { data: session } = useSession();

  return (
    <nav className="sticky top-0 z-20 w-full border-b border-slate-200 bg-white/80 px-6 py-3 backdrop-blur-xl transition-all supports-backdrop-filter:bg-white/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-x-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-slate-950 transition-colors hover:text-emerald-700">
              LedgerOps
            </span>
          </Link>
          <div className="hidden md:flex gap-x-6 text-sm font-medium text-slate-600">
            <a href="#overview" className="transition-colors hover:text-slate-950">
              Overview
            </a>
            <a href="#transactions" className="transition-colors hover:text-slate-950">
              Transactions
            </a>
            <a href="#risk" className="transition-colors hover:text-slate-950">
              Risk
            </a>
          </div>
        </div>

        <div className="flex items-center gap-x-4">
          <a
            className="hidden items-center gap-x-1 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 md:flex"
            href="https://github.com/gabriel/fintech-transaction-dashboard"
            target="_blank"
            rel="noreferrer"
          >
            Repository
          </a>

          <div className="hidden h-4 w-px bg-slate-200 md:block" />

          {session?.user ? (
            <div className="flex items-center gap-x-4">
              <span className="text-sm font-medium text-slate-700 hidden sm:block">{session.user.name}</span>
              <button
                type="button"
                onClick={() => signOut()}
                className="rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => signIn("kakao")}
              className="rounded-full bg-slate-950 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              Sign in
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default GlobalNav;
