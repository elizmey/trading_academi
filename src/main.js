// Theme init
;(function() {
  const t = localStorage.getItem('app_theme') || 'dark'
  if (t === 'light') document.documentElement.setAttribute('data-theme', 'light')
})()

import { authService } from './backend/services/authService.js'
import { buildSidebar } from './frontend/components/sidebar.js'
import { initModal } from './frontend/components/modal.js'
import { showToast } from './frontend/components/toast.js'

import { renderAdminDashboard } from './frontend/pages/admin/adminDashboard.js'
import { renderAdminUsers } from './frontend/pages/admin/adminUsers.js'
import { renderAdminLessons } from './frontend/pages/admin/adminLessons.js'
import { renderAdminTasks } from './frontend/pages/admin/adminTasks.js'
import { renderAdminMeetings } from './frontend/pages/admin/adminMeetings.js'
import { renderAdminProfile } from './frontend/pages/admin/adminProfile.js'
import { renderAdminSettings } from './frontend/pages/admin/adminSettings.js'

import { renderTeacherDashboard } from './frontend/pages/teacher/teacherDashboard.js'
import { renderTeacherLessons } from './frontend/pages/teacher/teacherLessons.js'
import { renderTeacherTasks } from './frontend/pages/teacher/teacherTasks.js'
import { renderTeacherMeetings } from './frontend/pages/teacher/teacherMeetings.js'
import { renderTeacherAnnouncements } from './frontend/pages/teacher/teacherAnnouncements.js'
import { renderTeacherStudents } from './frontend/pages/teacher/teacherStudents.js'
import { renderTeacherProfile } from './frontend/pages/teacher/teacherProfile.js'
import { renderTeacherSettings } from './frontend/pages/teacher/teacherSettings.js'

import { renderStudentDashboard } from './frontend/pages/student/studentDashboard.js'
import { renderStudentLessons } from './frontend/pages/student/studentLessons.js'
import { renderStudentTasks } from './frontend/pages/student/studentTasks.js'
import { renderStudentMeetings } from './frontend/pages/student/studentMeetings.js'
import { renderStudentAnnouncements } from './frontend/pages/student/studentAnnouncements.js'
import { renderStudentProfile } from './frontend/pages/student/studentProfile.js'
import { renderStudentSettings } from './frontend/pages/student/studentSettings.js'

import { renderAdminCourses } from './frontend/pages/admin/adminCourses.js'
import { renderTeacherCourses } from './frontend/pages/teacher/teacherCourses.js'
import { showCreateCourseModal } from './frontend/pages/teacher/teacherCreateCourse.js'
import { renderStudentCourses } from './frontend/pages/student/studentCourses.js'
import { renderStudentMyCourses } from './frontend/pages/student/studentMyCourses.js'
import { courseService } from './backend/services/courseService.js'

let currentUser = null
let userProfile = null

const loginPage = document.getElementById('loginPage')
const registerPage = document.getElementById('registerPage')
const app = document.getElementById('app')
const sidebarName = document.getElementById('sidebarName')
const sidebarRole = document.getElementById('sidebarRole')
const sidebarAvatar = document.getElementById('sidebarAvatar')
const pageTitle = document.getElementById('pageTitle')
const mainContent = document.getElementById('mainContent')
const headerActions = document.getElementById('headerActions')

const loginForm = document.getElementById('loginForm')
const registerForm = document.getElementById('registerForm')
const sidebarToggleBtn = document.getElementById('sidebarToggleBtn')
const sidebarCloseBtn = document.getElementById('sidebarCloseBtn')
const sidebar = document.getElementById('sidebar')

const linkToRegister = document.getElementById('linkToRegister')
const linkToLogin = document.getElementById('linkToLogin')

function toggleSidebar() {
  sidebar.classList.toggle('open')
}
sidebarToggleBtn.addEventListener('click', toggleSidebar)
sidebarCloseBtn.addEventListener('click', toggleSidebar)

