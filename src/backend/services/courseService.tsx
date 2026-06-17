// @ts-nocheck
import { getSecureStore, setSecureStore } from '../../utils/crypto.js'

const STORAGE_KEY = 'demo_courses'
const PROGRESS_KEY = 'course_progress'
const NOTIF_KEY = 'notifications'

function getAllCourses() {
  return getSecureStore(STORAGE_KEY)
}

function saveAllCourses(courses) {
  setSecureStore(STORAGE_KEY, courses)
}

function getProgressStore() {
  return getSecureStore(PROGRESS_KEY)
}

function saveProgressStore(data) {
  setSecureStore(PROGRESS_KEY, data)
}

function getNotificationsStore() {
  return getSecureStore(NOTIF_KEY)
}

function saveNotificationsStore(data) {
  setSecureStore(NOTIF_KEY, data)
}

function uuid() {
  return crypto.randomUUID()
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateRequired(value, field) {
  if (!value || (typeof value === 'string' && !value.trim())) throw new Error(field + ' es requerido')
}

function validateEmail(email) {
  if (!EMAIL_RE.test(email)) throw new Error('Email inválido')
}

function addNotification(userId, type, title, message, link = null) {
  const all = getNotificationsStore()
  all.unshift({
    id: uuid(),
    userId,
    type,
    title,
    message,
    link,
    read: false,
    createdAt: new Date().toISOString()
  })
  if (all.length > 200) all.length = 200
  saveNotificationsStore(all)
}

export const courseService = {
  async getTeacherCourses(teacherId) {
    try {
      const courses = getAllCourses()
      return courses.filter(c => c.teacherId === teacherId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    } catch (e) { throw new Error('Error al obtener cursos: ' + e.message) }
  },

  async getAllCourses() {
    try {
      return getAllCourses().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    } catch (e) { throw new Error('Error al obtener cursos: ' + e.message) }
  },

  async getCourseById(courseId) {
    try {
      if (!courseId) throw new Error('ID de curso requerido')
      const courses = getAllCourses()
      return courses.find(c => c.id === courseId) || null
    } catch (e) { throw new Error('Error al obtener curso: ' + e.message) }
  },

  async createCourse(teacherId, title, description, imageUrl = '') {
    try {
      validateRequired(teacherId, 'Teacher ID')
      validateRequired(title, 'El título')
      validateRequired(description, 'La descripción')
      const courses = getAllCourses()
      const course = {
        id: uuid(), teacherId, title: title.trim(), description: description.trim(), imageUrl,
        createdAt: new Date().toISOString(), lessons: [], students: [], meetings: []
      }
      courses.push(course)
      saveAllCourses(courses)
      addNotification('all', 'course', 'Nuevo Curso Disponible', `El curso "${title.trim()}" ya está disponible. ¡Inscríbete ahora!`)
      return course
    } catch (e) { throw new Error('Error al crear curso: ' + e.message) }
  },

  async updateCourse(courseId, data) {
    try {
      if (!courseId) throw new Error('ID de curso requerido')
      if (data.title !== undefined) validateRequired(data.title, 'El título')
      if (data.description !== undefined) validateRequired(data.description, 'La descripción')
      const courses = getAllCourses()
      const idx = courses.findIndex(c => c.id === courseId)
      if (idx === -1) throw new Error('Curso no encontrado')
      const clean = { ...data }
      if (clean.title) clean.title = clean.title.trim()
      if (clean.description) clean.description = clean.description.trim()
      courses[idx] = { ...courses[idx], ...clean }
      saveAllCourses(courses)
      return courses[idx]
    } catch (e) { throw new Error('Error al actualizar curso: ' + e.message) }
  },

  async deleteCourse(courseId) {
    try {
      if (!courseId) throw new Error('ID de curso requerido')
      const courses = getAllCourses()
      saveAllCourses(courses.filter(c => c.id !== courseId))
      const progress = getProgressStore()
      saveProgressStore(progress.filter(p => p.courseId !== courseId))
    } catch (e) { throw new Error('Error al eliminar curso: ' + e.message) }
  },

  async addLesson(courseId, title, content, videoUrl = '') {
    try {
      validateRequired(courseId, 'Course ID')
      validateRequired(title, 'El título de la lección')
      validateRequired(content, 'El contenido de la lección')
      const courses = getAllCourses()
      const course = courses.find(c => c.id === courseId)
      if (!course) throw new Error('Curso no encontrado')
      const lesson = { id: uuid(), courseId, title: title.trim(), content: content.trim(), videoUrl, createdAt: new Date().toISOString() }
      course.lessons.push(lesson)
      saveAllCourses(courses)
      course.students.forEach(s => {
        addNotification(s.studentId, 'lesson', 'Nueva Lección', `Se agregó "${title.trim()}" al curso "${course.title}".`)
      })
      return lesson
    } catch (e) { throw new Error('Error al agregar lección: ' + e.message) }
  },

  async updateLesson(courseId, lessonId, data) {
    try {
      validateRequired(courseId, 'Course ID')
      validateRequired(lessonId, 'Lesson ID')
      const courses = getAllCourses()
      const course = courses.find(c => c.id === courseId)
      if (!course) throw new Error('Curso no encontrado')
      const lesson = course.lessons.find(l => l.id === lessonId)
      if (!lesson) throw new Error('Lección no encontrada')
      const clean = { ...data }
      if (clean.title) clean.title = clean.title.trim()
      if (clean.content) clean.content = clean.content.trim()
      Object.assign(lesson, clean)
      saveAllCourses(courses)
      return lesson
    } catch (e) { throw new Error('Error al actualizar lección: ' + e.message) }
  },

  async deleteLesson(courseId, lessonId) {
    try {
      validateRequired(courseId, 'Course ID')
      validateRequired(lessonId, 'Lesson ID')
      const courses = getAllCourses()
      const course = courses.find(c => c.id === courseId)
      if (!course) throw new Error('Curso no encontrado')
      course.lessons = course.lessons.filter(l => l.id !== lessonId)
      saveAllCourses(courses)
      const progress = getProgressStore()
      saveProgressStore(progress.filter(p => p.courseId !== courseId || p.lessonId !== lessonId))
    } catch (e) { throw new Error('Error al eliminar lección: ' + e.message) }
  },

  async enrollStudent(courseId, studentId, studentName, studentEmail) {
    try {
      validateRequired(courseId, 'Course ID')
      validateRequired(studentId, 'Student ID')
      validateRequired(studentName, 'El nombre del estudiante')
      validateEmail(studentEmail)
      const courses = getAllCourses()
      const course = courses.find(c => c.id === courseId)
      if (!course) throw new Error('Curso no encontrado')
      if (course.students.some(s => s.studentId === studentId)) throw new Error('Ya estás inscrito en este curso')
      course.students.push({ studentId, studentName: studentName.trim(), studentEmail, blocked: false, enrolledAt: new Date().toISOString() })
      saveAllCourses(courses)
      addNotification(studentId, 'enrollment', 'Inscripción Exitosa', `Te has inscrito en "${course.title}". ¡Comienza a aprender!`, `/student-courses`)
      return course
    } catch (e) { throw new Error('Error al inscribir estudiante: ' + e.message) }
  },

  async toggleBlockStudent(courseId, studentId) {
    try {
      validateRequired(courseId, 'Course ID')
      validateRequired(studentId, 'Student ID')
      const courses = getAllCourses()
      const course = courses.find(c => c.id === courseId)
      if (!course) throw new Error('Curso no encontrado')
      const student = course.students.find(s => s.studentId === studentId)
      if (!student) throw new Error('Estudiante no encontrado')
      student.blocked = !student.blocked
      saveAllCourses(courses)
      addNotification(studentId, 'alert', student.blocked ? 'Acceso Bloqueado' : 'Acceso Restaurado', student.blocked ? `Has sido bloqueado del curso "${course.title}".` : `Tu acceso a "${course.title}" ha sido restaurado.`)
      return student
    } catch (e) { throw new Error('Error al bloquear estudiante: ' + e.message) }
  },

  async getStudentCourses(studentId) {
    try {
      if (!studentId) throw new Error('Student ID requerido')
      const courses = getAllCourses()
      return courses.filter(c => c.students.some(s => s.studentId === studentId))
    } catch (e) { throw new Error('Error al obtener cursos del estudiante: ' + e.message) }
  },

  async addMeeting(courseId, title, date, time, platform, link) {
    try {
      validateRequired(courseId, 'Course ID')
      validateRequired(title, 'El título de la reunión')
      validateRequired(date, 'La fecha')
      validateRequired(time, 'La hora')
      const courses = getAllCourses()
      const course = courses.find(c => c.id === courseId)
      if (!course) throw new Error('Curso no encontrado')
      const meeting = { id: uuid(), courseId, title: title.trim(), date, time, platform, link, createdAt: new Date().toISOString() }
      if (!course.meetings) course.meetings = []
      course.meetings.push(meeting)
      saveAllCourses(courses)
      course.students.forEach(s => {
        addNotification(s.studentId, 'meeting', 'Nueva Reunión', `Se programó "${title.trim()}" para el curso "${course.title}".`, link)
      })
      return meeting
    } catch (e) { throw new Error('Error al crear reunión: ' + e.message) }
  },

  async deleteMeeting(courseId, meetingId) {
    try {
      validateRequired(courseId, 'Course ID')
      validateRequired(meetingId, 'Meeting ID')
      const courses = getAllCourses()
      const course = courses.find(c => c.id === courseId)
      if (!course) throw new Error('Curso no encontrado')
      if (course.meetings) course.meetings = course.meetings.filter(m => m.id !== meetingId)
      saveAllCourses(courses)
    } catch (e) { throw new Error('Error al eliminar reunión: ' + e.message) }
  },

  async updateLessonProgress(studentId, courseId, lessonId, completed) {
    try {
      const progress = getProgressStore()
      const existing = progress.findIndex(p => p.studentId === studentId && p.courseId === courseId && p.lessonId === lessonId)
      if (existing >= 0) {
        progress[existing].completed = completed
        progress[existing].updatedAt = new Date().toISOString()
      } else {
        progress.push({ studentId, courseId, lessonId, completed, updatedAt: new Date().toISOString() })
      }
      saveProgressStore(progress)
      return true
    } catch (e) { throw new Error('Error al actualizar progreso: ' + e.message) }
  },

  async getCourseProgress(studentId, courseId) {
    try {
      const progress = getProgressStore()
      return progress.filter(p => p.studentId === studentId && p.courseId === courseId)
    } catch (e) { throw new Error('Error al obtener progreso: ' + e.message) }
  },

  async ensureDemoData(teacherId, teacherName) {
    try {
      const courses = getAllCourses()
      if (courses.length > 0) return
      const c1 = await this.createCourse(teacherId, 'Análisis Técnico Avanzado', 'Curso completo de análisis técnico para trading profesional. Aprende patrones, indicadores y estrategias.')
      await this.addLesson(c1.id, 'Introducción al Análisis Técnico', 'En esta lección aprenderemos los fundamentos del análisis técnico, incluyendo soportes, resistencias y tendencias.')
      await this.addLesson(c1.id, 'Indicadores Técnicos', 'Estudio detallado de los principales indicadores: RSI, MACD, Bollinger Bands y medias móviles.')
      await this.enrollStudent(c1.id, 'demo-student', 'Ana Estudiante', 'student@tradingacademy.com')
      const c2 = await this.createCourse(teacherId, 'Gestión de Riesgo', 'Aprende a proteger tu capital con estrategias profesionales de gestión de riesgo.')
      await this.addLesson(c2.id, 'Principios de Gestión de Riesgo', 'Reglas fundamentales para proteger tu capital y maximizar ganancias.')
    } catch (e) { throw new Error('Error al crear datos demo: ' + e.message) }
  }
}
