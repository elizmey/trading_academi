// @ts-nocheck
import { dbService } from '../../../backend/services/dbService.js'
import { courseService } from '../../../backend/services/courseService.js'
import { icons } from '../../components/icons.js'

export async function renderTeacherDashboard(mainContent, userProfile) {
  mainContent.innerHTML = '<div class="empty-state"><h3>Cargando información...</h3></div>'
  try {
    const [lessons, tasks, meetings, announcements, courses] = await Promise.all([
      dbService.getTeacherLessons(userProfile.id),
      dbService.getTeacherTasks(userProfile.id),
      dbService.getTeacherMeetings(userProfile.id),
      dbService.getTeacherAnnouncements(userProfile.id),
      courseService.getTeacherCourses(userProfile.id)
    ])

    const totalStudents = courses.reduce((sum, c) => sum + c.students.length, 0)
    const totalLessonsInCourses = courses.reduce((sum, c) => sum + c.lessons.length, 0)
    const upcomingMeetings = meetings.filter(m => new Date(m.date) >= new Date().setHours(0, 0, 0, 0))
    const pendingTasks = tasks.filter(t => new Date(t.due_date) >= new Date())

    mainContent.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
        <div class="section-title" style="margin-bottom:0">${icons.dashboard} <span class="gold">Panel de Control</span></div>
        <span style="font-size:13px;color:var(--text-muted)">${icons.calendar} ${new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
      </div>

      <div class="grid grid-4" style="margin-bottom:32px">
        <div class="stat-card"><div class="stat-icon">${icons.lessons}</div><div class="stat-value">${lessons.length}</div><div class="stat-label">Lecciones Creadas</div></div>
        <div class="stat-card"><div class="stat-icon">${icons.tasks}</div><div class="stat-value">${tasks.length}</div><div class="stat-label">Tareas Creadas</div></div>
        <div class="stat-card"><div class="stat-icon">${icons.students}</div><div class="stat-value">${totalStudents}</div><div class="stat-label">Estudiantes</div></div>
        <div class="stat-card"><div class="stat-icon">${icons.meetings}</div><div class="stat-value">${upcomingMeetings.length}</div><div class="stat-label">Próximas Reuniones</div></div>
      </div>

      <div class="grid grid-2" style="margin-bottom:32px">
        <div class="card card-gold">
          <h3 style="font-size:16px;margin-bottom:16px;font-weight:600">${icons.lessons} Resumen de Cursos</h3>
          ${courses.length === 0 ? '<p style="color:var(--text-muted);font-size:13px">No tienes cursos creados</p>' : `
            <div style="display:flex;flex-direction:column;gap:12px">
              ${courses.map(c => `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:var(--bg-card);border-radius:8px">
                  <div>
                    <div style="font-weight:600;font-size:14px">${c.title}</div>
                    <div style="font-size:12px;color:var(--text-muted)">${c.lessons.length} lecciones · ${c.students.length} estudiantes</div>
                  </div>
                  <span class="badge badge-teacher">${c.meetings?.length || 0} reuniones</span>
                </div>
              `).join('')}
            </div>
          `}
        </div>
        <div class="card card-gold">
          <h3 style="font-size:16px;margin-bottom:16px;font-weight:600">${icons.tasks} Tareas Pendientes</h3>
          ${pendingTasks.length === 0 ? '<p style="color:var(--text-muted);font-size:13px">No hay tareas pendientes por vencer</p>' :
            pendingTasks.slice(0, 3).map(t => `
              <div style="padding:10px 0;border-bottom:1px solid var(--border-color);display:flex;justify-content:space-between;align-items:center">
                <div>
                  <div style="font-weight:500;font-size:14px">${t.title}</div>
                  <div style="font-size:12px;color:var(--text-muted)">${icons.calendar} Vence: ${new Date(t.due_date).toLocaleDateString('es-ES')}</div>
                </div>
                <span style="font-size:12px;color:var(--gold);font-weight:600">${Math.ceil((new Date(t.due_date) - new Date()) / (1000 * 60 * 60 * 24))}d</span>
              </div>
            `).join('') + (pendingTasks.length > 3 ? `<div style="text-align:center;margin-top:8px;font-size:12px;color:var(--text-muted)">+${pendingTasks.length - 3} más</div>` : '')
          }
        </div>
      </div>

      <div class="grid grid-2">
        <div class="card card-gold">
          <h3 style="font-size:16px;margin-bottom:12px;font-weight:600">${icons.announcements} Último Anuncio</h3>
          ${announcements.length === 0 ? '<p style="color:var(--text-muted)">No has publicado anuncios aún</p>' : `
            <div style="padding:14px;background:var(--bg-card);border-radius:8px">
              <p style="font-size:13px;color:var(--text-secondary);line-height:1.6">${announcements[0].content}</p>
              <p style="font-size:11px;color:var(--text-muted);margin-top:12px">${new Date(announcements[0].created_at).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
            </div>
          `}
        </div>
        <div class="card card-gold">
          <h3 style="font-size:16px;margin-bottom:12px;font-weight:600">${icons.meetings} Próxima Reunión</h3>
          ${upcomingMeetings.length === 0 ? '<p style="color:var(--text-muted)">No hay reuniones programadas</p>' : `
            <div style="padding:14px;background:var(--bg-card);border-radius:8px">
              <p style="font-size:14px;font-weight:600;color:var(--text-primary)">${upcomingMeetings[0].title}</p>
              <p style="font-size:13px;color:var(--text-muted);margin-top:8px">${icons.calendar} ${new Date(upcomingMeetings[0].date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} ${icons.clock} ${upcomingMeetings[0].time}</p>
              ${upcomingMeetings[0].link ? `<a href="${upcomingMeetings[0].link}" target="_blank" style="display:inline-flex;align-items:center;gap:6px;margin-top:12px;padding:8px 16px;background:var(--gold-gradient);color:#0c0e14;border-radius:6px;font-size:13px;font-weight:600;text-decoration:none">${icons.link} Unirse a la Reunión</a>` : ''}
            </div>
          `}
        </div>
      </div>
    `
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Ocurrió un error</h3><p>${err.message}</p></div>`
  }
}
