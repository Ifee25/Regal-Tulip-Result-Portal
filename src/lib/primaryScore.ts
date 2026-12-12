import type { PrimarySubjectResult } from "@/types/assessment";

export function getPrimaryTotal(subject: PrimarySubjectResult): number | undefined {
  if (subject.not_offered) return undefined;
  if (subject.cat_not_applicable) return subject.exam;
  if (subject.cat === undefined && subject.exam === undefined) return undefined;
  return (subject.cat ?? 0) + (subject.exam ?? 0);
}

export function getPrimaryPercentage(subject: PrimarySubjectResult): number | undefined {
  if (subject.not_offered || subject.total == null) return undefined;
  const percentage = subject.cat_not_applicable ? (subject.total / 60) * 100 : Number(subject.total);
  return Number.isFinite(percentage) ? percentage : undefined;
}

export function getPrimaryAverage(subjects: readonly PrimarySubjectResult[]): number | undefined {
  const percentages = subjects.map(getPrimaryPercentage).filter((score) => score !== undefined);
  if (!percentages.length) return undefined;
  return percentages.reduce((sum, score) => sum + score, 0) / percentages.length;
}

export function formatPrimaryTotal(subject: PrimarySubjectResult): string | number {
  if (subject.not_offered) return "N/A";
  if (subject.total == null) return "";
  return subject.cat_not_applicable ? `${subject.total}/60` : subject.total;
}
