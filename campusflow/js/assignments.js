// Assignment logic for CampusFlow
export {};

export function sortAssignments(assignments) {
  return [...assignments].sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());
}

export function addAssignment(assignments, record) {
  return sortAssignments([...assignments, record]);
}

export function updateAssignment(assignments, record) {
  return sortAssignments(assignments.map((item) => item.id === record.id ? record : item));
}

export function deleteAssignment(assignments, id) {
  return assignments.filter((item) => item.id !== id);
}

export function setAssignmentStatus(assignments, id, status) {
  return assignments.map((item) => item.id === id ? { ...item, status } : item);
}

export function isAssignmentOverdue(assignment, now = new Date()) {
  return assignment.status !== "Completed" && new Date(assignment.deadline).getTime() < now.getTime();
}
