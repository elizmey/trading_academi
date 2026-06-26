// @ts-nocheck
import API from './api/index.js'
import { buildSidebar } from './components/sidebar.js'
import { initModal } from './components/modal.js'
import { showToast } from './components/toast.js'
import { renderLandingPage } from './landing/landingPage.js'

import { renderAdminDashboard } from './pages/admin/adminDashboard.js'
import { renderAdminUsers } from './pages/admin/adminUsers.js'
import { renderAdminCourses } from './pages/admin/adminCourses.js'
import { renderAdminLessons } from './pages/admin/adminLessons.js'
import { renderAdminTasks } from './pages/admin/adminTasks.js'
import { renderAdminMeetings } from './pages/admin/adminMeetings.js'
import { renderAdminProfile } from './pages/admin/adminProfile.js'
import { renderAdminSettings } from './pages/admin/adminSettings.js'

import { renderTeacherDashboard } from './pages/teacher/teacherDashboard.js'
import { renderTeacherLessons } from './pages/teacher/teacherLessons.js'
import { renderTeacherTasks } from './pages/teacher/teacherTasks.js'
import { renderTeacherMeetings } from './pages/teacher/teacherMeetings.js'
import { renderTeacherAnnouncements } from './pages/teacher/teacherAnnouncements.js'
import { renderTeacherStudents } from './pages/teacher/teacherStudents.js'
import { renderTeacherLiveClasses } from './pages/teacher/teacherLiveClasses.js'
import { renderTeacherProfile } from './pages/teacher/teacherProfile.js'
import { renderTeacherSettings } from './pages/teacher/teacherSettings.js'

import { renderStudentDashboard } from './pages/student/studentDashboard.js'
import { renderStudentLessons } from './pages/student/studentLessons.js'
import { renderStudentTasks } from './pages/student/studentTasks.js'
import { renderStudentMeetings } from './pages/student/studentMeetings.js'
import { renderStudentAnnouncements } from './pages/student/studentAnnouncements.js'
import { renderStudentNotifications } from './pages/student/studentNotifications.js'
import { renderStudentProfile } from './pages/student/studentProfile.js'
import { renderStudentSettings } from './pages/student/studentSettings.js'

import { renderAdminSubscriptions } from './pages/admin/adminSubscriptions.js'

// OAuth error handling — runs before anything else
(function() {
  const url = new URL(window.location.href)
  const hasOAuthError = url.searchParams.get('error') || (url.hash && url.hash.includes('error='))
  if (hasOAuthError) {
    url.searchParams.delete('error')
    url.searchParams.delete('error_code')
    url.searchParams.delete('error_description')
    url.hash = ''
    window.history.replaceState(null, '', url.toString())
    const msg = 'Error al iniciar sesión con Google. Verifica la configuración o inténtalo de nuevo.'
    window.__oauthError = msg
  }
})();

(function() {
  const t = localStorage.getItem('app_theme') || 'dark'
  if (t === 'light') document.documentElement.setAttribute('data-theme', 'light')
})()

import { renderTeacherCourses } from './pages/teacher/teacherCourses.js'
import { showCreateCourseModal } from './pages/teacher/teacherCreateCourse.js'
import { renderStudentCourses } from './pages/student/studentCourses.js'
import { renderStudentMyCourses } from './pages/student/studentMyCourses.js'
let currentUser = null
let userProfile = null
let authReady = false
let inactivityTimer = null
const SESSION_TIMEOUT_MS = 60 * 1000

const loginPage = document.getElementById('loginPage')
const registerPage = document.getElementById('registerPage')
const app = document.getElementById('app')
const sidebarNav = document.getElementById('sidebarNav')
const sidebarName = document.getElementById('sidebarName')
const sidebarRole = document.getElementById('sidebarRole')
const sidebarAvatar = document.getElementById('sidebarAvatar')
const pageTitle = document.getElementById('pageTitle')
const pageBreadcrumb = document.getElementById('pageBreadcrumb')
const mainContent = document.getElementById('mainContent')
const headerActions = document.getElementById('headerActions')
const headerUserBtn = document.getElementById('headerUserBtn')
const headerUserDropdown = document.getElementById('headerUserDropdown')

