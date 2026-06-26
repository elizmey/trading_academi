// @ts-nocheck
import API from '../api/index.js'

export const dbService = {
  getUsers: () => API.getUsers(),
  getRoleCounts: () => API.getRoleCounts(),
  updateProfile: (id, data) => API.updateProfile(id, data),

  getLessons: () => API.getLessons(),
  getLessonsCount: () => API.getLessonsCount(),
  getTeacherLessons: (teacherId) => API.getTeacherLessons(teacherId),
  createLesson: (teacherId, title, content, date) => API.createLesson(teacherId, title, content, date),
  updateLesson: (id, title, content, date) => API.updateLesson(id, title, content, date),
  deleteLesson: (id) => API.deleteLesson(id),

  getTasks: () => API.getTasks(),
  getTasksCount: () => API.getTasksCount(),
  getTeacherTasks: (teacherId) => API.getTeacherTasks(teacherId),
  createTask: (teacherId, title, description, dueDate) => API.createTask(teacherId, title, description, dueDate),
  updateTask: (id, title, description, dueDate) => API.updateTask(id, title, description, dueDate),
  deleteTask: (id) => API.deleteTask(id),

  getMeetings: () => API.getMeetings(),
  getMeetingsCount: () => API.getMeetingsCount(),
  getTeacherMeetings: (teacherId) => API.getTeacherMeetings(teacherId),
  getNextMeeting: () => API.getNextMeeting(),
  createMeeting: (teacherId, title, date, time, link, options) => API.createMeeting(teacherId, title, date, time, link, options),
  updateMeeting: (id, title, date, time, link) => API.updateMeeting(id, title, date, time, link),
  deleteMeeting: (id) => API.deleteMeeting(id),

  getAnnouncements: (limit) => API.getAnnouncements(limit),
  getTeacherAnnouncements: (teacherId) => API.getTeacherAnnouncements(teacherId),
  createAnnouncement: (teacherId, content) => API.createAnnouncement(teacherId, content),
  deleteAnnouncement: (id) => API.deleteAnnouncement(id),

  getTaskSubmissions: (taskId) => API.getTaskSubmissions(taskId),
  getStudentSubmissions: (studentId) => API.getStudentSubmissions(studentId),
  getAllSubmissionsSummary: () => API.getAllSubmissionsSummary(),
  submitTask: (taskId, studentId, content) => API.submitTask(taskId, studentId, content),
  updateSubmission: (submissionId, content) => API.updateSubmission(submissionId, content),
  gradeSubmission: (submissionId, grade, feedback) => API.gradeSubmission(submissionId, grade),
}
