// @ts-nocheck
import { dbService } from '../../../backend/services/dbService.js'
import { icons } from '../../components/icons.js'

export async function renderAdminLessons(mainContent) {
  mainContent.innerHTML = `<div class="empty-state"><h3>Cargando información...</h3></div>`
  try {
    const lessons = await dbService.getLessons()
    mainContent.innerHTML = `
      <div class="section-title">${icons.lessons} <span class="gold">Todas las Lecciones</span></div>
      ${lessons.length === 0 ? '<div class="empty-state"><h3>No hay lecciones aún</h3></div>' :
        lessons.map(l => `
          <div class="lesson-item">
            <div class="lesson-title">${l.title}</div>
            <div class="lesson-meta">
              <span>${icons.teacher} ${l.profiles ? l.profiles.name : 'Desconocido'}</span>
              <span>${icons.calendar} ${new Date(l.date).toLocaleDateString('es-ES')}</span>
            </div>
            <div style="font-size:13px;color:var(--text-secondary);margin-top:8px">${l.content}</div>
          </div>
        `).join('')}
    `
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Ocurrió un error</h3><p>${err.message}</p></div>`
  }
}
