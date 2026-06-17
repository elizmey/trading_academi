// @ts-nocheck
import { icons } from '../../components/icons.js'
import { courseService } from '../../../backend/services/courseService.js'
import { dbService } from '../../../backend/services/dbService.js'

export async function renderStudentProfile(mainContent, userProfile) {
  mainContent.innerHTML = '<div class="empty-state"><h3>Cargando...</h3></div>'
  try {
    const [myCourses, tasks] = await Promise.all([
      courseService.getStudentCourses(userProfile.id),
      dbService.getTasks()
    ])
    const mySubs = await dbService.getStudentSubmissions(userProfile.id)
    const completedTasks = mySubs ? mySubs.filter(s => s.grade !== null).length : 0
    const totalTasks = tasks.length

    mainContent.innerHTML = `
      <div class="section-title">${icons.profile} <span class="gold">Mi Perfil</span></div>
      <div class="profile-card">
        <div class="profile-header">
          <div class="profile-avatar-large" style="background:rgba(52,152,219,0.2);color:var(--color-info)">${userProfile.name.charAt(0).toUpperCase()}</div>
          <div class="profile-info">
            <h2>${userProfile.name}</h2>
            <span class="badge badge-${userProfile.role}">Estudiante</span>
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
        <div class="stat-card"><div class="stat-icon">${icons.lessons}</div><div class="stat-value">${myCourses.length}</div><div class="stat-label">Cursos Inscritos</div></div>
        <div class="stat-card"><div class="stat-icon">${icons.tasks}</div><div class="stat-value">${completedTasks}/${totalTasks}</div><div class="stat-label">Tareas Completadas</div></div>
        <div class="stat-card"><div class="stat-icon">${icons.grade}</div><div class="stat-value">${myCourses.reduce((sum, c) => sum + c.lessons.length, 0)}</div><div class="stat-label">Lecciones Disponibles</div></div>
      </div>
      ${myCourses.length > 0 ? `
        <div class="section-title" style="margin-top:32px">${icons.lessons} Mis Cursos</div>
        <div class="course-grid">
          ${myCourses.map(c => `
            <div class="course-card">
              <div class="course-card-body">
                <div class="course-card-title">${c.title}</div>
                <div class="course-card-meta"><span>${icons.lessons} ${c.lessons.length} lecciones</span></div>
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Error</h3><p>${err.message}</p></div>`
  }
}
