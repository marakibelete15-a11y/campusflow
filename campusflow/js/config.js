// App-wide constants for CampusFlow
export const STORAGE_KEYS = Object.freeze({
  assignments: "campusflow_assignments",
  exams: "campusflow_exams"
});

export const STATUSES = Object.freeze(["Pending", "In Progress", "Completed"]);
export const UPCOMING_DAYS = 7;
export const MS_PER_DAY = 24 * 60 * 60 * 1000;

export const FIELD_LIMITS = Object.freeze({
  title: 100,
  description: 500,
  course: 50,
  location: 100
});

export function createId() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }
  const random = Math.random().toString(36).slice(2);
  return `${Date.now()}-${random}-${Math.random().toString(36).slice(2)}`;
}
