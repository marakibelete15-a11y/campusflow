import { STORAGE_KEYS } from "./config.js";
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
  return readArray(STORAGE_KEYS.assignments).reduce((valid, record) => {
    if (!record || typeof record !== "object") return valid;
    const normalized = normalizeAssignment(record);
    if (typeof record.id !== "string" || !record.id) return valid;
    if (Object.keys(validateAssignment(normalized)).length !== 0) return valid;
    if (!isValidDateTime(normalized.deadline)) return valid;
    valid.push(normalized);
    return valid;
  }, []);
}

export function loadExams() {
  return readArray(STORAGE_KEYS.exams).reduce((valid, record) => {
    if (!record || typeof record !== "object") return valid;
    const normalized = normalizeExam(record);
    if (typeof record.id !== "string" || !record.id) return valid;
    if (Object.keys(validateExam(normalized)).length !== 0) return valid;
    if (!isValidDate(normalized.examDate) || !isValidTime(normalized.examTime)) return valid;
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