const loginForm = document.getElementById('loginForm')
const registerForm = document.getElementById('registerForm')
const sidebarToggleBtn = document.getElementById('sidebarToggleBtn')
const sidebarCloseBtn = document.getElementById('sidebarCloseBtn')
const sidebar = document.getElementById('sidebar')
const landingContainer = () => document.getElementById('landingContainer')

function toggleSidebar() { sidebar.classList.toggle('open') }
sidebarToggleBtn.addEventListener('click', toggleSidebar)
sidebarCloseBtn.addEventListener('click', toggleSidebar)

window.addEventListener('popstate', router)
window.addEventListener('error', e => {
  console.error('Global error:', e.error || e.message)
  showToast('Ha ocurrido un error inesperado', 'error')
})
window.addEventListener('unhandledrejection', e => {
  console.error('Unhandled rejection:', e.reason)
  showToast('Ha ocurrido un error inesperado', 'error')
})

const ROLES = ['admin', 'teacher', 'student']
function roleForPath(path) {
  const seg = path.split('/')[1]
  if (!seg) return null
  return ROLES.find(r => seg.startsWith(r + '-') || seg === r) || null
}

function router() {
  const path = window.location.pathname
  const lc = landingContainer()
  if (lc) lc.style.display = 'none'
  loginPage.style.display = 'none'
  registerPage.style.display = 'none'
  app.classList.remove('active')

  if (!authReady) {
    if (path === '/login') { loginPage.style.display = 'flex' }
    else if (path === '/register') { registerPage.style.display = 'flex' }
    return
  }

  if (!currentUser && path !== '/login' && path !== '/register' && path !== '/' && path !== '/landing') {
    if (path !== '/') history.pushState(null, '', '/')
    if (lc) lc.style.display = 'block'
    else renderLandingPage()
    return
  }

  if (!currentUser) {
    if (path === '/register') { registerPage.style.display = 'flex'; return }
    if (path === '/login') { loginPage.style.display = 'flex'; return }
    if (lc) lc.style.display = 'block'
    else { loginPage.style.display = 'none'; renderLandingPage() }
    return
  }

  const roleMatch = roleForPath(path)
  if (!roleMatch || roleMatch !== userProfile.role) {
    const forced = userProfile.role + '-dashboard'
    history.replaceState(null, '', '/' + forced)
    renderApp()
    navigate(forced)
    return
  }

  renderApp()

  const view = path.replace('/', '') || userProfile.role + '-dashboard'
  navigate(view)
}

function navigateTo(path) {
  history.pushState(null, '', path)
  router()
}

function clearInactivityTimer() {
  if (inactivityTimer) {
    clearTimeout(inactivityTimer)
    inactivityTimer = null
  }
}

function scheduleAutoLogout() {
  clearInactivityTimer()
  if (!currentUser) return
  inactivityTimer = setTimeout(async () => {
    try { await API.logout() } catch {}
    currentUser = null
    userProfile = null
    authReady = true
    navigateTo('/login')
    showToast('Sesión cerrada por inactividad', 'info')
  }, SESSION_TIMEOUT_MS)
}

function markActivity() {
  if (!currentUser) return
  scheduleAutoLogout()
}

document.addEventListener('mousemove', markActivity, { passive: true })
document.addEventListener('keydown', markActivity)
document.addEventListener('click', markActivity, { passive: true })
document.addEventListener('scroll', markActivity, { passive: true })

linkToRegister.addEventListener('click', e => { e.preventDefault(); navigateTo('/register') })
linkToLogin.addEventListener('click', e => { e.preventDefault(); navigateTo('/login') })

function goToDashboard() {
  const role = userProfile?.role || currentUser?.role
  if (!role) return
  const target = '/' + role + '-dashboard'
  history.replaceState(null, '', target)
  renderApp()
  navigate(role + '-dashboard')
}

loginForm.addEventListener('submit', async e => {
  e.preventDefault()
  const btn = loginForm.querySelector('button[type="submit"]')
  const passErr = document.getElementById('loginPassError')
  passErr.textContent = ''
  const email = document.getElementById('loginEmail').value.trim()
  const pass = document.getElementById('loginPass').value.trim()
  if (!email) return showToast('Ingresa tu correo electrónico', 'error')
  if (!pass) {
    passErr.textContent = 'La contraseña es obligatoria'
    return
  }
  btn.disabled = true
  btn.textContent = 'Ingresando...'
  try {
    const user = await API.login(email, pass)
    currentUser = user
    userProfile = user
    showToast('Inicio de sesión exitoso', 'success')
    goToDashboard()
  } catch (err) {
    const msg = err.message || ''
    if (msg.includes('Invalid login credentials')) showToast('Correo o contraseña incorrectos', 'error')
    else if (msg.includes('Email not confirmed')) showToast('Tu correo no ha sido confirmado. Revisa tu bandeja de entrada.', 'error')
    else showToast('Usuario no encontrado o no registrado', 'error')
  } finally {
    btn.disabled = false
    btn.textContent = 'Iniciar Sesión'
  }
})

