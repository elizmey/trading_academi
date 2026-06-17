// @ts-nocheck
import { authService } from '../backend/services/authService.js'
import { dbService } from '../backend/services/dbService.js'
import { courseService } from '../backend/services/courseService.js'

const API = {

  // Auth
  login: (email, password) => authService.login(email, password),
  register: (name, username, email, password) => authService.register(name, username, email, password),
  logout: () => authService.logout(),
  getCurrentUser: () => authService.getCurrentUser(),
  getUserProfile: (userId) => authService.getUserProfile(userId),
  onAuthChange: (cb) => authService.onAuthChange(cb),
  isDemoMode: () => authService.isDemoMode(),

  // Users
  getUsers: () => dbService.getUsers(),
  getRoleCounts: () => dbService.getRoleCounts(),
  updateProfile: (id, data) => dbService.updateProfile(id, data),

  // Lessons
  getLessons: () => dbService.getLessons(),
  getLessonsCount: () => dbService.getLessonsCount(),
  getTeacherLessons: (teacherId) => dbService.getTeacherLessons(teacherId),
  createLesson: (teacherId, title, content, date) => dbService.createLesson(teacherId, title, content, date),
  updateLesson: (id, title, content, date) => dbService.updateLesson(id, title, content, date),
  deleteLesson: (id) => dbService.deleteLesson(id),

  // Tasks
  getTasks: () => dbService.getTasks(),
  getTasksCount: () => dbService.getTasksCount(),
  getTeacherTasks: (teacherId) => dbService.getTeacherTasks(teacherId),
  createTask: (teacherId, title, description, dueDate) => dbService.createTask(teacherId, title, description, dueDate),
  updateTask: (id, title, description, dueDate) => dbService.updateTask(id, title, description, dueDate),
  deleteTask: (id) => dbService.deleteTask(id),

  // Meetings
  getMeetings: () => dbService.getMeetings(),
  getMeetingsCount: () => dbService.getMeetingsCount(),
  getTeacherMeetings: (teacherId) => dbService.getTeacherMeetings(teacherId),
  getNextMeeting: () => dbService.getNextMeeting(),
  createMeeting: (teacherId, title, date, time, link, options) => dbService.createMeeting(teacherId, title, date, time, link, options),
  updateMeeting: (id, title, date, time, link) => dbService.updateMeeting(id, title, date, time, link),
  deleteMeeting: (id) => dbService.deleteMeeting(id),

  // Announcements
  getAnnouncements: (limit) => dbService.getAnnouncements(limit),
  getTeacherAnnouncements: (teacherId) => dbService.getTeacherAnnouncements(teacherId),
  createAnnouncement: (teacherId, content) => dbService.createAnnouncement(teacherId, content),
  deleteAnnouncement: (id) => dbService.deleteAnnouncement(id),

  // Submissions
  getTaskSubmissions: () => dbService.getTaskSubmissions(),
  getStudentSubmissions: (studentId) => dbService.getStudentSubmissions(studentId),
  getAllSubmissionsSummary: () => dbService.getAllSubmissionsSummary(),
  submitTask: (taskId, studentId, content) => dbService.submitTask(taskId, studentId, content),
  updateSubmission: (submissionId, content) => dbService.updateSubmission(submissionId, content),
  gradeSubmission: (submissionId, grade, feedback) => dbService.gradeSubmission(submissionId, grade, feedback),

  // Courses
  getTeacherCourses: (teacherId) => courseService.getTeacherCourses(teacherId),
  getAllCourses: () => courseService.getAllCourses(),
  getCourseById: (courseId) => courseService.getCourseById(courseId),
  createCourse: (teacherId, title, description, imageUrl) => courseService.createCourse(teacherId, title, description, imageUrl),
  updateCourse: (courseId, data) => courseService.updateCourse(courseId, data),
  deleteCourse: (courseId) => courseService.deleteCourse(courseId),
  addLesson: (courseId, title, content, videoUrl) => courseService.addLesson(courseId, title, content, videoUrl),
  updateLessonInCourse: (courseId, lessonId, data) => courseService.updateLesson(courseId, lessonId, data),
  deleteLessonFromCourse: (courseId, lessonId) => courseService.deleteLesson(courseId, lessonId),
  enrollStudent: (courseId, studentId, studentName, studentEmail) => courseService.enrollStudent(courseId, studentId, studentName, studentEmail),
  toggleBlockStudent: (courseId, studentId) => courseService.toggleBlockStudent(courseId, studentId),
  getStudentCourses: (studentId) => courseService.getStudentCourses(studentId),
  addMeetingToCourse: (courseId, title, date, time, platform, link) => courseService.addMeeting(courseId, title, date, time, platform, link),
  deleteMeetingFromCourse: (courseId, meetingId) => courseService.deleteMeeting(courseId, meetingId),
  ensureDemoData: (teacherId, teacherName) => courseService.ensureDemoData(teacherId, teacherName),

  // Progress tracking
  updateLessonProgress: (studentId, courseId, lessonId, completed) => courseService.updateLessonProgress(studentId, courseId, lessonId, completed),
  getCourseProgress: (studentId, courseId) => courseService.getCourseProgress(studentId, courseId),

  // Notifications
  getNotifications: (userId) => {
    const all = getSecureStore('notifications')
    return all.filter(n => n.userId === userId || n.userId === 'all').sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  },
  markNotificationRead: (notificationId) => {
    const all = getSecureStore('notifications')
    const n = all.find(x => x.id === notificationId)
    if (n) n.read = true
    setSecureStore('notifications', all)
  },
  markAllNotificationsRead: (userId) => {
    const all = getSecureStore('notifications')
    all.filter(n => n.userId === userId || n.userId === 'all').forEach(n => { n.read = true })
    setSecureStore('notifications', all)
  },
  getUnreadCount: (userId) => {
    const all = getSecureStore('notifications')
    return all.filter(n => (n.userId === userId || n.userId === 'all') && !n.read).length
  },
}

import { getSecureStore, setSecureStore } from '../utils/crypto.js'
export default API
