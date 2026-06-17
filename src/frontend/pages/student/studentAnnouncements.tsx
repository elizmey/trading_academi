// @ts-nocheck
import { icons } from '../../components/icons.js'
import { dbService } from '../../../backend/services/dbService.js'

export async function renderStudentAnnouncements(mainContent) {
  mainContent.innerHTML = `<div class="empty-state"><h3>Cargando información...</h3></div>`
  try {
    const announces = await dbService.getAnnouncements()
    mainContent.innerHTML = `
      <div class="section-title">${icons.announcements} <span class="gold">Anuncios</span></div>
      ${announces.length === 0 ? '<div class="empty-state"><h3>No hay anuncios</h3></div>' :
        announces.map(a => `
          <div class="announcement-item">
            <div class="announce-text">${a.content}</div>
            <div class="announce-meta">${icons.teacher} ${a.profiles ? a.profiles.name : 'Profesor'} · ${icons.calendar} ${new Date(a.created_at).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</div>
          </div>
        `).join('')}
    `
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Ocurrió un error</h3><p>${err.message}</p></div>`
  }
}
