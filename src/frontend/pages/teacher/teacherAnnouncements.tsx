// @ts-nocheck
import { dbService } from '../../../backend/services/dbService.js'
import { openModal, closeModal } from '../../components/modal.js'
import { showToast } from '../../components/toast.js'
import { icons } from '../../components/icons.js'

export async function renderTeacherAnnouncements(mainContent, headerActions, userProfile) {
  headerActions.innerHTML = ''
  const btn = document.createElement('button')
  btn.className = 'btn btn-gold-premium btn-sm'
  btn.textContent = '+ Nuevo Anuncio'
  btn.addEventListener('click', () => showAddAnnouncementModal(userProfile))
  headerActions.appendChild(btn)

  mainContent.innerHTML = `<div class="empty-state"><h3>Cargando información...</h3></div>`
  try {
    const announces = await dbService.getTeacherAnnouncements(userProfile.id)
    mainContent.innerHTML = `
      <div class="section-title">${icons.announcements} <span class="gold">Mis Anuncios</span></div>
      ${announces.length === 0 ? '<div class="empty-state"><h3>No hay anuncios creados</h3></div>' :
        announces.map(a => `
          <div class="announcement-item">
            <div class="announce-text">${a.content}</div>
            <div class="announce-meta">${icons.calendar} ${new Date(a.created_at).toLocaleString('es-ES')}</div>
            <div style="margin-top:14px;">
              <button class="btn btn-danger btn-sm delete-announce-btn" data-id="${a.id}">${icons.trash} Eliminar</button>
            </div>
          </div>
        `).join('')}
    `

    document.querySelectorAll('.delete-announce-btn').forEach(b => {
      b.addEventListener('click', async () => {
        if (!confirm('¿Eliminar este anuncio?')) return
        await dbService.deleteAnnouncement(b.dataset.id)
        showToast('Anuncio eliminado', 'success')
        renderTeacherAnnouncements(mainContent, headerActions, userProfile)
      })
    })
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Ocurrió un error</h3><p>${err.message}</p></div>`
  }
}

function showAddAnnouncementModal(userProfile) {
  openModal(`
    <div class="modal-header"><h2>Nuevo Anuncio</h2><button class="modal-close" onclick="closeModal()">✕</button></div>
    <form id="addAnnouncementForm">
      <div class="form-group-custom">
        <textarea id="announceContent" required placeholder=" " style="min-height:120px"></textarea>
        <label>Mensaje del Anuncio</label>
      </div>
      <button type="submit" class="btn btn-gold-premium" style="width:100%;justify-content:center">Publicar</button>
    </form>
  `)

  document.getElementById('addAnnouncementForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    const content = document.getElementById('announceContent').value.trim()
    try {
      await dbService.createAnnouncement(userProfile.id, content)
      showToast('Anuncio publicado', 'success')
      closeModal()
      renderTeacherAnnouncements(document.getElementById('mainContent'), document.getElementById('headerActions'), userProfile)
    } catch (err) {
      showToast(err.message, 'error')
    }
  })
}
