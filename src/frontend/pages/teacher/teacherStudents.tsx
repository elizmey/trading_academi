// @ts-nocheck
import { dbService } from '../../../backend/services/dbService.js'
import { courseService } from '../../../backend/services/courseService.js'
import { icons } from '../../components/icons.js'
import { showToast } from '../../components/toast.js'

export async function renderTeacherStudents(mainContent) {
  mainContent.innerHTML = '<div class="empty-state"><h3>Cargando información...</h3></div>'
  try {
    const users = await dbService.getUsers()
    const students = users.filter(u => u.role === 'student')
    const courses = await courseService.getAllCourses()

    const totalEnrollments = courses.reduce((sum, c) => sum + c.students.length, 0)
    const blockedStudents = courses.reduce((sum, c) => sum + c.students.filter(s => s.blocked).length, 0)

    mainContent.innerHTML = `
      <div class="section-title">${icons.students} <span class="gold">Estudiantes</span></div>
      <div class="grid grid-3" style="margin-bottom:24px">
        <div class="stat-card"><div class="stat-icon">${icons.students}</div><div class="stat-value">${students.length}</div><div class="stat-label">Registrados</div></div>
        <div class="stat-card"><div class="stat-icon">${icons.lessons}</div><div class="stat-value">${totalEnrollments}</div><div class="stat-label">Inscripciones</div></div>
        <div class="stat-card"><div class="stat-icon">${icons.lock}</div><div class="stat-value">${blockedStudents}</div><div class="stat-label">Bloqueados</div></div>
      </div>
      ${students.length === 0 ? '<div class="empty-state"><h3>No hay estudiantes registrados</h3></div>' : `
        <div style="display:flex;flex-direction:column;gap:12px">
          ${students.map(s => `
            <div class="card card-gold" style="display:flex;align-items:center;gap:16px;padding:16px 20px">
              <div class="user-avatar ua-student" style="width:48px;height:48px;border-radius:50%;background:var(--gold-gradient);color:#0c0e14;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px;flex-shrink:0">${s.name.charAt(0).toUpperCase()}</div>
              <div style="flex:1">
                <div style="font-weight:600;font-size:15px">${s.name}</div>
                <div style="font-size:13px;color:var(--text-muted)">@${s.username} · ${s.email}</div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:4px">
                  ${icons.lessons} Inscrito en ${courses.filter(c => c.students.some(st => st.studentId === s.id || st.studentEmail === s.email)).length} cursos
                </div>
              </div>
              <span class="badge badge-student" style="flex-shrink:0">Estudiante</span>
            </div>
          `).join('')}
        </div>
      `}
    `
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Ocurrió un error</h3><p>${err.message}</p></div>`
  }
}