document.getElementById('googleLoginBtn').addEventListener('click', async () => {
  try {
    const user = await API.signInWithGoogle()
    if (user) {
      currentUser = user
      userProfile = user
    }
    goToDashboard()
  } catch (err) {
    showToast(err.message || 'Error al iniciar sesión con Google', 'error')
  }
})

function calcPassStrength(pass) {
  let score = 0
  if (pass.length >= 8) score += 20
  if (/[A-Z]/.test(pass)) score += 20
  if (/[a-z]/.test(pass)) score += 20
  if (/\d/.test(pass)) score += 20
  if (/[^a-zA-Z0-9]/.test(pass)) score += 20
  return score
}

function updatePassRequirements(pass) {
  const checks = {
    length: pass.length >= 8,
    upper: /[A-Z]/.test(pass),
    lower: /[a-z]/.test(pass),
    number: /\d/.test(pass),
    special: /[^a-zA-Z0-9]/.test(pass)
  }
  const reqIcon = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>'
  const reqIconEmpty = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>'
  document.querySelectorAll('.pass-req').forEach(el => {
    const req = el.dataset.req
    const ok = checks[req]
    el.classList.toggle('met', ok)
    el.innerHTML = (ok ? reqIcon : reqIconEmpty) + ' ' + el.dataset.label
  })
}

function initPassRequirements() {
  const container = document.getElementById('passRequirements')
  if (!container || container.children.length > 0) return
  const labels = {
    length: 'Mínimo 8 caracteres',
    upper: 'Una mayúscula (A-Z)',
    lower: 'Una minúscula (a-z)',
    number: 'Un número (0-9)',
    special: 'Un carácter especial (@, #, $, etc.)'
  }
  Object.entries(labels).forEach(([key, label]) => {
    const div = document.createElement('div')
    div.className = 'pass-req'
    div.dataset.req = key
    div.dataset.label = label
    div.textContent = label
    container.appendChild(div)
  })
}

