import type { Submission } from "./types";
const KEY = "cnc-submissions-v1";
export function loadSubmissions(): Submission[] {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]") as Submission[]; } catch { return []; }
}
export function saveSubmission(item: Submission) {
  const all = loadSubmissions(); all.unshift(item); localStorage.setItem(KEY, JSON.stringify(all));
}
export function clearSubmissions() { localStorage.removeItem(KEY); }