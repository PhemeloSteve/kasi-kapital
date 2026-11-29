"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { authErrorClass } from "./AuthButton";

/**
 * An error message that takes keyboard focus when it appears (and again after each new attempt), so
 * someone using a keyboard or a screen reader lands on it instead of having to hunt for it.
 * `signal` is anything that changes with every result, such as the form's state.
 */
export function FocusedAlert({
  signal,
  children,
  className = authErrorClass,
}: {
  signal: unknown;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, [signal]);

  return (
    <p ref={ref} role="alert" tabIndex={-1} className={className}>
      {children}
    </p>
  );
}
