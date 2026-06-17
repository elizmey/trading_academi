// @ts-nocheck
import { dbService } from '../../../backend/services/dbService.js'
import { icons } from '../../components/icons.js'

export async function renderAdminMeetings(mainContent) {
  mainContent.innerHTML = `<div class="empty-state"><h3>Cargando información...</h3></div>`
  try {
    const meetings = await dbService.getMeetings()
    mainContent.innerHTML = `
      <div class="section-title">${icons.meetings} <span class="gold">Todas las Reuniones</span></div>
      ${meetings.length === 0 ? '<div class="empty-state"><h3>No hay reuniones programadas</h3></div>' :
        meetings.map(m => `
          <div class="meeting-item">
            <div class="meeting-title">${m.title}</div>
            <div class="meeting-meta">
              <span>${icons.teacher} ${m.profiles ? m.profiles.name : 'Desconocido'}</span>
              <span>${icons.calendar} ${new Date(m.date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              <span>${icons.clock} ${m.time}</span>
              ${m.link ? `<a href="${m.link}" target="_blank">${icons.link} Enlace</a>` : ''}
            </div>
          </div>
        `).join('')}
    `
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Ocurrió un error</h3><p>${err.message}</p></div>`
  }
}
