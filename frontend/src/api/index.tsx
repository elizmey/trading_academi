// @ts-nocheck
const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:3008') + '/api'

let _currentUser = null
let _currentProfile = null
const CURRENT_USER_KEY = 'ta_user'

async function request(method, path, body = null) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' },
  }
  const token = localStorage.getItem('ta_token')
  if (token) opts.headers['Authorization'] = 'Bearer ' + token
  if (body) opts.body = JSON.stringify(body)

  const res = await fetch(BASE + path, opts)
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Error en la solicitud')
  return data
}

const API = {
  // --- Auth ---
  async login(email, password) {
    const data = await request('POST', '/auth/login', { email, password })
    localStorage.setItem('ta_token', data.token)
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(data.user))
    _currentUser = data.user
    _currentProfile = data.user
    return data.user
  },

  async register(name, username, email, password) {
    const data = await request('POST', '/auth/register', { name, username, email, password })
    localStorage.setItem('ta_token', data.token)
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(data.user))
    _currentUser = data.user
    _currentProfile = data.user
    return data.user
  },

  async logout() {
    try { await request('POST', '/auth/logout') } catch {}
    localStorage.removeItem('ta_token')
    localStorage.removeItem(CURRENT_USER_KEY)
    _currentUser = null
    _currentProfile = null
  },

  async getCurrentUser() {
    if (_currentUser) return _currentUser
    const cached = localStorage.getItem(CURRENT_USER_KEY)
    if (cached) {
      try {
        const parsed = JSON.parse(cached)
        if (parsed?.id && parsed?.role) {
          _currentUser = parsed
          _currentProfile = parsed
          return parsed
        }
      } catch {}
    }
    const token = localStorage.getItem('ta_token')
    if (!token) return null
    try {
      const user = await request('GET', '/auth/me')
      _currentUser = user
      _currentProfile = user
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
      return user
    } catch {
      localStorage.removeItem('ta_token')
      localStorage.removeItem(CURRENT_USER_KEY)
      return null
    }
  },

  async getUserProfile(userId) {
    if (_currentProfile && _currentProfile.id === userId) return _currentProfile
    const user = await this.getCurrentUser()
    return user
  },

  onAuthChange(cb) {
    // Polling-based listener for simplicity
    const check = async () => {
      const user = await this.getCurrentUser()
      cb(user ? 'SIGNED_IN' : 'SIGNED_OUT')
    }
    window.addEventListener('storage', (e) => {
      if (e.key === 'ta_token') check()
    })
    return { data: { subscription: { unsubscribe: () => {} } } }
  },

  isDemoMode() {
    return !!localStorage.getItem('ta_token')
  },

  async signInWithGoogle() {
    const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'

    if (!isLocalhost) {
      // En produccion, intenta OAuth real via Supabase
      const config = await request('GET', '/auth/supabase-config')
      if (config.configured) {
        const { createClient } = await import('@supabase/supabase-js')
        const supabase = createClient(config.supabaseUrl, config.supabaseAnonKey)
        const { error } = await supabase.auth.signInWithOAuth({ provider: 'google' })
        if (error) throw error
        return
      }
    }

    // En localhost o sin Supabase — mock flow: pide email, crea usuario local
    const email = prompt('Ingresa tu correo electrónico para registrarte con Google:')
    if (!email) throw new Error('Registro cancelado')

    const name = email.split('@')[0]
    const username = name.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase() + '_' + Date.now().toString(36)
    const password = 'Google_' + Date.now()

    const data = await request('POST', '/auth/register', { name, username, email, password })
    localStorage.setItem('ta_token', data.token)
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(data.user))
    _currentUser = data.user
    _currentProfile = data.user
    return data.user
  },

  // --- Users ---
  getUsers: () => request('GET', '/users'),
  getRoleCounts: () => request('GET', '/users/counts'),
  updateProfile: (id, data) => request('PUT', '/users/profile', data),

  // --- Lessons ---
  getLessons: () => request('GET', '/lessons'),
  getLessonsCount: () => request('GET', '/lessons/count'),
  getTeacherLessons: () => request('GET', '/lessons/teacher'),
  createLesson: (teacherId, title, content, date) => request('POST', '/lessons', { title, content, date }),
  updateLesson: (id, title, content, date) => request('PUT', '/lessons/' + id, { title, content, date }),
  deleteLesson: (id) => request('DELETE', '/lessons/' + id),

  // --- Tasks ---
  getTasks: () => request('GET', '/tasks'),
  getTasksCount: () => request('GET', '/tasks/count'),
  getTeacherTasks: () => request('GET', '/tasks/teacher'),
  createTask: (teacherId, title, description, dueDate) => request('POST', '/tasks', { title, description, due_date: dueDate }),
  updateTask: (id, title, description, dueDate) => request('PUT', '/tasks/' + id, { title, description, due_date: dueDate }),
  deleteTask: (id) => request('DELETE', '/tasks/' + id),

  // --- Meetings ---
  getMeetings: () => request('GET', '/meetings'),
  getMeetingsCount: () => request('GET', '/meetings/count'),
  getTeacherMeetings: () => request('GET', '/meetings/teacher'),
  getNextMeeting: () => request('GET', '/meetings/next'),
  createMeeting: (teacherId, title, date, time, link, options) =>
    request('POST', '/meetings', { title, date, time, link, isLiveClass: options?.isLiveClass, platform: options?.platform }),
  updateMeeting: (id, title, date, time, link) => request('PUT', '/meetings/' + id, { title, date, time, link }),
  deleteMeeting: (id) => request('DELETE', '/meetings/' + id),

  // --- Announcements ---
  getAnnouncements: (limit) => request('GET', '/announcements?limit=' + (limit || '')),
  getTeacherAnnouncements: () => request('GET', '/announcements/teacher'),
  createAnnouncement: (teacherId, content) => request('POST', '/announcements', { content }),
  deleteAnnouncement: (id) => request('DELETE', '/announcements/' + id),

  // --- Submissions ---
  getTaskSubmissions: (taskId) => request('GET', '/submissions/task/' + taskId),
  getStudentSubmissions: (studentId) => request('GET', '/submissions/student/' + studentId),
  getAllSubmissionsSummary: () => request('GET', '/submissions/summary'),
  submitTask: (taskId, studentId, content) => request('POST', '/submissions', { task_id: taskId, content }),
  updateSubmission: (submissionId, content) => request('PUT', '/submissions/' + submissionId + '/grade', { content }),
  gradeSubmission: (submissionId, grade) => request('PUT', '/submissions/' + submissionId + '/grade', { grade }),

  // --- Courses ---
  getTeacherCourses: () => request('GET', '/courses/teacher'),
  getAllCourses: () => request('GET', '/courses'),
  getCourseById: (courseId) => request('GET', '/courses/' + courseId),
  createCourse: (teacherId, title, description, imageUrl) => request('POST', '/courses', { title, description, image_url: imageUrl }),
  updateCourse: (courseId, data) => request('PUT', '/courses/' + courseId, data),
  deleteCourse: (courseId) => request('DELETE', '/courses/' + courseId),
  addLesson: (courseId, title, content, videoUrl) => request('POST', '/courses/' + courseId + '/lessons', { title, content, video_url: videoUrl }),
  updateLessonInCourse: (courseId, lessonId, data) => request('PUT', '/courses/' + courseId + '/lessons/' + lessonId, data),
  deleteLessonFromCourse: (courseId, lessonId) => request('DELETE', '/courses/' + courseId + '/lessons/' + lessonId),
  enrollStudent: (courseId, studentId, studentName, studentEmail) => request('POST', '/courses/' + courseId + '/enroll'),
  toggleBlockStudent: (courseId, studentId) => request('POST', '/courses/' + courseId + '/toggle-block/' + studentId),
  getStudentCourses: (studentId) => request('GET', '/courses/student/' + studentId),
  addMeetingToCourse: (courseId, title, date, time, platform, link) =>
    request('POST', '/courses/' + courseId + '/meetings', { title, date, time, platform, link }),
  deleteMeetingFromCourse: (courseId, meetingId) => request('DELETE', '/courses/' + courseId + '/meetings/' + meetingId),

  // --- Progress ---
  updateLessonProgress: (studentId, courseId, lessonId, completed) =>
    request('PUT', '/progress/' + courseId + '/' + lessonId, { completed }),
  getCourseProgress: (studentId, courseId) => request('GET', '/progress/' + courseId),

  // --- Notifications ---
  getNotifications: () => request('GET', '/notifications'),
  markNotificationRead: (notificationId) => request('PUT', '/notifications/' + notificationId + '/read'),
  markAllNotificationsRead: (userId) => request('PUT', '/notifications/read-all'),
  getUnreadCount: (userId) => request('GET', '/notifications/unread-count'),
}

export default API
