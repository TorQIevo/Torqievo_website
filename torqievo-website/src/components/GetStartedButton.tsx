"use client";

import { usePlanRequest } from "./PlanRequest";

export function GetStartedButton({ plan, className, children }: { plan: string; className?: string; children: React.ReactNode }) {
  const request = usePlanRequest();
  return (
    <button type="button" onClick={() => request(plan)} className={className}>
      {children}
    </button>
  );
}
