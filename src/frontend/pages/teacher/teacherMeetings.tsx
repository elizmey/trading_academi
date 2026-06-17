// @ts-nocheck
import { dbService } from '../../../backend/services/dbService.js'
import { openModal, closeModal } from '../../components/modal.js'
import { showToast } from '../../components/toast.js'
import { icons } from '../../components/icons.js'

export async function renderTeacherMeetings(mainContent, headerActions, userProfile) {
  headerActions.innerHTML = ''
  const btn = document.createElement('button')
  btn.className = 'btn btn-gold-premium btn-sm'
  btn.textContent = '+ Nueva Reunión'
  btn.addEventListener('click', () => showAddMeetingModal(userProfile))
  headerActions.appendChild(btn)

  mainContent.innerHTML = `<div class="empty-state"><h3>Cargando información...</h3></div>`
  try {
    const meetings = await dbService.getTeacherMeetings(userProfile.id)
    mainContent.innerHTML = `
      <div class="section-title">${icons.meetings} <span class="gold">Reuniones Programadas</span></div>
      ${meetings.length === 0 ? '<div class="empty-state"><h3>No hay reuniones programadas</h3></div>' :
        meetings.map(m => {
          const isPast = new Date(m.date) < new Date().setHours(0, 0, 0, 0)
          return `
            <div class="meeting-item" style="${isPast ? 'opacity:0.5' : ''}">
              <div class="meeting-title">${m.title} ${isPast ? '<span style="color:var(--text-muted);font-size:11px">(Finalizada)</span>' : ''}</div>
              <div class="meeting-meta">
                <span>${icons.calendar} ${new Date(m.date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                <span>${icons.clock} ${m.time}</span>
                ${m.link ? `<a href="${m.link}" target="_blank">${icons.link} Enlace</a>` : ''}
              </div>
              <div class="lesson-actions" style="margin-top:14px; display:flex; gap:8px;">
                <button class="btn btn-outline btn-sm edit-meeting-btn" data-id="${m.id}">${icons.edit} Editar</button>
                <button class="btn btn-danger btn-sm delete-meeting-btn" data-id="${m.id}">${icons.trash}</button>
              </div>
            </div>
          `
        }).join('')}
    `

    document.querySelectorAll('.edit-meeting-btn').forEach(b => {
      b.addEventListener('click', () => {
        const meeting = meetings.find(x => x.id === b.dataset.id)
        if (meeting) showEditMeetingModal(meeting, userProfile)
      })
    })

    document.querySelectorAll('.delete-meeting-btn').forEach(b => {
      b.addEventListener('click', async () => {
        if (!confirm('¿Eliminar esta reunión?')) return
        await dbService.deleteMeeting(b.dataset.id)
        showToast('Reunión eliminada', 'success')
        renderTeacherMeetings(mainContent, headerActions, userProfile)
      })
    })
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Ocurrió un error</h3><p>${err.message}</p></div>`
  }
}

function showAddMeetingModal(userProfile) {
  const minDate = new Date().toISOString().split('T')[0]
  openModal(`
    <div class="modal-header"><h2>Nueva Reunión</h2><button class="modal-close" onclick="closeModal()">✕</button></div>
    <form id="addMeetingForm">
      <div class="form-group-custom">
        <input type="text" id="meetingTitle" required placeholder=" ">
        <label>Título de la Reunión</label>
      </div>
      <div class="form-group-custom">
        <input type="date" id="meetingDate" value="${minDate}" required>
        <label>Fecha</label>
      </div>
      <div class="form-group-custom">
        <input type="time" id="meetingTime" value="18:00" required>
        <label>Hora</label>
      </div>
      <div class="form-group-custom">
        <input type="url" id="meetingLink" placeholder=" ">
        <label>Enlace (opcional)</label>
      </div>
      <button type="submit" class="btn btn-gold-premium" style="width:100%;justify-content:center">Programar Reunión</button>
    </form>
  `)

  document.getElementById('addMeetingForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    const title = document.getElementById('meetingTitle').value.trim()
    const dateStr = document.getElementById('meetingDate').value
    const time = document.getElementById('meetingTime').value
    const link = document.getElementById('meetingLink').value.trim()
    try {
      await dbService.createMeeting(userProfile.id, title, new Date(dateStr).toISOString(), time, link)
      showToast('Reunión programada', 'success')
      closeModal()
      renderTeacherMeetings(document.getElementById('mainContent'), document.getElementById('headerActions'), userProfile)
    } catch (err) {
      showToast(err.message, 'error')
    }
  })
}

function showEditMeetingModal(meeting, userProfile) {
  const formattedDate = new Date(meeting.date).toISOString().split('T')[0]
  openModal(`
    <div class="modal-header"><h2>Editar Reunión</h2><button class="modal-close" onclick="closeModal()">✕</button></div>
    <form id="editMeetingForm">
      <div class="form-group-custom">
        <input type="text" id="editMeetingTitle" value="${meeting.title}" required placeholder=" ">
        <label>Título</label>
      </div>
      <div class="form-group-custom">
        <input type="date" id="editMeetingDate" value="${formattedDate}" required>
        <label>Fecha</label>
      </div>
      <div class="form-group-custom">
        <input type="time" id="editMeetingTime" value="${meeting.time}" required>
        <label>Hora</label>
      </div>
      <div class="form-group-custom">
        <input type="url" id="editMeetingLink" value="${meeting.link || ''}" placeholder=" ">
        <label>Enlace</label>
      </div>
      <button type="submit" class="btn btn-gold-premium" style="width:100%;justify-content:center">Guardar</button>
    </form>
  `)

  document.getElementById('editMeetingForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    const title = document.getElementById('editMeetingTitle').value.trim()
    const dateStr = document.getElementById('editMeetingDate').value
    const time = document.getElementById('editMeetingTime').value
    const link = document.getElementById('editMeetingLink').value.trim()
    try {
      await dbService.updateMeeting(meeting.id, title, new Date(dateStr).toISOString(), time, link)
      showToast('Reunión actualizada', 'success')
      closeModal()
      renderTeacherMeetings(document.getElementById('mainContent'), document.getElementById('headerActions'), userProfile)
    } catch (err) {
      showToast(err.message, 'error')
    }
  })
}
