export const EXAM_STATUSES = ["DRAFT", "SCHEDULED", "ACTIVE", "CLOSED", "ARCHIVED"];

export function statusLabel(status) {
  const labels = {
    DRAFT: "Draft",
    SCHEDULED: "Scheduled",
    ACTIVE: "Active",
    CLOSED: "Closed",
    ARCHIVED: "Archived",
  };
  return labels[status] || status;
}

// The backend stores times as UTC but sends them without a "Z" (e.g. "2026-11-20T07:25:00").
// Without the Z the browser reads them as local time, so they show 5 hours early in PKT.
export function parseServerDate(value) {
  if (!value) return null;
  const text = String(value);
  const hasZone = /(Z|[+-]\d{2}:?\d{2})$/.test(text);
  const date = new Date(hasZone ? text : `${text}Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDateTime(value) {
  const date = parseServerDate(value);
  if (!date) return "Not set";
  return date.toLocaleString();
}

export function toDateTimeLocal(value) {
  const date = parseServerDate(value);
  if (!date) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function toIsoOrNull(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

export function distributionEntries(distribution) {
  if (!distribution || typeof distribution !== "object") return [];
  return Object.entries(distribution).map(([subjectId, count]) => ({
    subjectId,
    count: String(count),
  }));
}

export function entriesToDistribution(entries) {
  const distribution = {};
  entries.forEach(({ subjectId, count }) => {
    const key = (subjectId || "").trim();
    const parsed = Number(count);
    if (!key || !Number.isFinite(parsed) || parsed < 1) return;
    distribution[key] = parsed;
  });
  return distribution;
}

export function apiErrorMessage(error) {
  if (!error) return "Something went wrong.";
  if (typeof error.message === "string" && error.message) return error.message;
  return "Request failed.";
}
