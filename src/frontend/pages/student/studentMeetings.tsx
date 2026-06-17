// @ts-nocheck
import { icons } from '../../components/icons.js'
import { dbService } from '../../../backend/services/dbService.js'

export async function renderStudentMeetings(mainContent) {
  mainContent.innerHTML = `<div class="empty-state"><h3>Cargando información...</h3></div>`
  try {
    const meetings = await dbService.getMeetings()
    const nextMeetings = meetings.filter(m => new Date(m.date) >= new Date().setHours(0, 0, 0, 0))
    const pastMeetings = meetings.filter(m => new Date(m.date) < new Date().setHours(0, 0, 0, 0))

    mainContent.innerHTML = `
      <div class="section-title">${icons.meetings} <span class="gold">Reuniones</span></div>
      <div class="tabs">
        <button class="tab active" data-v="upcoming">Próximas (${nextMeetings.length})</button>
        <button class="tab" data-v="past">Anteriores (${pastMeetings.length})</button>
      </div>
      <div id="meetingsContainer">
        ${nextMeetings.length === 0 ? '<div class="empty-state"><h3>No hay reuniones próximas</h3></div>' :
          nextMeetings.map(m => `
            <div class="meeting-item">
              <div class="meeting-title">${m.title}</div>
              <div class="meeting-meta">
                <span>${icons.teacher} ${m.profiles ? m.profiles.name : 'Profesor'}</span>
                <span>${icons.calendar} ${new Date(m.date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                <span>${icons.clock} ${m.time}</span>
              </div>
              ${m.link ? `<div style="margin-top:14px"><a href="${m.link}" target="_blank" class="btn btn-gold-premium btn-sm">${icons.link} Unirse a la Reunión</a></div>` : ''}
            </div>
          `).join('')}
      </div>
    `

    document.querySelectorAll('.tab[data-v]').forEach(tab => {
      tab.addEventListener('click', function () {
        document.querySelectorAll('.tab[data-v]').forEach(x => x.classList.remove('active'))
        this.classList.add('active')
        const filter = this.dataset.v
        const items = filter === 'upcoming' ? nextMeetings : pastMeetings
        document.getElementById('meetingsContainer').innerHTML = items.length === 0
          ? '<div class="empty-state"><h3>No hay reuniones</h3></div>'
          : items.map(m => `
              <div class="meeting-item" style="${filter === 'past' ? 'opacity:0.5' : ''}">
                <div class="meeting-title">${m.title}</div>
                <div class="meeting-meta">
                  <span>${icons.teacher} ${m.profiles ? m.profiles.name : 'Profesor'}</span>
                  <span>${icons.calendar} ${new Date(m.date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  <span>${icons.clock} ${m.time}</span>
                </div>
              </div>
            `).join('')
      })
    })
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Ocurrió un error</h3><p>${err.message}</p></div>`
  }
}
