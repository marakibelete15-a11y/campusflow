// Exam logic for CampusFlow
export function sortExams(exams) {
  return [...exams].sort((a, b) => {
    const aTime = new Date(`${a.examDate}T${a.examTime}`).getTime();
    const bTime = new Date(`${b.examDate}T${b.examTime}`).getTime();
    return aTime - bTime;
  });
}

export function addExam(exams, record) {
  return sortExams([...exams, record]);
}

export function updateExam(exams, record) {
  return sortExams(exams.map((item) => item.id === record.id ? record : item));
}

export function deleteExam(exams, id) {
  return exams.filter((item) => item.id !== id);
}