function router() {
  const path = window.location.pathname
  loginPage.style.display = 'none'
  registerPage.style.display = 'none'
  app.classList.remove('active')

  if (currentUser) {
    renderApp()
  } else {
    if (path === '/register') {
      registerPage.style.display = 'flex'
    } else {
      loginPage.style.display = 'flex'
      if (path !== '/login' && path !== '/') {
        history.pushState(null, '', '/login')
      }
    }
  }
}

function navigateTo(url) {
  history.pushState(null, '', url)
  router()
}

linkToRegister.addEventListener('click', (e) => {
  e.preventDefault()
  navigateTo('/register')
})

linkToLogin.addEventListener('click', (e) => {
  e.preventDefault()
  navigateTo('/login')
})

window.addEventListener('popstate', router)

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault()
  const email = document.getElementById('loginEmail').value.trim()
  const pass = document.getElementById('loginPass').value.trim()
  try {
    await authService.login(email, pass)
    showToast('Inicio de sesión exitoso', 'success')
    await checkUserSession()
  } catch (err) {
    showToast(err.message || 'Error al iniciar sesión', 'error')
  }
})

// Password strength calculator
function calcPassStrength(pass) {
  let score = 0
  if (pass.length >= 6) score += 20
  if (pass.length >= 10) score += 20
  if (/[a-z]/.test(pass) && /[A-Z]/.test(pass)) score += 20
  if (/\d/.test(pass)) score += 20
  if (/[^a-zA-Z0-9]/.test(pass)) score += 20
  return score
}

// Live password strength
document.getElementById('regPass').addEventListener('input', function() {
  const score = calcPassStrength(this.value)
  const fill = document.getElementById('passStrengthFill')
  const text = document.getElementById('passStrengthText')
  fill.style.width = score + '%'
  if (score === 0) { fill.style.background = 'transparent'; text.textContent = '' }
  else if (score < 40) { fill.style.background = 'var(--color-error)'; text.textContent = 'Débil'; text.style.color = 'var(--color-error)' }
  else if (score < 60) { fill.style.background = '#e67e22'; text.textContent = 'Media'; text.style.color = '#e67e22' }
  else if (score < 80) { fill.style.background = '#f1c40f'; text.textContent = 'Buena'; text.style.color = '#f1c40f' }
  else { fill.style.background = 'var(--color-success)'; text.textContent = 'Fuerte'; text.style.color = 'var(--color-success)' }
})

// Toggle password visibility
function togglePassVis(inputId, btnId) {
  const input = document.getElementById(inputId)
  const btn = document.getElementById(btnId)
  if (!input || !btn) return
  btn.addEventListener('click', () => {
    const isPass = input.type === 'password'
    input.type = isPass ? 'text' : 'password'
    btn.innerHTML = isPass
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
  })
}
togglePassVis('regPass', 'regPassToggle')
togglePassVis('regConfirmPass', 'regConfirmToggle')

registerForm.addEventListener('submit', async (e) => {
  e.preventDefault()
  const name = document.getElementById('regName').value.trim()
  const username = document.getElementById('regUsername').value.trim()
  const email = document.getElementById('regEmail').value.trim()
  const password = document.getElementById('regPass').value
  const confirmPass = document.getElementById('regConfirmPass').value

  if (!name) return showToast('Ingresa tu nombre completo', 'error')
  if (!username || username.length < 3) return showToast('El usuario debe tener al menos 3 caracteres', 'error')
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showToast('Ingresa un correo válido', 'error')
  if (password.length < 6) return showToast('La contraseña debe tener al menos 6 caracteres', 'error')
  if (password !== confirmPass) return showToast('Las contraseñas no coinciden', 'error')
  if (calcPassStrength(password) < 40) return showToast('La contraseña es demasiado débil', 'error')

  try {
    await authService.register(name, username, email, password)
    showToast('Registro completo. Revisa tu email o inicia sesión.', 'success')
    navigateTo('/login')
  } catch (err) {
    showToast(err.message || 'Error al registrarse', 'error')
  }
})

