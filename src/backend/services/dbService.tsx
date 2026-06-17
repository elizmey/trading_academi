// @ts-nocheck
import { supabase } from '../config/supabase.js'
import { authService } from './authService.js'
import { getSecureStore, setSecureStore } from '../../utils/crypto.js'

function getStore(key) {
  return getSecureStore(key)
}
function setStore(key, data) {
  setSecureStore(key, data)
}
function genId() {
  return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
}
function filterByTeacher(items, teacherId) {
  if (!teacherId) return items
  return items.filter(i => i.teacher_id === teacherId)
}

function seedIfEmpty() {
  if (getStore('lessons').length > 0) return
  const teacherId = authService.isDemoMode() ? (authService.getDemoUser()?.id || 'teacher-1') : ''
  const teacherName = 'Prof. Carlos Trader'

  const lessons = [
    { id: genId(), teacher_id: teacherId, title: 'Introducción al Análisis Técnico', content: 'En esta lección aprenderemos los fundamentos del análisis técnico, incluyendo soportes, resistencias y tendencias de mercado. Es la base para convertirte en un trader profesional.', date: new Date().toISOString(), created_at: new Date().toISOString() },
    { id: genId(), teacher_id: teacherId, title: 'Indicadores Técnicos Esenciales', content: 'Estudio detallado de los principales indicadores: RSI, MACD, Bollinger Bands y medias móviles. Aprenderás a interpretarlos y combinarlos para tomar mejores decisiones.', date: new Date(Date.now() + 86400000 * 2).toISOString(), created_at: new Date().toISOString() },
    { id: genId(), teacher_id: teacherId, title: 'Patrones de Velas Japonesas', content: 'Domina los patrones de velas más importantes: doji, martillo, engulfing, estrella fugaz. Reconocerlos en tiempo real te dará ventaja en el mercado.', date: new Date(Date.now() + 86400000 * 5).toISOString(), created_at: new Date().toISOString() }
  ]
  setStore('lessons', lessons)

  const tasks = [
    { id: genId(), teacher_id: teacherId, title: 'Identificar Soportes y Resistencias', description: 'Analiza el gráfico de BTC/USD de las últimas 48 horas. Identifica al menos 3 niveles de soporte y 3 de resistencia. Sube capturas marcando los niveles.', due_date: new Date(Date.now() + 86400000 * 7).toISOString(), created_at: new Date().toISOString() },
    { id: genId(), teacher_id: teacherId, title: 'Calcular Risk/Reward', description: 'Toma 5 setups de trading reales y calcula para cada uno: entrada, stop loss, take profit y relación riesgo/recompensa.', due_date: new Date(Date.now() + 86400000 * 14).toISOString(), created_at: new Date().toISOString() }
  ]
  setStore('tasks', tasks)

  const meetings = [
    { id: genId(), teacher_id: teacherId, title: 'Sesión de Análisis Semanal', date: new Date(Date.now() + 86400000 * 3).toISOString(), time: '18:00', link: 'https://zoom.us/j/9876543210', created_at: new Date().toISOString() },
    { id: genId(), teacher_id: teacherId, title: 'Revisión de Tareas - Grupo A', date: new Date(Date.now() + 86400000 * 5).toISOString(), time: '16:30', link: 'https://meet.google.com/abc-defg-hij', created_at: new Date().toISOString() }
  ]
  setStore('meetings', meetings)

  const announcements = [
    { id: genId(), teacher_id: teacherId, content: 'Bienvenidos al nuevo período. Esta semana empezamos con análisis técnico avanzado. No olviden revisar las tareas asignadas y preparar sus dudas para la sesión en vivo del miércoles.', created_at: new Date().toISOString() },
    { id: genId(), teacher_id: teacherId, content: 'Recordatorio: La próxima semana no habrá sesión en vivo por feriado. Aprovechen para avanzar con las lecciones grabadas y las tareas pendientes.', created_at: new Date(Date.now() - 86400000 * 3).toISOString() }
  ]
  setStore('announcements', announcements)
}

