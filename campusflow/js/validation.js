import { FIELD_LIMITS, STATUSES } from "./config.js";

// Input validation for CampusFlow
export function trimText(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function isValidDateTime(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return false;
  const [datePart, timePart] = value.split("T");
  if (!isValidDate(datePart) || !isValidTime(timePart)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime());
}

export function isValidDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

export function isValidTime(value) {
  return typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function validateAssignment(values) {
  const errors = {};
  const title = trimText(values.title);
  const course = trimText(values.course);
  const description = trimText(values.description);
  const deadline = trimText(values.deadline);
  const status = trimText(values.status) || "Pending";

  if (!title) errors.title = "Title is required.";
  else if (title.length > FIELD_LIMITS.title) errors.title = "Title must be 100 characters or fewer.";

  if (!course) errors.course = "Course is required.";
  else if (course.length > FIELD_LIMITS.course) errors.course = "Course must be 50 characters or fewer.";

  if (description.length > FIELD_LIMITS.description) errors.description = "Description must be 500 characters or fewer.";
  if (!deadline) errors.deadline = "Deadline is required.";
  else if (!isValidDateTime(deadline)) errors.deadline = "Deadline must be a valid date and time.";
  if (!STATUSES.includes(status)) errors.status = "Status must be Pending, In Progress, or Completed.";
  return errors;
}

export function validateExam(values) {
  const errors = {};
  const course = trimText(values.course);
  const examDate = trimText(values.examDate);
  const examTime = trimText(values.examTime);
  const location = trimText(values.location);

  if (!course) errors.course = "Course is required.";
  else if (course.length > FIELD_LIMITS.course) errors.course = "Course must be 50 characters or fewer.";

  if (!examDate) errors.examDate = "Exam date is required.";
  else if (!isValidDate(examDate)) errors.examDate = "Exam date must be a valid date.";

  if (!examTime) errors.examTime = "Exam time is required.";
  else if (!isValidTime(examTime)) errors.examTime = "Exam time must be a valid time.";

  if (location.length > FIELD_LIMITS.location) errors.location = "Location must be 100 characters or fewer.";
  return errors;
}

export function normalizeAssignment(values) {
  return {
    id: typeof values.id === "string" ? values.id : "",
    title: trimText(values.title),
    description: trimText(values.description),
    course: trimText(values.course),
    deadline: trimText(values.deadline),
    status: STATUSES.includes(values.status) ? values.status : "Pending"
  };
}

export function normalizeExam(values) {
  return {
    id: typeof values.id === "string" ? values.id : "",
    course: trimText(values.course),
    examDate: trimText(values.examDate),
    examTime: trimText(values.examTime),
    location: trimText(values.location)
  };
}