document.getElementById('regPass').addEventListener('input', function() {
  initPassRequirements()
  updatePassRequirements(this.value)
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
togglePassVis('loginPass', 'loginPassToggle')
togglePassVis('regPass', 'regPassToggle')
togglePassVis('regConfirmPass', 'regConfirmToggle')

registerForm.addEventListener('submit', async e => {
  e.preventDefault()
  const btn = registerForm.querySelector('button[type="submit"]')
  const name = document.getElementById('regName').value.trim()
  const username = document.getElementById('regUsername').value.trim()
  const email = document.getElementById('regEmail').value.trim()
  const password = document.getElementById('regPass').value
  const confirmPass = document.getElementById('regConfirmPass').value
  const confirmErr = document.getElementById('regConfirmError')

  if (!name) return showToast('Ingresa tu nombre completo', 'error')
  if (!username || username.length < 3) return showToast('El usuario debe tener al menos 3 caracteres', 'error')
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showToast('Ingresa un correo válido', 'error')
  if (password.length < 8) return showToast('La contraseña debe tener al menos 8 caracteres', 'error')
  if (password !== confirmPass) {
    confirmErr.textContent = 'Las contraseñas no coinciden'
    return
  }
  confirmErr.textContent = ''
  if (calcPassStrength(password) < 60) return showToast('La contraseña no cumple todos los requisitos de seguridad', 'error')

  btn.disabled = true
  btn.textContent = 'Creando cuenta...'
  try {
    const user = await API.register(name, username, email, password)
    currentUser = user
    userProfile = user
  } catch (err) {
    showToast(err.message || 'Error al registrarse', 'error')
    btn.disabled = false
    btn.textContent = 'Crear Cuenta'
    return
  }

  // Registration succeeded
  showToast('Registro exitoso. Bienvenido a Trading Academy.', 'success')
  try {
    await checkUserSession()
    goToDashboard()
  } catch {
    // checkUserSession already handles errors internally
  }
  btn.disabled = false
  btn.textContent = 'Crear Cuenta'
})

document.getElementById('googleRegisterBtn').addEventListener('click', async () => {
  try {
    const user = await API.signInWithGoogle()
    if (user) {
      currentUser = user
      userProfile = user
    }
    showToast('Registro con Google exitoso', 'success')
    goToDashboard()
  } catch (err) {
    showToast(err.message || 'Error al registrarse con Google', 'error')
  }
})

sidebar.addEventListener('click', async e => {
  const btn = e.target.closest('#logoutBtn, .btn-logout')
  if (!btn) return
  try {
    await API.logout()
    currentUser = null
    userProfile = null
    navigateTo('/')
    showToast('Sesión cerrada', 'success')
  } catch (err) {
    showToast(err.message, 'error')
  }
})

async function checkUserSession() {
  try {
    const user = await API.getCurrentUser()
    if (user) {
      currentUser = user
      const profile = await API.getUserProfile(user.id)
      userProfile = profile
      authReady = true
      scheduleAutoLogout()
      router()
    } else {
      currentUser = null
      userProfile = null
      authReady = true
      clearInactivityTimer()
      if (window.__oauthError) {
        const msg = window.__oauthError
        delete window.__oauthError
        setTimeout(() => showToast(msg, 'error'), 100)
        navigateTo('/login')
        return
      }
      router()
    }
  } catch (err) {
    currentUser = null
    userProfile = null
    authReady = true
    clearInactivityTimer()
    if (window.__oauthError) {
      const msg = window.__oauthError
      delete window.__oauthError
      setTimeout(() => showToast(msg, 'error'), 100)
      navigateTo('/login')
      return
    }
    router()
  }
}

const roleIcons = {
  admin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',
  teacher: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.627 48.627 0 0 1 12 20.904a48.627 48.627 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.57 50.57 0 0 0-2.658-.813A59.905 59.905 0 0 1 12 3.493a59.902 59.902 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342"/></svg>',
  student: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/></svg>'
}

function renderApp() {
  const lc = landingContainer()
  if (lc) lc.style.display = 'none'
  loginPage.style.display = 'none'
  registerPage.style.display = 'none'
  app.classList.add('active')

  sidebarAvatar.textContent = userProfile.name.charAt(0).toUpperCase()
  sidebarName.textContent = userProfile.name
  const roleLabels = { admin: 'Admin', teacher: 'Profesor', student: 'Estudiante' }
  sidebarRole.textContent = roleLabels[userProfile.role] || userProfile.role
  sidebarRole.className = `badge badge-${userProfile.role}`

  const roleIcon = roleIcons[userProfile.role] || ''
  headerUserBtn.innerHTML = `
    <span class="header-user-avatar">${userProfile.name.charAt(0).toUpperCase()}</span>
    <span class="header-user-name">${userProfile.name}</span>
    ${roleIcon}
  `

  buildSidebar(userProfile, navigate, () => { sidebar.classList.remove('open') })
  const firstView = window.location.pathname.replace('/', '') || `${userProfile.role}-dashboard`
  navigate(firstView)
}

const pageTitles = {
  dashboard: 'Dashboard', users: 'Usuarios', courses: 'Cursos', lessons: 'Lecciones',
  tasks: 'Tareas', meetings: 'Reuniones', profile: 'Perfil', settings: 'Configuración',
  announcements: 'Anuncios', live: 'Clases en Vivo', notifications: 'Notificaciones', students: 'Estudiantes', 'my-courses': 'Mis Cursos', subscriptions: 'Suscripciones',
  'courses-new': 'Nuevo Curso'
}

function navigate(view) {
  const parts = view.split('-')
  const role = parts[0]
  const page = parts.slice(1).join('-')
  const title = pageTitles[page] || page.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  const roleLabel = { admin: 'Admin', teacher: 'Profesor', student: 'Estudiante' }[role] || role

  if (pageBreadcrumb) pageBreadcrumb.textContent = title
  if (pageTitle) pageTitle.textContent = title
  if (headerActions) headerActions.innerHTML = ''

  // Track last active nav
  document.querySelectorAll('.nav-item').forEach(x => x.classList.remove('active'))

  try {
    switch (view) {
      case 'admin-dashboard': renderAdminDashboard(mainContent); break
      case 'admin-users': renderAdminUsers(mainContent); break
      case 'admin-courses': renderAdminCourses(mainContent); break
      case 'admin-lessons': renderAdminLessons(mainContent); break
      case 'admin-tasks': renderAdminTasks(mainContent); break
      case 'admin-meetings': renderAdminMeetings(mainContent); break
      case 'admin-profile': renderAdminProfile(mainContent, userProfile); break
      case 'admin-settings': renderAdminSettings(mainContent); break
      case 'admin-subscriptions': renderAdminSubscriptions(mainContent); break

      case 'teacher-dashboard': renderTeacherDashboard(mainContent, userProfile); break
      case 'teacher-courses':
        renderTeacherCourses(mainContent, headerActions, userProfile)
        break
      case 'teacher-courses-new':
        renderTeacherCourses(mainContent, headerActions, userProfile)
        setTimeout(() => showCreateCourseModal(userProfile), 50)
        break
      case 'teacher-lessons': renderTeacherLessons(mainContent, headerActions, userProfile); break
      case 'teacher-tasks': renderTeacherTasks(mainContent, headerActions, userProfile); break
      case 'teacher-meetings': renderTeacherMeetings(mainContent, headerActions, userProfile); break
      case 'teacher-announcements': renderTeacherAnnouncements(mainContent, headerActions, userProfile); break
      case 'teacher-live': renderTeacherLiveClasses(mainContent, headerActions, userProfile); break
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
      case 'student-notifications': renderStudentNotifications(mainContent, userProfile); break
      case 'student-profile': renderStudentProfile(mainContent, userProfile); break
      case 'student-settings': renderStudentSettings(mainContent, userProfile); break

      default:
        mainContent.innerHTML = `<div class="empty-state"><h3>Página no encontrada</h3><p>La vista solicitada no existe.</p></div>`
    }
  } catch (err) {
    console.error('Render error:', err)
    mainContent.innerHTML = `<div class="empty-state"><h3>Error al cargar la página</h3><p>${err.message}</p></div>`
  }

  if (API.isDemoMode() && headerActions) {
    headerActions.innerHTML = '<span class="demo-badge">🧪 Modo Demo</span>'
  }
}

function closeLanding() {
  const lc = landingContainer()
  if (lc) { lc.style.display = 'none'; lc.remove() }
}

// Override navigateTo used by landing page buttons
const originalPushState = history.pushState.bind(history)
history.pushState = function(data, unused, url) {
  const path = typeof url === 'string' ? url : (url ? url.toString() : '/')
  if (path === '/login' || path === '/register') closeLanding()
  return originalPushState(data, unused, path)
}

// Handle clicks on landing page nav links
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]')
  if (!a || a.hasAttribute('target') || a.href.startsWith('#')) return
  const url = new URL(a.href)
  if (url.origin === window.location.origin) {
    e.preventDefault()
    const path = url.pathname
    if (path === '/login' || path === '/register') {
      closeLanding()
      loginPage.style.display = 'none'
      registerPage.style.display = 'none'
    }
    navigateTo(path)
  }
})

// Header user dropdown
headerUserBtn.addEventListener('click', e => {
  e.stopPropagation()
  headerUserDropdown.classList.toggle('open')
})
document.getElementById('headerDropdownProfile').addEventListener('click', () => {
  headerUserDropdown.classList.remove('open')
  navigate(`${userProfile.role}-profile`)
})
document.getElementById('headerDropdownSettings').addEventListener('click', () => {
  headerUserDropdown.classList.remove('open')
  navigate(`${userProfile.role}-settings`)
})
document.getElementById('headerLogoutBtn').addEventListener('click', async () => {
  headerUserDropdown.classList.remove('open')
  try {
    await API.logout()
    currentUser = null
    userProfile = null
    navigateTo('/')
    showToast('Sesión cerrada', 'success')
  } catch (err) {
    showToast(err.message, 'error')
  }
})
document.addEventListener('click', e => {
  if (headerUserDropdown && !e.target.closest('.header-user-btn') && !e.target.closest('.header-user-dropdown')) {
    headerUserDropdown.classList.remove('open')
  }
})

initModal()
checkUserSession()
API.onAuthChange(() => { checkUserSession() })
