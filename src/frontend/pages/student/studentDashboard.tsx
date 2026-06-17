// @ts-nocheck
import { icons } from '../../components/icons.js'
import API from '../../../api/index.js'

export async function renderStudentDashboard(mainContent, userProfile) {
  mainContent.innerHTML = '<div class="empty-state"><h3>Cargando información...</h3></div>'
  try {
    const [lessonCount, tasks, meetings, announces, myCourses] = await Promise.all([
      API.getLessonsCount(),
      API.getTasks(),
      API.getMeetings(),
      API.getAnnouncements(2),
      API.getStudentCourses(userProfile.id)
    ])

    const totalLessons = lessonCount + myCourses.reduce((sum, c) => sum + c.lessons.length, 0)
    const totalStudents = myCourses.reduce((sum, c) => sum + c.students.length, 0)
    const unread = API.getUnreadCount(userProfile.id)

    const progressMap = new Map()
    for (const c of myCourses) {
      const p = await API.getCourseProgress(userProfile.id, c.id)
      progressMap.set(c.id, p)
    }

    mainContent.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
        <div class="section-title" style="margin-bottom:0">${icons.dashboard} <span class="gold">Panel de Estudiante</span></div>
        <div style="display:flex;align-items:center;gap:12px">
          ${unread > 0 ? `<button class="btn btn-outline btn-sm" id="gotoNotifBtn" style="position:relative">${icons.announcements} ${unread} <span style="color:#2ecc71">nuevas</span></button>` : ''}
          <span style="font-size:13px;color:var(--text-muted)">${icons.calendar} ${new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </div>

      <div class="grid grid-4" style="margin-bottom:32px">
        <div class="stat-card"><div class="stat-icon">${icons.lessons}</div><div class="stat-value">${totalLessons}</div><div class="stat-label">Lecciones</div></div>
        <div class="stat-card"><div class="stat-icon">${icons.lessons}</div><div class="stat-value">${myCourses.length}</div><div class="stat-label">Cursos Inscritos</div></div>
        <div class="stat-card"><div class="stat-icon">${icons.students}</div><div class="stat-value">${totalStudents}</div><div class="stat-label">Compañeros</div></div>
        <div class="stat-card"><div class="stat-icon">${icons.meetings}</div><div class="stat-value">${meetings.filter(m => new Date(m.date) >= new Date().setHours(0, 0, 0, 0)).length}</div><div class="stat-label">Próximas Reuniones</div></div>
      </div>

      ${myCourses.length > 0 ? `
        <div style="margin-bottom:24px">
          <h3 style="font-size:16px;margin-bottom:12px;font-weight:600">${icons.lessons} Mis Cursos y Progreso</h3>
          <div style="display:flex;flex-direction:column;gap:10px">
            ${myCourses.map(c => {
              const progress = progressMap.get(c.id) || []
              const completed = progress.filter(p => p.completed).length
              const total = c.lessons.length
              const pct = total > 0 ? Math.round((completed / total) * 100) : 0
              return `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 16px;background:var(--bg-card);border-radius:8px;border:1px solid var(--border-color)">
                  <div style="flex:1">
                    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
                      <div>
                        <span style="font-weight:600;font-size:14px">${c.title}</span>
                        <span style="font-size:11px;color:var(--text-muted);margin-left:8px">${c.lessons.length} lecciones · ${c.meetings?.length || 0} reuniones</span>
                      </div>
                      <span style="font-size:12px;font-weight:600;color:${pct === 100 ? '#2ecc71' : 'var(--gold-primary)'}">${pct}%</span>
                    </div>
                    <div style="height:6px;background:var(--bg-secondary);border-radius:3px;overflow:hidden">
                      <div style="height:100%;background:var(--gold-gradient);border-radius:3px;width:${pct}%;transition:width 0.5s ease"></div>
                    </div>
                    <div style="font-size:11px;color:var(--text-muted);margin-top:4px">${completed}/${total} lecciones completadas</div>
                  </div>
                </div>
              `
            }).join('')}
          </div>
        </div>
      ` : '<div class="empty-state" style="margin-bottom:24px"><h3>No estás inscrito en ningún curso</h3><p style="font-size:13px;margin-top:8px">Explora los cursos disponibles en "Explorar Cursos"</p></div>'}

      <div class="grid grid-2">
        <div class="card card-gold">
          <h3 style="font-size:16px;margin-bottom:12px;font-weight:600">${icons.announcements} Últimos Anuncios</h3>
          ${!announces || announces.length === 0 ? '<p style="color:var(--text-muted)">No hay anuncios</p>' :
            announces.map(a => `
              <div style="padding:12px 0;border-bottom:1px solid var(--border-color)">
                <p style="font-size:13px;color:var(--text-secondary);line-height:1.6">${a.content}</p>
                <p style="font-size:11px;color:var(--text-muted);margin-top:6px">${new Date(a.created_at).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
            `).join('')}
        </div>
        <div class="card card-gold">
          <h3 style="font-size:16px;margin-bottom:12px;font-weight:600">${icons.meetings} Próxima Reunión</h3>
          ${!meetings || meetings.filter(m => new Date(m.date) >= new Date().setHours(0, 0, 0, 0)).length === 0
            ? '<p style="color:var(--text-muted)">No hay reuniones próximas</p>'
            : (() => {
                const m = meetings.filter(mm => new Date(mm.date) >= new Date().setHours(0, 0, 0, 0))[0]
                return `
                  <div style="padding:14px;background:var(--bg-card);border-radius:8px">
                    <p style="font-size:14px;font-weight:600">${m.title}</p>
                    <p style="font-size:13px;color:var(--text-muted);margin-top:8px">${icons.calendar} ${new Date(m.date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} ${icons.clock} ${m.time}</p>
                    ${m.link ? `<a href="${m.link}" target="_blank" style="display:inline-flex;align-items:center;gap:6px;margin-top:12px;padding:8px 16px;background:var(--gold-gradient);color:#0c0e14;border-radius:6px;font-size:13px;font-weight:600;text-decoration:none">${icons.link} Unirse</a>` : ''}
                  </div>
                `
              })()}
        </div>
      </div>
    `

    const gotoBtn = document.getElementById('gotoNotifBtn')
    if (gotoBtn) {
      gotoBtn.addEventListener('click', () => {
        import('./studentNotifications.js').then(m => m.renderStudentNotifications(mainContent, userProfile))
      })
    }
  } catch (err) {
    mainContent.innerHTML = '<div class="empty-state"><h3>Ocurrió un error</h3><p>' + err.message + '</p></div>'
  }
}
