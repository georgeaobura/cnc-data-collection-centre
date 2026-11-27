import type { Entry, Submission } from "./types";
function csvCell(value: unknown) {
  const raw = Array.isArray(value) ? value.join("; ") : String(value ?? "");
  return `"${raw.replaceAll('"', '""')}"`;
}
function download(name: string, content: string, type = "text/csv;charset=utf-8") {
  const blob = new Blob(["\uFEFF", content], { type }); const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url);
}
function flattenEntries(entries: Entry[], section: string, parent: Record<string, string>, rows: Record<string, string>[], path = "") {
  entries.forEach((entry, index) => {
    const here = `${path}${section} ${index + 1}`;
    const values = Object.fromEntries(Object.entries(entry.values).map(([k,v]) => [k, Array.isArray(v) ? v.join("; ") : String(v ?? "")]));
    rows.push({ ...parent, entry_path: here, ...values });
    Object.entries(entry.children).forEach(([childName, childEntries]) => flattenEntries(childEntries, childName, { ...parent, ...values }, rows, `${here} / `));
  });
}
export function exportSubmissions(submissions: Submission[]) {
  if (!submissions.length) return;
  const summary = submissions.map(s => ({
    submission_id: s.id, form: s.formTitle, submitted_at: s.submittedAt, respondent: s.respondent,
    district: s.district, reporting_period: s.period, sync_status: s.syncStatus
  }));
  const headers = Array.from(new Set(summary.flatMap(Object.keys)));
  download("cnc-submission-summary.csv", [headers.join(","), ...summary.map(r => headers.map(h => csvCell((r as Record<string,string>)[h])).join(","))].join("\n"));
  const detail: Record<string,string>[] = [];
  submissions.forEach(s => Object.entries(s.entries).forEach(([section, entries]) => flattenEntries(entries, section, { submission_id: s.id, district: s.district, reporting_period: s.period }, detail)));
  if (detail.length) {
    const cols = Array.from(new Set(detail.flatMap(Object.keys)));
    download("cnc-nested-entries.csv", [cols.join(","), ...detail.map(r => cols.map(c => csvCell(r[c])).join(","))].join("\n"));
  }
}