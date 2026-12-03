// Handles upcoming list, overdue, and days left
import { MS_PER_DAY, UPCOMING_DAYS } from "./config.js";

export function isOverdue(assignment, now = new Date()) {
  return assignment.status !== "Completed" && new Date(assignment.deadline).getTime() < now.getTime();
}

export function getCounts(assignments, now = new Date()) {
  const counts = { pending: 0, inProgress: 0, overdue: 0 };
  assignments.forEach((assignment) => {
    if (assignment.status === "Pending") counts.pending += 1;
    if (assignment.status === "In Progress") counts.inProgress += 1;
    if (isOverdue(assignment, now)) counts.overdue += 1;
  });
  return counts;
}

export function getRemainingLabel(dateTime, now = new Date()) {
  const target = new Date(dateTime);
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const targetDay = Date.UTC(target.getFullYear(), target.getMonth(), target.getDate());
  const dayDifference = Math.round((targetDay - today) / MS_PER_DAY);
  if (dayDifference <= 0) return "Today";
  if (dayDifference === 1) return "Tomorrow";
  return `In ${dayDifference} days`;
}

export function getUpcomingItems(assignments, exams, now = new Date()) {
  const nowTime = now.getTime();
  const endTime = nowTime + UPCOMING_DAYS * MS_PER_DAY;
  const items = [];

  assignments.forEach((assignment) => {
    if (assignment.status === "Completed") return;
    const dateTime = new Date(assignment.deadline);
    const time = dateTime.getTime();
    if (time >= nowTime && time <= endTime) {
      items.push({
        id: assignment.id,
        type: "Assignment",
        title: assignment.title,
        dateTime,
        remaining: getRemainingLabel(dateTime, now)
      });
    }
  });

  exams.forEach((exam) => {
    const dateTime = new Date(`${exam.examDate}T${exam.examTime}`);
    const time = dateTime.getTime();
    if (time >= nowTime && time <= endTime) {
      items.push({
        id: exam.id,
        type: "Exam",
        title: exam.course,
        dateTime,
        remaining: getRemainingLabel(dateTime, now)
      });
    }
  });

  return items.sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime());
}
