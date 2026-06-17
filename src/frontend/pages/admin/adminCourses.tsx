// @ts-nocheck
import { courseService } from '../../../backend/services/courseService.js'
import { icons } from '../../components/icons.js'

export async function renderAdminCourses(mainContent) {
  mainContent.innerHTML = '<div class="empty-state"><h3>Cargando cursos...</h3></div>'
  try {
    const courses = await courseService.getAllCourses()
    mainContent.innerHTML = `
      <div class="section-title">${icons.lessons} <span class="gold">Todos los Cursos</span></div>
      ${courses.length === 0 ? '<div class="empty-state"><h3>No hay cursos creados</h3></div>' : `
        <div class="course-grid">
          ${courses.map(c => `
            <div class="course-card">
              <div class="course-card-body">
                <div class="course-card-title">${c.title}</div>
                <div class="course-card-desc">${c.description}</div>
                <div class="course-card-meta">
                  <span>${icons.lessons} ${c.lessons.length} lecciones</span>
                  <span>${icons.students} ${c.students.length} estudiantes</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    `
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Error</h3><p>${err.message}</p></div>`
  }
}
