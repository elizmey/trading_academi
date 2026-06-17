// @ts-nocheck
import { dbService } from '../../../backend/services/dbService.js'
import { courseService } from '../../../backend/services/courseService.js'
import { icons } from '../../components/icons.js'

export function renderAdminDashboard(mainContent) {
  mainContent.innerHTML = '<div class="empty-state"><h3>Cargando información...</h3></div>'
  return (async () => {
    try {
      const [roleCounts, lessonCount, taskCount, meetingCount, nextMeeting, courses] = await Promise.all([
        dbService.getRoleCounts(),
        dbService.getLessonsCount(),
        dbService.getTasksCount(),
        dbService.getMeetingsCount(),
        dbService.getNextMeeting(),
        courseService.getAllCourses()
      ])

      const totalStudentsInCourses = courses.reduce((sum, c) => sum + c.students.length, 0)

      mainContent.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
          <div class="section-title" style="margin-bottom:0">${icons.dashboard} <span class="gold">Panel de Administración</span></div>
          <span style="font-size:13px;color:var(--text-muted)">${icons.calendar} ${new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>

        <div class="grid grid-4" style="margin-bottom:32px">
          <div class="stat-card"><div class="stat-icon">${icons.users}</div><div class="stat-value">${roleCounts.total}</div><div class="stat-label">Total Usuarios</div></div>
          <div class="stat-card"><div class="stat-icon">${icons.lessons}</div><div class="stat-value">${lessonCount}</div><div class="stat-label">Lecciones</div></div>
          <div class="stat-card"><div class="stat-icon">${icons.tasks}</div><div class="stat-value">${taskCount}</div><div class="stat-label">Tareas</div></div>
          <div class="stat-card"><div class="stat-icon">${icons.meetings}</div><div class="stat-value">${meetingCount}</div><div class="stat-label">Reuniones</div></div>
        </div>

        <div class="grid grid-2" style="margin-bottom:32px">
          <div class="card card-gold">
            <h3 style="font-size:16px;margin-bottom:12px;font-weight:600">${icons.users} Usuarios por Rol</h3>
            <div style="display:flex;gap:24px;flex-wrap:wrap">
              <div style="text-align:center;padding:16px 20px;background:var(--bg-card);border-radius:8px;flex:1">
                <div style="font-size:28px;font-weight:800;color:var(--color-danger)">${roleCounts.admin}</div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:4px">Admin</div>
              </div>
              <div style="text-align:center;padding:16px 20px;background:var(--bg-card);border-radius:8px;flex:1">
                <div style="font-size:28px;font-weight:800;color:var(--gold)">${roleCounts.teacher}</div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:4px">Profesores</div>
              </div>
              <div style="text-align:center;padding:16px 20px;background:var(--bg-card);border-radius:8px;flex:1">
                <div style="font-size:28px;font-weight:800;color:var(--color-info)">${roleCounts.student}</div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:4px">Estudiantes</div>
              </div>
            </div>
          </div>
          <div class="card card-gold">
            <h3 style="font-size:16px;margin-bottom:12px;font-weight:600">${icons.lessons} Cursos</h3>
            ${courses.length === 0 ? '<p style="color:var(--text-muted)">No hay cursos creados</p>' : `
              <div style="display:flex;gap:24px;flex-wrap:wrap">
                <div style="text-align:center;padding:16px 20px;background:var(--bg-card);border-radius:8px;flex:1">
                  <div style="font-size:28px;font-weight:800;color:var(--gold)">${courses.length}</div>
                  <div style="font-size:12px;color:var(--text-muted);margin-top:4px">Cursos</div>
                </div>
                <div style="text-align:center;padding:16px 20px;background:var(--bg-card);border-radius:8px;flex:1">
                  <div style="font-size:28px;font-weight:800;color:var(--gold)">${totalStudentsInCourses}</div>
                  <div style="font-size:12px;color:var(--text-muted);margin-top:4px">Inscripciones</div>
                </div>
                <div style="text-align:center;padding:16px 20px;background:var(--bg-card);border-radius:8px;flex:1">
                  <div style="font-size:28px;font-weight:800;color:var(--gold)">${courses.reduce((s, c) => s + c.lessons.length, 0)}</div>
                  <div style="font-size:12px;color:var(--text-muted);margin-top:4px">Lecciones</div>
                </div>
              </div>
            `}
          </div>
        </div>

        <div class="grid grid-2">
          <div class="card card-gold">
            <h3 style="font-size:16px;margin-bottom:12px;font-weight:600">${icons.meetings} Próxima Reunión</h3>
            ${!nextMeeting ? '<p style="color:var(--text-muted)">No hay reuniones programadas</p>' : `
              <div style="padding:14px;background:var(--bg-card);border-radius:8px">
                <p style="font-size:14px;font-weight:600">${nextMeeting.title}</p>
                <p style="font-size:13px;color:var(--text-muted);margin-top:8px">${icons.calendar} ${new Date(nextMeeting.date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} ${icons.clock} ${nextMeeting.time}</p>
                ${nextMeeting.link ? `<a href="${nextMeeting.link}" target="_blank" style="display:inline-flex;align-items:center;gap:6px;margin-top:12px;padding:8px 16px;background:var(--gold-gradient);color:#0c0e14;border-radius:6px;font-size:13px;font-weight:600;text-decoration:none">${icons.link} Unirse</a>` : ''}
              </div>
            `}
          </div>
          <div class="card card-gold">
            <h3 style="font-size:16px;margin-bottom:12px;font-weight:600">${icons.info} Acciones Rápidas</h3>
            <div style="display:flex;flex-direction:column;gap:10px">
              <button class="btn btn-outline btn-sm" onclick="history.pushState(null,'','/users');location.reload()" style="justify-content:flex-start">${icons.users} Ver Usuarios</button>
              <button class="btn btn-outline btn-sm" onclick="history.pushState(null,'','/courses');location.reload()" style="justify-content:flex-start">${icons.lessons} Ver Cursos</button>
              <button class="btn btn-outline btn-sm" onclick="history.pushState(null,'','/meetings');location.reload()" style="justify-content:flex-start">${icons.meetings} Ver Reuniones</button>
            </div>
          </div>
        </div>
      `
    } catch (err) {
      mainContent.innerHTML = `<div class="empty-state"><h3>Ocurrió un error</h3><p>${err.message}</p></div>`
    }
  })()
}
