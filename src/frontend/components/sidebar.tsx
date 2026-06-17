// @ts-nocheck
import { icons } from './icons.js'

function getTheme() {
  return localStorage.getItem('app_theme') || 'dark'
}
function setTheme(t) {
  localStorage.setItem('app_theme', t)
  document.documentElement.setAttribute('data-theme', t === 'light' ? 'light' : '')
}

export function buildSidebar(userProfile, navigate, closeSidebar) {
  const sidebarNav = document.getElementById('sidebarNav')
  const sidebarFooter = document.querySelector('.sidebar-footer')
  const role = userProfile.role
  const currentTheme = getTheme()
  let sections = []

  if (role === 'admin') {
    sections = [
      { label: 'Usuarios', view: 'admin-users', icon: icons.users, single: true },
      { label: 'Cursos', view: 'admin-courses', icon: icons.lessons, single: true },
      { label: 'Lecciones', view: 'admin-lessons', icon: icons.lessons, single: true },
      { label: 'Tareas', view: 'admin-tasks', icon: icons.tasks, single: true },
      { label: 'Reuniones', view: 'admin-meetings', icon: icons.meetings, single: true },
      { label: 'Suscripciones', view: 'admin-subscriptions', icon: icons.grade, single: true }
    ]
  } else if (role === 'teacher') {
    sections = [
      {
        label: 'Mis Cursos',
        icon: icons.lessons,
        items: [
          { label: 'Todos los Cursos', view: 'teacher-courses', icon: icons.lessons },
          { label: 'Nuevo Curso', view: 'teacher-courses-new', icon: icons.add }
        ]
      },
      {
        label: 'Contenido',
        icon: icons.tasks,
        items: [
          { label: 'Tareas', view: 'teacher-tasks', icon: icons.tasks },
          { label: 'Lecciones', view: 'teacher-lessons', icon: icons.lessons }
        ]
      },
      {
        label: 'Comunicación',
        icon: icons.announcements,
        items: [
          { label: 'Clases en Vivo', view: 'teacher-live', icon: icons.teacher },
          { label: 'Reuniones', view: 'teacher-meetings', icon: icons.meetings },
          { label: 'Anuncios', view: 'teacher-announcements', icon: icons.announcements }
        ]
      },
      {
        label: 'Estudiantes',
        icon: icons.students,
        view: 'teacher-students',
        single: true
      }
    ]
  } else if (role === 'student') {
    sections = [
      {
        label: 'Mis Cursos',
        icon: icons.lessons,
        items: [
          { label: 'Explorar Cursos', view: 'student-courses', icon: icons.lessons },
          { label: 'Mis Cursos', view: 'student-my-courses', icon: icons.students },
          { label: 'Notificaciones', view: 'student-notifications', icon: icons.announcements }
        ]
      },
      {
        label: 'Aprendizaje',
        icon: icons.tasks,
        items: [
          { label: 'Lecciones', view: 'student-lessons', icon: icons.lessons },
          { label: 'Mis Tareas', view: 'student-tasks', icon: icons.tasks }
        ]
      },
      {
        label: 'Comunidad',
        icon: icons.announcements,
        items: [
          { label: 'Reuniones', view: 'student-meetings', icon: icons.meetings },
          { label: 'Anuncios', view: 'student-announcements', icon: icons.announcements }
        ]
      }
    ]
  }

  sidebarNav.innerHTML = `
    <div class="nav-label">Navegación</div>
    ${sections.map((sec, idx) => {
      if (sec.single) {
        return `<a class="nav-item nav-single" data-view="${sec.view}">
          <span class="nav-icon">${sec.icon}</span>${sec.label}
        </a>`
      }
      return `
        <div class="nav-section">
          <a class="nav-section-header" data-section="${idx}">
            <span class="nav-icon">${sec.icon}</span>
            <span>${sec.label}</span>
            <svg class="nav-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </a>
          <div class="nav-submenu">
            ${sec.items.map(item => `
              <a class="nav-item nav-sub-item" data-view="${item.view}">
                <span class="nav-icon sub-icon">${item.icon}</span>${item.label}
              </a>
            `).join('')}
          </div>
        </div>
      `
    }).join('')}
  `

  sidebarFooter.innerHTML = `
    <div class="sidebar-footer-actions">
      <button class="btn-footer-icon" id="footerDropdownBtn" title="Configuración">
        ${icons.settings}
      </button>
      <div class="footer-dropdown" id="footerDropdown">
        <button class="footer-dropdown-item" id="dropdownProfile">
          ${icons.profile} Perfil
        </button>
        <button class="footer-dropdown-item" id="dropdownSettings">
          ${icons.settings} Configuración
        </button>
        <div class="footer-dropdown-divider" style="height:1px;background:var(--border-color);margin:4px 6px"></div>
        <button class="theme-toggle-btn" id="dropdownTheme">
          ${currentTheme === 'light' ? icons.moon : icons.sun}
          <span id="themeLabel">${currentTheme === 'light' ? 'Modo Oscuro' : 'Modo Claro'}</span>
          <span class="icon-right">${currentTheme === 'light' ? icons.sun : icons.moon}</span>
        </button>
      </div>
      <button class="btn-logout" id="logoutBtn">
        ${icons.logout}
        Cerrar Sesión
      </button>
    </div>
  `

  document.getElementById('footerDropdownBtn').addEventListener('click', (e) => {
    e.stopPropagation()
    document.getElementById('footerDropdown').classList.toggle('open')
  })

  document.addEventListener('click', (e) => {
    const dd = document.getElementById('footerDropdown')
    if (dd && !e.target.closest('.sidebar-footer-actions')) {
      dd.classList.remove('open')
    }
  })

  document.getElementById('dropdownProfile').addEventListener('click', () => {
    document.getElementById('footerDropdown').classList.remove('open')
    navigate(`${role}-profile`)
    if (window.innerWidth <= 768 && closeSidebar) closeSidebar()
  })

  document.getElementById('dropdownSettings').addEventListener('click', () => {
    document.getElementById('footerDropdown').classList.remove('open')
    navigate(`${role}-settings`)
    if (window.innerWidth <= 768 && closeSidebar) closeSidebar()
  })

  document.getElementById('dropdownTheme').addEventListener('click', () => {
    const current = getTheme()
    const next = current === 'light' ? 'dark' : 'light'
    setTheme(next)
    const label = document.getElementById('themeLabel')
    const btn = document.getElementById('dropdownTheme')
    if (next === 'light') {
      label.textContent = 'Modo Oscuro'
      btn.querySelectorAll('svg')[0].outerHTML = icons.moon
      btn.querySelector('.icon-right').innerHTML = icons.sun
    } else {
      label.textContent = 'Modo Claro'
      btn.querySelectorAll('svg')[0].outerHTML = icons.sun
      btn.querySelector('.icon-right').innerHTML = icons.moon
    }
  })

  let activeSection = null

  sidebarNav.querySelectorAll('.nav-section-header').forEach(header => {
    header.addEventListener('click', function () {
      const section = this.dataset.section
      const submenu = this.nextElementSibling
      const isOpen = submenu.classList.contains('open')

      if (activeSection !== null && activeSection !== section) {
        const prevHeader = sidebarNav.querySelector(`.nav-section-header[data-section="${activeSection}"]`)
        const prevSub = prevHeader?.nextElementSibling
        if (prevSub) {
          prevSub.classList.remove('open')
          prevHeader.querySelector('.nav-chevron')?.classList.remove('rotated')
        }
      }

      submenu.classList.toggle('open')
      this.querySelector('.nav-chevron').classList.toggle('rotated')
      activeSection = isOpen ? null : section
    })
  })

  sidebarNav.querySelectorAll('.nav-item[data-view]').forEach(el => {
    el.addEventListener('click', function () {
      sidebarNav.querySelectorAll('.nav-item').forEach(x => x.classList.remove('active'))
      this.classList.add('active')
      navigate(this.dataset.view)
      if (window.innerWidth <= 768 && closeSidebar) closeSidebar()
    })
  })

  const firstItem = sidebarNav.querySelector('.nav-item[data-view]')
  if (firstItem) {
    firstItem.classList.add('active')
    const parentSection = firstItem.closest('.nav-section')
    if (parentSection) {
      const submenu = parentSection.querySelector('.nav-submenu')
      const header = parentSection.querySelector('.nav-section-header')
      if (submenu && header) {
        submenu.classList.add('open')
        header.querySelector('.nav-chevron')?.classList.add('rotated')
      }
    }
  }
}
