// @ts-nocheck
import API from '../api/index.js'

export const courseService = {
  getAllCourses: () => API.getAllCourses(),
  getCourseById: (courseId) => API.getCourseById(courseId),
  getTeacherCourses: (teacherId) => API.getTeacherCourses(teacherId),
  getStudentCourses: (studentId) => API.getStudentCourses(studentId),
  createCourse: (teacherId, title, description, imageUrl) => API.createCourse(teacherId, title, description, imageUrl),
  updateCourse: (courseId, data) => API.updateCourse(courseId, data),
  deleteCourse: (courseId) => API.deleteCourse(courseId),
  addLesson: (courseId, title, content, videoUrl) => API.addLesson(courseId, title, content, videoUrl),
  updateLesson: (courseId, lessonId, data) => API.updateLessonInCourse(courseId, lessonId, data),
  deleteLesson: (courseId, lessonId) => API.deleteLessonFromCourse(courseId, lessonId),
  enrollStudent: (courseId, studentId, studentName, studentEmail) => API.enrollStudent(courseId, studentId, studentName, studentEmail),
  toggleBlockStudent: (courseId, studentId) => API.toggleBlockStudent(courseId, studentId),
  addMeeting: (courseId, title, date, time, platform, link) => API.addMeetingToCourse(courseId, title, date, time, platform, link),
  deleteMeeting: (courseId, meetingId) => API.deleteMeetingFromCourse(courseId, meetingId),
  updateLessonProgress: (studentId, courseId, lessonId, completed) => API.updateLessonProgress(studentId, courseId, lessonId, completed),
  getCourseProgress: (studentId, courseId) => API.getCourseProgress(studentId, courseId),
}
