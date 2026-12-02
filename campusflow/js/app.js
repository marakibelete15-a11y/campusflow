// Entry point for CampusFlow application
import { createId, STATUSES } from "./config.js";
import { loadAssignments, saveAssignments, loadExams } from "./storage.js";
import { validateAssignment, normalizeAssignment } from "./validation.js";
import {
  sortAssignments, addAssignment, updateAssignment, deleteAssignment, setAssignmentStatus
} from "./assignments.js";
import {
  clearSaveError, closeAssignmentDialog, openAssignmentDialog, readAssignmentForm,
  renderAssignments, showAssignmentErrors, showSaveError, showSection
} from "./ui.js";

let assignments = sortAssignments(loadAssignments());
let exams = loadExams();
let assignmentFilter = "all";

function persistAssignments() {
  clearSaveError();
  if (!saveAssignments(assignments)) {
    showSaveError("Could not save changes. Storage may be full or disabled; changes remain available until this page is closed.");
  }
}

function rerenderAssignments() {
  renderAssignments(assignments, assignmentFilter);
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
}

function onAssignmentListChange(event) {
  const row = event.target.closest(".assignment-item");
  if (!row) return;
  if (event.target.matches(".item-status-select") && STATUSES.includes(event.target.value)) {
    assignments = setAssignmentStatus(assignments, row.dataset.id, event.target.value);
    persistAssignments();
    rerenderAssignments();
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
}

function start() {
  wireNavigation();
  wireAssignments();
  showSection("dashboard");
  rerenderAssignments();
}

start();
