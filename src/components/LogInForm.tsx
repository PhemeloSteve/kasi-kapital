"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { logInAction, type FormState } from "@/app/(auth)/actions";
import { AuthField } from "./auth/AuthField";
import { FocusedAlert } from "./auth/FocusedAlert";
import { TurnstileField } from "./auth/TurnstileField";
import { authLinkClass, AuthSubmit } from "./auth/AuthButton";

const initial: FormState = { status: "idle" };

export function LogInForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState(logInAction, initial);
  // The email is kept in state, so the form's automatic reset after a failed attempt (which empties the
  // password, as it should) cannot lose it.
  const [email, setEmail] = useState(() => state.values?.email ?? "");

  return (
    <form action={action} className="space-y-5" noValidate>
      <h1 className="text-3xl font-medium tracking-tight">Sign In</h1>

      {state.message && <FocusedAlert signal={state}>{state.message}</FocusedAlert>}
      {next && <input type="hidden" name="next" value={next} />}

      <AuthField
        id="email"
        label="Email address"
        type="email"
        autoComplete="email"
        inputMode="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <AuthField
        id="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        maxLength={72}
        hint="Encrypted sign-in. Your details stay private."
      />

      <label className="flex cursor-pointer items-center gap-3 text-sm text-brand-cream lg:text-gray-800">
        <input
          type="checkbox"
          name="keep"
          className="h-5 w-5 rounded border-white/50 accent-[#FDFBF7] lg:border-gray-400 lg:accent-brand"
        />
        Keep me logged in
      </label>

      <TurnstileField resetSignal={state} />
      <AuthSubmit pending={pending} pendingLabel="Signing in…">
        Sign in
      </AuthSubmit>

      <p className="text-center text-sm text-brand-cream/90 lg:text-gray-700">
        New to Kasi Kapital?{" "}
        <Link href="/signup" className={authLinkClass}>
          Create an account
        </Link>
      </p>
    </form>
  );
}
