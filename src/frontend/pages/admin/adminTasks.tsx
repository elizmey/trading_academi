// @ts-nocheck
import { dbService } from '../../../backend/services/dbService.js'
import { icons } from '../../components/icons.js'

export async function renderAdminTasks(mainContent) {
  mainContent.innerHTML = `<div class="empty-state"><h3>Cargando información...</h3></div>`
  try {
    const tasks = await dbService.getTasks()
    mainContent.innerHTML = `
      <div class="section-title">${icons.tasks} <span class="gold">Todas las Tareas</span></div>
      ${tasks.length === 0 ? '<div class="empty-state"><h3>No hay tareas</h3></div>' :
        tasks.map(t => `
          <div class="task-item">
            <div class="task-title">${t.title}</div>
            <div class="task-meta">
              <span>${icons.teacher} ${t.profiles ? t.profiles.name : 'Desconocido'}</span>
              <span>${icons.calendar} Vence: ${new Date(t.due_date).toLocaleDateString('es-ES')}</span>
            </div>
            <div class="task-desc">${t.description}</div>
          </div>
        `).join('')}
    `
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Ocurrió un error</h3><p>${err.message}</p></div>`
  }
}
