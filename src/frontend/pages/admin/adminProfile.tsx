// @ts-nocheck
import { icons } from '../../components/icons.js'
import { dbService } from '../../../backend/services/dbService.js'
import { courseService } from '../../../backend/services/courseService.js'

export async function renderAdminProfile(mainContent, userProfile) {
  mainContent.innerHTML = '<div class="empty-state"><h3>Cargando...</h3></div>'
  try {
    const [roleCounts, courses] = await Promise.all([
      dbService.getRoleCounts(),
      courseService.getAllCourses()
    ])

    mainContent.innerHTML = `
      <div class="section-title">${icons.profile} <span class="gold">Mi Perfil</span></div>
      <div class="profile-card">
        <div class="profile-header">
          <div class="profile-avatar-large" style="background:var(--color-danger);color:#fff">${userProfile.name.charAt(0).toUpperCase()}</div>
          <div class="profile-info">
            <h2>${userProfile.name}</h2>
            <span class="badge badge-admin">Administrador</span>
          </div>
        </div>
        <div class="profile-details">
          <div class="detail-row">
            <span class="detail-label">${icons.mail} Correo</span>
            <span class="detail-value">${userProfile.email}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">${icons.users} Usuario</span>
            <span class="detail-value">@${userProfile.username}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">${icons.calendar} Miembro desde</span>
            <span class="detail-value">${new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long' })}</span>
          </div>
        </div>
      </div>
      <div class="grid grid-3" style="margin-top:24px">
        <div class="stat-card"><div class="stat-icon">${icons.users}</div><div class="stat-value">${roleCounts.total}</div><div class="stat-label">Usuarios Totales</div></div>
        <div class="stat-card"><div class="stat-icon">${icons.lessons}</div><div class="stat-value">${courses.length}</div><div class="stat-label">Cursos en Plataforma</div></div>
        <div class="stat-card"><div class="stat-icon">${icons.students}</div><div class="stat-value">${roleCounts.student + roleCounts.teacher}</div><div class="stat-label">Usuarios Activos</div></div>
      </div>
    `
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Error</h3><p>${err.message}</p></div>`
  }
}
