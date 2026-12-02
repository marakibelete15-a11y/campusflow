import { STATUSES } from "./config.js";
import { isAssignmentOverdue } from "./assignments.js";

function query(id) { return document.getElementById(id); }

function clearAssignmentErrors() {
  ["title", "course", "description", "deadline", "status"].forEach((field) => {
    const error = query(`error-${field}`);
    if (error) error.textContent = "";
  });
  ["assignment-title", "assignment-course", "assignment-description", "assignment-deadline", "assignment-status"].forEach((id) => {
    query(id)?.classList.remove("has-error");
  });
}

export function showSaveError(message) {
  const element = query("save-error");
  element.textContent = message;
  element.hidden = false;
}

export function clearSaveError() {
  const element = query("save-error");
  element.textContent = "";
  element.hidden = true;
}

export function showSection(name) {
  ["dashboard", "assignments", "exams"].forEach((section) => {
    query(`section-${section}`).hidden = section !== name;
  });
  document.querySelectorAll("nav button[data-section]").forEach((button) => {
    if (button.dataset.section === name) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
}

export function openAssignmentDialog(record = null) {
  const dialog = query("assignment-dialog");
  query("assignment-dialog-title").textContent = record ? "Edit Assignment" : "Add Assignment";
  query("assignment-title").value = record?.title ?? "";
  query("assignment-course").value = record?.course ?? "";
  query("assignment-description").value = record?.description ?? "";
  query("assignment-deadline").value = record?.deadline ?? "";
  query("assignment-status").value = record?.status ?? "Pending";
  query("assignment-form").elements.id.value = record?.id ?? "";
  clearAssignmentErrors();
  dialog.showModal();
}

export function closeAssignmentDialog() {
  if (query("assignment-dialog").open) query("assignment-dialog").close();
}

export function readAssignmentForm() {
  const form = query("assignment-form");
  return {
    id: form.elements.id.value,
    title: form.elements.title.value,
    course: form.elements.course.value,
    description: form.elements.description.value,
    deadline: form.elements.deadline.value,
    status: form.elements.status.value
  };
}

export function showAssignmentErrors(errors) {
  clearAssignmentErrors();
  Object.entries(errors).forEach(([field, message]) => {
    const errorId = field === "status" ? null : `error-${field}`;
    if (errorId) {
      const error = query(errorId);
      if (error) error.textContent = message;
    }
    const inputId = {
      title: "assignment-title", course: "assignment-course", description: "assignment-description",
      deadline: "assignment-deadline", status: "assignment-status"
    }[field];
    if (inputId) query(inputId)?.classList.add("has-error");
  });
}

function statusClass(status) {
  if (status === "In Progress") return "status-in-progress";
  if (status === "Completed") return "status-completed";
  return "status-pending";
}

export function renderAssignments(assignments, filter = "all") {
  const list = query("assignment-list");
  list.replaceChildren();
  const visible = filter === "all" ? assignments : assignments.filter((item) => item.status === filter);
  visible.forEach((assignment) => {
    const fragment = query("tpl-assignment").content.cloneNode(true);
    const row = fragment.querySelector("li");
    row.dataset.id = assignment.id;
    row.querySelector(".item-title").textContent = assignment.title;
    row.querySelector(".item-course").textContent = assignment.course;
    row.querySelector(".item-deadline").textContent = new Date(assignment.deadline).toLocaleString();
    const label = row.querySelector(".item-status-label");
    label.textContent = assignment.status;
    label.className = `badge item-status-label ${statusClass(assignment.status)}`;
    const select = row.querySelector(".item-status-select");
    select.value = assignment.status;
    select.setAttribute("aria-label", `Status for ${assignment.title}`);
    if (assignment.status === "Completed") row.classList.add("is-completed");
    if (isAssignmentOverdue(assignment)) {
      row.classList.add("is-overdue");
      row.querySelector(".badge-overdue").hidden = false;
    }
    row.querySelector(".btn-edit").setAttribute("aria-label", `Edit ${assignment.title}`);
    row.querySelector(".btn-delete").setAttribute("aria-label", `Delete ${assignment.title}`);
    list.append(fragment);
  });
  query("assignment-empty").hidden = visible.length !== 0;
}