sidebar.addEventListener('click', async (e) => {
  const btn = e.target.closest('#logoutBtn, .btn-logout')
  if (!btn) return
  try {
    await authService.logout()
    currentUser = null
    userProfile = null
    navigateTo('/login')
    showToast('Sesión cerrada', 'success')
  } catch (err) {
    showToast(err.message, 'error')
  }
})

async function checkUserSession() {
  try {
    const user = await authService.getCurrentUser()
    if (user) {
      currentUser = user
      const profile = await authService.getUserProfile(user.id)
      userProfile = profile
      router()
    } else {
      currentUser = null
      userProfile = null
      router()
    }
  } catch (err) {
    currentUser = null
    userProfile = null
    router()
  }
}

function renderApp() {
  loginPage.style.display = 'none'
  registerPage.style.display = 'none'
  app.classList.add('active')

  sidebarName.textContent = userProfile.name
  const roleLabels = { admin: 'Admin', teacher: 'Profesor', student: 'Estudiante' }
  sidebarRole.textContent = roleLabels[userProfile.role] || userProfile.role
  sidebarRole.className = `badge badge-${userProfile.role}`
  sidebarAvatar.textContent = userProfile.name.charAt(0).toUpperCase()

  buildSidebar(userProfile, navigate, () => { sidebar.classList.remove('open') })
  navigate(`${userProfile.role}-dashboard`)
}

function navigate(view) {
  const prettyTitle = view.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  pageTitle.textContent = prettyTitle
  headerActions.innerHTML = ''

  switch (view) {
    case 'admin-dashboard': renderAdminDashboard(mainContent); break
    case 'admin-users': renderAdminUsers(mainContent); break
    case 'admin-courses': renderAdminCourses(mainContent); break
    case 'admin-lessons': renderAdminLessons(mainContent); break
    case 'admin-tasks': renderAdminTasks(mainContent); break
    case 'admin-meetings': renderAdminMeetings(mainContent); break
    case 'admin-profile': renderAdminProfile(mainContent, userProfile); break
    case 'admin-settings': renderAdminSettings(mainContent); break

    case 'teacher-dashboard': renderTeacherDashboard(mainContent, userProfile); break
    case 'teacher-courses':
      courseService.ensureDemoData(userProfile.id, userProfile.name)
      renderTeacherCourses(mainContent, headerActions, userProfile)
      break
    case 'teacher-courses-new':
      courseService.ensureDemoData(userProfile.id, userProfile.name)
      renderTeacherCourses(mainContent, headerActions, userProfile)
      setTimeout(() => showCreateCourseModal(userProfile), 50)
      break
    case 'teacher-lessons': renderTeacherLessons(mainContent, headerActions, userProfile); break
    case 'teacher-tasks': renderTeacherTasks(mainContent, headerActions, userProfile); break
    case 'teacher-meetings': renderTeacherMeetings(mainContent, headerActions, userProfile); break
    case 'teacher-announcements': renderTeacherAnnouncements(mainContent, headerActions, userProfile); break
    case 'teacher-students': renderTeacherStudents(mainContent); break
    case 'teacher-profile': renderTeacherProfile(mainContent, userProfile); break
    case 'teacher-settings': renderTeacherSettings(mainContent, userProfile); break

    case 'student-dashboard': renderStudentDashboard(mainContent, userProfile); break
    case 'student-courses': renderStudentCourses(mainContent, userProfile); break
    case 'student-my-courses': renderStudentMyCourses(mainContent, userProfile); break
    case 'student-lessons': renderStudentLessons(mainContent); break
    case 'student-tasks': renderStudentTasks(mainContent, userProfile); break
    case 'student-meetings': renderStudentMeetings(mainContent); break
    case 'student-announcements': renderStudentAnnouncements(mainContent); break
    case 'student-profile': renderStudentProfile(mainContent, userProfile); break
    case 'student-settings': renderStudentSettings(mainContent, userProfile); break
  }

  if (authService.isDemoMode()) {
    headerActions.innerHTML = '<span class="demo-badge">🧪 Modo Demo</span>'
  }
}

initModal()
checkUserSession()
authService.onAuthChange(() => {
  checkUserSession()
})