const db = {
  async _exec(fn) {
    if (authService.isDemoMode()) return this._mockResult(fn.name)
    try { return await fn() } catch (e) { throw e }
  },

  _mockResult(methodName) { return [] },

  getUsers() {
    if (authService.isDemoMode()) {
      return [
        { id: 'demo-teacher', name: 'Prof. Carlos Trader', username: 'carlos', email: 'teacher@tradingacademy.com', role: 'teacher' },
        { id: 'demo-student', name: 'Ana Estudiante', username: 'ana', email: 'student@tradingacademy.com', role: 'student' }
      ]
    }
    return supabase.from('profiles').select('*').order('created_at', { ascending: false }).then(r => { if (r.error) throw r.error; return r.data })
  },

  getRoleCounts() {
    if (authService.isDemoMode()) return { total: 3, admin: 1, teacher: 1, student: 1 }
    return supabase.from('profiles').select('role').then(r => {
      if (r.error) throw r.error
      return { total: r.data.length, admin: r.data.filter(u => u.role === 'admin').length, teacher: r.data.filter(u => u.role === 'teacher').length, student: r.data.filter(u => u.role === 'student').length }
    })
  },

  updateProfile(id, profileData) {
    if (authService.isDemoMode()) return Promise.resolve(null)
    return supabase.from('profiles').update(profileData).eq('id', id).then(r => { if (r.error) throw r.error; return r.data })
  },

  async getLessons() {
    if (authService.isDemoMode()) { seedIfEmpty(); return getStore('lessons') }
    const { data, error } = await supabase.from('lessons').select('*, profiles(name)').order('date', { ascending: false })
    if (error) throw error; return data
  },

  async getLessonsCount() {
    if (authService.isDemoMode()) { seedIfEmpty(); return getStore('lessons').length }
    const { count, error } = await supabase.from('lessons').select('*', { count: 'exact', head: true })
    if (error) throw error; return count
  },

  async getTeacherLessons(teacherId) {
    if (authService.isDemoMode()) { seedIfEmpty(); return filterByTeacher(getStore('lessons'), teacherId) }
    const { data, error } = await supabase.from('lessons').select('*').eq('teacher_id', teacherId).order('date', { ascending: false })
    if (error) throw error; return data
  },

  async createLesson(teacherId, title, content, date) {
    if (authService.isDemoMode()) {
      seedIfEmpty()
      const lessons = getStore('lessons')
      const lesson = { id: genId(), teacher_id: teacherId, title, content, date, created_at: new Date().toISOString() }
      lessons.unshift(lesson)
      setStore('lessons', lessons)
      return lesson
    }
    const { data, error } = await supabase.from('lessons').insert({ teacher_id: teacherId, title, content, date })
    if (error) throw error; return data
  },

  async updateLesson(id, title, content, date) {
    if (authService.isDemoMode()) {
      const lessons = getStore('lessons')
      const lesson = lessons.find(l => l.id === id)
      if (lesson) { lesson.title = title; lesson.content = content; lesson.date = date }
      setStore('lessons', lessons)
      return lesson
    }
    const { data, error } = await supabase.from('lessons').update({ title, content, date }).eq('id', id)
    if (error) throw error; return data
  },

  async deleteLesson(id) {
    if (authService.isDemoMode()) {
      setStore('lessons', getStore('lessons').filter(l => l.id !== id))
      return
    }
    const { error } = await supabase.from('lessons').delete().eq('id', id)
    if (error) throw error
  },

  async getTasks() {
    if (authService.isDemoMode()) { seedIfEmpty(); return getStore('tasks') }
    const { data, error } = await supabase.from('tasks').select('*, profiles(name)').order('created_at', { ascending: false })
    if (error) throw error; return data
  },

  async getTasksCount() {
    if (authService.isDemoMode()) { seedIfEmpty(); return getStore('tasks').length }
    const { count, error } = await supabase.from('tasks').select('*', { count: 'exact', head: true })
    if (error) throw error; return count
  },

  async getTeacherTasks(teacherId) {
    if (authService.isDemoMode()) { seedIfEmpty(); return filterByTeacher(getStore('tasks'), teacherId) }
    const { data, error } = await supabase.from('tasks').select('*').eq('teacher_id', teacherId).order('created_at', { ascending: false })
    if (error) throw error; return data
  },

  async createTask(teacherId, title, description, dueDate) {
    if (authService.isDemoMode()) {
      seedIfEmpty()
      const tasks = getStore('tasks')
      const task = { id: genId(), teacher_id: teacherId, title, description, due_date: dueDate, created_at: new Date().toISOString() }
      tasks.unshift(task)
      setStore('tasks', tasks)
      return task
    }
    const { data, error } = await supabase.from('tasks').insert({ teacher_id: teacherId, title, description, due_date: dueDate })
    if (error) throw error; return data
  },

  async updateTask(id, title, description, dueDate) {
    if (authService.isDemoMode()) {
      const tasks = getStore('tasks')
      const task = tasks.find(t => t.id === id)
      if (task) { task.title = title; task.description = description; task.due_date = dueDate }
      setStore('tasks', tasks)
      return task
    }
    const { data, error } = await supabase.from('tasks').update({ title, description, due_date: dueDate }).eq('id', id)
    if (error) throw error; return data
  },

  async deleteTask(id) {
    if (authService.isDemoMode()) {
      setStore('tasks', getStore('tasks').filter(t => t.id !== id))
      return
    }
    const { error } = await supabase.from('tasks').delete().eq('id', id)
    if (error) throw error
  },

  async getMeetings() {
    if (authService.isDemoMode()) { seedIfEmpty(); return getStore('meetings') }
    const { data, error } = await supabase.from('meetings').select('*, profiles(name)').order('date', { ascending: true })
    if (error) throw error; return data
  },

  async getMeetingsCount() {
    if (authService.isDemoMode()) { seedIfEmpty(); return getStore('meetings').length }
    const { count, error } = await supabase.from('meetings').select('*', { count: 'exact', head: true })
    if (error) throw error; return count
  },

  async getTeacherMeetings(teacherId) {
    if (authService.isDemoMode()) { seedIfEmpty(); return filterByTeacher(getStore('meetings'), teacherId) }
    const { data, error } = await supabase.from('meetings').select('*').eq('teacher_id', teacherId).order('date', { ascending: true })
    if (error) throw error; return data
  },

  async getNextMeeting() {
    if (authService.isDemoMode()) { seedIfEmpty(); const ms = getStore('meetings'); return ms.length > 0 ? ms[0] : null }
    const { data, error } = await supabase.from('meetings').select('*').gt('date', new Date().toISOString()).order('date', { ascending: true }).limit(1)
    if (error) throw error; return data[0] || null
  },

  async createMeeting(teacherId, title, date, time, link, options = {}) {
    const { isLiveClass, platform } = options
    if (authService.isDemoMode()) {
      seedIfEmpty()
      const meetings = getStore('meetings')
      const meeting = { id: genId(), teacher_id: teacherId, title, date, time, link: link || null, isLiveClass: isLiveClass || false, platform: platform || null, created_at: new Date().toISOString() }
      meetings.push(meeting)
      setStore('meetings', meetings)
      return meeting
    }
    const { data, error } = await supabase.from('meetings').insert({ teacher_id: teacherId, title, date, time, link: link || null, is_live_class: isLiveClass || false, platform: platform || null })
    if (error) throw error; return data
  },

  async updateMeeting(id, title, date, time, link) {
    if (authService.isDemoMode()) {
      const meetings = getStore('meetings')
      const meeting = meetings.find(m => m.id === id)
      if (meeting) { meeting.title = title; meeting.date = date; meeting.time = time; meeting.link = link }
      setStore('meetings', meetings)
      return meeting
    }
    const { data, error } = await supabase.from('meetings').update({ title, date, time, link: link || null }).eq('id', id)
    if (error) throw error; return data
  },

  async deleteMeeting(id) {
    if (authService.isDemoMode()) {
      setStore('meetings', getStore('meetings').filter(m => m.id !== id))
      return
    }
    const { error } = await supabase.from('meetings').delete().eq('id', id)
    if (error) throw error
  },

  async getAnnouncements(limit = null) {
    if (authService.isDemoMode()) { seedIfEmpty(); const a = getStore('announcements'); return limit ? a.slice(0, limit) : a }
    let query = supabase.from('announcements').select('*, profiles(name)').order('created_at', { ascending: false })
    if (limit) query = query.limit(limit)
    const { data, error } = await query
    if (error) throw error; return data
  },

  async getTeacherAnnouncements(teacherId) {
    if (authService.isDemoMode()) { seedIfEmpty(); return filterByTeacher(getStore('announcements'), teacherId) }
    const { data, error } = await supabase.from('announcements').select('*').eq('teacher_id', teacherId).order('created_at', { ascending: false })
    if (error) throw error; return data
  },

  async createAnnouncement(teacherId, content) {
    if (authService.isDemoMode()) {
      seedIfEmpty()
      const announcements = getStore('announcements')
      const a = { id: genId(), teacher_id: teacherId, content, created_at: new Date().toISOString() }
      announcements.unshift(a)
      setStore('announcements', announcements)
      return a
    }
    const { data, error } = await supabase.from('announcements').insert({ teacher_id: teacherId, content })
    if (error) throw error; return data
  },

  async deleteAnnouncement(id) {
    if (authService.isDemoMode()) {
      setStore('announcements', getStore('announcements').filter(a => a.id !== id))
      return
    }
    const { error } = await supabase.from('announcements').delete().eq('id', id)
    if (error) throw error
  },

  async getTaskSubmissions(taskId) {
    if (authService.isDemoMode()) {
      const subs = getStore('submissions')
      return subs.filter(s => s.task_id === taskId)
    }
    const { data, error } = await supabase.from('submissions').select('*, profiles(name)').eq('task_id', taskId)
    if (error) throw error; return data
  },

  async getStudentSubmissions(studentId) {
    if (authService.isDemoMode()) {
      return getStore('submissions').filter(s => s.student_id === studentId)
    }
    const { data, error } = await supabase.from('submissions').select('*').eq('student_id', studentId)
    if (error) throw error; return data
  },

  async getAllSubmissionsSummary() {
    if (authService.isDemoMode()) {
      return getStore('submissions').map(s => ({ id: s.id, task_id: s.task_id, grade: s.grade }))
    }
    const { data, error } = await supabase.from('submissions').select('id, task_id, grade')
    if (error) throw error; return data
  },

  async submitTask(taskId, studentId, content) {
    if (authService.isDemoMode()) {
      const subs = getStore('submissions')
      const existing = subs.findIndex(s => s.task_id === taskId && s.student_id === studentId)
      const sub = { id: genId(), task_id: taskId, student_id: studentId, content, submitted_at: new Date().toISOString(), grade: null }
      if (existing >= 0) { sub.id = subs[existing].id; subs[existing] = sub }
      else { subs.push(sub) }
      setStore('submissions', subs)
      return sub
    }
    const { data, error } = await supabase.from('submissions').upsert({ task_id: taskId, student_id: studentId, content, submitted_at: new Date().toISOString() })
    if (error) throw error; return data
  },

  async updateSubmission(id, content) {
    if (authService.isDemoMode()) {
      const subs = getStore('submissions')
      const sub = subs.find(s => s.id === id)
      if (sub) { sub.content = content; sub.submitted_at = new Date().toISOString() }
      setStore('submissions', subs)
      return sub
    }
    const { data, error } = await supabase.from('submissions').update({ content, submitted_at: new Date().toISOString() }).eq('id', id)
    if (error) throw error; return data
  },

  async gradeSubmission(subId, grade) {
    if (authService.isDemoMode()) {
      const subs = getStore('submissions')
      const sub = subs.find(s => s.id === subId)
      if (sub) sub.grade = grade
      setStore('submissions', subs)
      return sub
    }
    const { data, error } = await supabase.from('submissions').update({ grade }).eq('id', subId)
    if (error) throw error; return data
  }
}

export const dbService = db
