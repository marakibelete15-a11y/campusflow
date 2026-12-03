// Entry point for CampusFlow application
import { createId, STATUSES } from "./config.js";
import { loadAssignments, saveAssignments, loadExams, saveExams } from "./storage.js";
import { validateAssignment, normalizeAssignment, validateExam, normalizeExam } from "./validation.js";
import {
  sortAssignments, addAssignment, updateAssignment, deleteAssignment, setAssignmentStatus
} from "./assignments.js";
import { sortExams, addExam, updateExam, deleteExam } from "./exams.js";
import { getCounts, getUpcomingItems } from "./upcoming.js";
import {
  clearSaveError, closeAssignmentDialog, openAssignmentDialog, readAssignmentForm,
  renderAssignments, showAssignmentErrors, showSaveError, showSection,
  closeExamDialog, openExamDialog, readExamForm, renderExams, showExamErrors,
  renderDashboard
} from "./ui.js";

let assignments = sortAssignments(loadAssignments());
let exams = sortExams(loadExams());
let assignmentFilter = "all";

function persistAssignments() {
  clearSaveError();
  if (!saveAssignments(assignments)) {
    showSaveError("Could not save changes. Storage may be full or disabled; changes remain available until this page is closed.");
  }
}

function persistExams() {
  clearSaveError();
  if (!saveExams(exams)) {
    showSaveError("Could not save changes. Storage may be full or disabled; changes remain available until this page is closed.");
  }
}

function rerenderAssignments() {
  renderAssignments(assignments, assignmentFilter);
}

function rerenderExams() {
  renderExams(exams);
}

function rerenderDashboard() {
  const now = new Date();
  renderDashboard(getUpcomingItems(assignments, exams, now), getCounts(assignments, now));
}

function onAssignmentSubmit(event) {
  event.preventDefault();
  const values = readAssignmentForm();
  const errors = validateAssignment(values);
  if (Object.keys(errors).length) {
    showAssignmentErrors(errors);
    return;
  }
  const record = normalizeAssignment({ ...values, id: values.id || createId() });
  assignments = values.id ? updateAssignment(assignments, record) : addAssignment(assignments, record);
  persistAssignments();
  closeAssignmentDialog();
  rerenderAssignments();
  rerenderDashboard();
}

function onExamSubmit(event) {
  event.preventDefault();
  const values = readExamForm();
  const errors = validateExam(values);
  if (Object.keys(errors).length) {
    showExamErrors(errors);
    return;
  }
  const record = normalizeExam({ ...values, id: values.id || createId() });
  exams = values.id ? updateExam(exams, record) : addExam(exams, record);
  persistExams();
  closeExamDialog();
  rerenderExams();
  rerenderDashboard();
}

function onAssignmentListChange(event) {
  const row = event.target.closest(".assignment-item");
  if (!row) return;
  if (event.target.matches(".item-status-select") && STATUSES.includes(event.target.value)) {
    assignments = setAssignmentStatus(assignments, row.dataset.id, event.target.value);
    persistAssignments();
    rerenderAssignments();
    rerenderDashboard();
  }
}

function onAssignmentListClick(event) {
  const row = event.target.closest(".assignment-item");
  if (!row) return;
  if (event.target.matches(".btn-edit")) {
    const record = assignments.find((item) => item.id === row.dataset.id);
    if (record) openAssignmentDialog(record);
  }
  if (event.target.matches(".btn-delete") && window.confirm("Delete this assignment?")) {
    assignments = deleteAssignment(assignments, row.dataset.id);
    persistAssignments();
    rerenderAssignments();
    rerenderDashboard();
  }
}

function onExamListClick(event) {
  const row = event.target.closest(".exam-item");
  if (!row) return;
  if (event.target.matches(".btn-edit")) {
    const record = exams.find((item) => item.id === row.dataset.id);
    if (record) openExamDialog(record);
  }
  if (event.target.matches(".btn-delete") && window.confirm("Delete this exam?")) {
    exams = deleteExam(exams, row.dataset.id);
    persistExams();
    rerenderExams();
    rerenderDashboard();
  }
}

function wireNavigation() {
  document.querySelectorAll("nav button[data-section]").forEach((button) => {
    button.addEventListener("click", () => showSection(button.dataset.section));
  });
}

function wireAssignments() {
  document.getElementById("btn-add-assignment").addEventListener("click", () => openAssignmentDialog());
  document.getElementById("btn-cancel-assignment").addEventListener("click", closeAssignmentDialog);
  document.getElementById("assignment-form").addEventListener("submit", onAssignmentSubmit);
  document.getElementById("filter-status").addEventListener("change", (event) => {
    assignmentFilter = event.target.value;
    rerenderAssignments();
  });
  document.getElementById("assignment-list").addEventListener("click", onAssignmentListClick);
  document.getElementById("assignment-list").addEventListener("change", onAssignmentListChange);
  document.getElementById("assignment-dialog").addEventListener("cancel", (event) => {
    event.preventDefault();
    closeAssignmentDialog();
  });
  document.getElementById("assignment-dialog").addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeAssignmentDialog();
    }
  });
}

function wireExams() {
  document.getElementById("btn-add-exam").addEventListener("click", () => openExamDialog());
  document.getElementById("btn-cancel-exam").addEventListener("click", closeExamDialog);
  document.getElementById("exam-form").addEventListener("submit", onExamSubmit);
  document.getElementById("exam-list").addEventListener("click", onExamListClick);
  document.getElementById("exam-dialog").addEventListener("cancel", (event) => {
    event.preventDefault();
    closeExamDialog();
  });
  document.getElementById("exam-dialog").addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeExamDialog();
    }
  });
}

function start() {
  wireNavigation();
  wireAssignments();
  wireExams();
  showSection("dashboard");
  rerenderAssignments();
  rerenderExams();
  rerenderDashboard();
  setInterval(rerenderDashboard, 60 * 1000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) rerenderDashboard();
  });
}

start();
