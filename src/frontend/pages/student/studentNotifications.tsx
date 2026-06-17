// @ts-nocheck
import { icons } from '../../components/icons.js'
import { showToast } from '../../components/toast.js'
import API from '../../../api/index.js'

export async function renderStudentNotifications(mainContent, userProfile) {
  mainContent.innerHTML = `<div class="empty-state"><h3>Cargando notificaciones...</h3></div>`
  try {
    const notifications = API.getNotifications(userProfile.id)
    const unread = notifications.filter(n => !n.read).length

    mainContent.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
        <div class="section-title" style="margin-bottom:0">${icons.announcements} <span class="gold">Notificaciones</span></div>
        ${unread > 0 ? `<button class="btn btn-outline btn-sm" id="markAllReadBtn">${icons.check} Marcar Todo Leído</button>` : ''}
      </div>
      ${notifications.length === 0
        ? '<div class="empty-state"><h3>No hay notificaciones</h3><p>Las novedades de tus cursos aparecerán aquí.</p></div>'
        : `<div class="notifications-list">${notifications.map(n => `
            <div class="notification-item ${!n.read ? 'unread' : ''}" data-id="${n.id}">
              <div class="notif-icon">${getNotifIcon(n.type)}</div>
              <div class="notif-content">
                <div class="notif-title">${n.title}</div>
                <div class="notif-message">${n.message}</div>
                <div class="notif-time">${timeAgo(n.createdAt)}</div>
              </div>
              ${!n.read ? '<div class="notif-unread-dot"></div>' : ''}
              ${n.link ? `<a href="${n.link}" class="notif-link">${icons.link}</a>` : ''}
            </div>
          `).join('')}</div>`
      }
    `

    if (unread > 0) {
      document.getElementById('markAllReadBtn').addEventListener('click', () => {
        API.markAllNotificationsRead(userProfile.id)
        showToast('Todas las notificaciones marcadas como leídas', 'success')
        renderStudentNotifications(mainContent, userProfile)
      })
    }

    document.querySelectorAll('.notification-item').forEach(el => {
      el.addEventListener('click', function() {
        const id = this.dataset.id
        API.markNotificationRead(id)
        this.classList.remove('unread')
        const dot = this.querySelector('.notif-unread-dot')
        if (dot) dot.remove()
        updateNotifBadge(userProfile.id)
      })
    })
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Ocurrió un error</h3><p>${err.message}</p></div>`
  }
}

function getNotifIcon(type) {
  const iconsMap = {
    lesson: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3498db" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 016.5 2H20v20H6.5a2.5 2.5 0 010-5H20"/></svg>',
    course: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2ecc71" stroke-width="2"><path d="M12 14l9-5-9-5-9 5 9 5z"/><path d="M12 14l6.16-3.42a6 6 0 01.34 7.32"/><circle cx="12" cy="14" r="1"/></svg>',
    meeting: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e67e22" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/></svg>',
    enrollment: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9b59b6" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    alert: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e74c3c" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    grade: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f1c40f" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  }
  return iconsMap[type] || icons.announcements
}

function timeAgo(dateStr) {
  const now = new Date()
  const date = new Date(dateStr)
  const diff = Math.floor((now - date) / 1000)
  if (diff < 60) return 'Ahora'
  if (diff < 3600) return `Hace ${Math.floor(diff / 60)} min`
  if (diff < 86400) return `Hace ${Math.floor(diff / 3600)}h`
  if (diff < 2592000) return `Hace ${Math.floor(diff / 86400)}d`
  return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
}

export function updateNotifBadge(userId) {
  const count = API.getUnreadCount(userId)
  const badge = document.getElementById('notifBadge')
  if (badge) {
    badge.textContent = count
    badge.style.display = count > 0 ? 'flex' : 'none'
  }
}
