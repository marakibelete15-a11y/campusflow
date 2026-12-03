import { STATUSES, STORAGE_KEYS } from "./config.js";
import {
  isValidDate,
  isValidDateTime,
  isValidTime,
  normalizeAssignment,
  normalizeExam,
  validateAssignment,
  validateExam
} from "./validation.js";

// Handles all LocalStorage interactions
export {};

function readArray(key) {
  try {
    const raw = globalThis.localStorage.getItem(key);
    if (raw === null) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function loadAssignments() {
  const seenIds = new Set();
  return readArray(STORAGE_KEYS.assignments).reduce((valid, record) => {
    if (!record || typeof record !== "object" || Array.isArray(record)) return valid;
    if (typeof record.id !== "string" || !record.id || seenIds.has(record.id)) return valid;
    if (typeof record.title !== "string" || typeof record.course !== "string" || typeof record.deadline !== "string") return valid;
    if (record.description !== undefined && typeof record.description !== "string") return valid;
    if (typeof record.status !== "string" || !STATUSES.includes(record.status)) return valid;
    const normalized = normalizeAssignment(record);
    if (Object.keys(validateAssignment(normalized)).length !== 0) return valid;
    if (!isValidDateTime(normalized.deadline)) return valid;
    seenIds.add(record.id);
    valid.push(normalized);
    return valid;
  }, []);
}

export function loadExams() {
  const seenIds = new Set();
  return readArray(STORAGE_KEYS.exams).reduce((valid, record) => {
    if (!record || typeof record !== "object" || Array.isArray(record)) return valid;
    if (typeof record.id !== "string" || !record.id || seenIds.has(record.id)) return valid;
    if (typeof record.course !== "string" || typeof record.examDate !== "string" || typeof record.examTime !== "string") return valid;
    if (record.location !== undefined && typeof record.location !== "string") return valid;
    const normalized = normalizeExam(record);
    if (Object.keys(validateExam(normalized)).length !== 0) return valid;
    if (!isValidDate(normalized.examDate) || !isValidTime(normalized.examTime)) return valid;
    seenIds.add(record.id);
    valid.push(normalized);
    return valid;
  }, []);
}

export function saveAssignments(list) {
  try {
    globalThis.localStorage.setItem(STORAGE_KEYS.assignments, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

export function saveExams(list) {
  try {
    globalThis.localStorage.setItem(STORAGE_KEYS.exams, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}
