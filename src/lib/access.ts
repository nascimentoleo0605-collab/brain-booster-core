export type AccessRow = {
  legacy: boolean;
  trial_until: string;
  paid_until: string | null;
  trial_answers: number;
  assistant_used: number;
  summary_used: number;
};
export function accessState(row: AccessRow | null, isAdmin: boolean, now = Date.now()) {
  if (isAdmin || row?.legacy) return "full" as const;
  if (row?.paid_until && Date.parse(row.paid_until) > now) return "paid" as const;
  if (row && Date.parse(row.trial_until) > now) return "trial" as const;
  return "expired" as const;
}
