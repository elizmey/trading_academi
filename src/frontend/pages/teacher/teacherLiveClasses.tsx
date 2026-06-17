// @ts-nocheck
import { dbService } from '../../../backend/services/dbService.js'
import { openModal, closeModal } from '../../components/modal.js'
import { showToast } from '../../components/toast.js'
import { icons } from '../../components/icons.js'

const platforms = [
  { id: 'zoom', name: 'Zoom', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10zM12 6v12M6 12h12" stroke="currentColor" stroke-width="0" fill="currentColor"/><path d="M24 12c0 6.627-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0s12 5.373 12 12z" fill="none"/><path d="M7.5 9.5h5.25a2.25 2.25 0 010 4.5H9l3.75 3M9 14h3.75a2.25 2.25 0 010 4.5H7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>' },
  { id: 'meet', name: 'Google Meet', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M15 9l3-3v12l-3-3" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>' },
  { id: 'youtube', name: 'YouTube Live', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>' },
  { id: 'twitch', name: 'Twitch', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z"/></svg>' },
]

function generatePlatformLink(platform, title) {
  const slug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
  const id = Math.random().toString(36).substring(2, 10)
  switch (platform) {
    case 'zoom': return `https://zoom.us/j/${id}?pwd=ta${Math.random().toString(36).substring(2, 8)}`
    case 'meet': return `https://meet.google.com/${id.substring(0, 3)}-${id.substring(3, 7)}-${id.substring(7, 10)}`
    case 'youtube': return `https://youtube.com/live/${id}`
    case 'twitch': return `https://twitch.tv/tradingacademy/${slug}`
    default: return ''
  }
}

export async function renderTeacherLiveClasses(mainContent, headerActions, userProfile) {
  headerActions.innerHTML = `
    <button class="btn btn-gold-premium btn-sm" id="startLiveClassBtn">
      ${icons.add} Iniciar Clase en Vivo
    </button>
  `

  mainContent.innerHTML = `<div class="empty-state"><h3>Cargando clases en vivo...</h3></div>`
  try {
    const classes = await dbService.getTeacherMeetings(userProfile.id)
    const liveClasses = (classes || []).filter(c => c.isLiveClass)
    const now = new Date()

    mainContent.innerHTML = `
      <div class="section-title">${icons.meetings} <span class="gold">Clases en Vivo</span></div>
      <p style="color:var(--text-muted);margin-bottom:24px;font-size:13px">Crea clases en vivo con soporte para múltiples plataformas. Tus estudiantes recibirán el enlace automáticamente.</p>
      ${liveClasses.length === 0
        ? '<div class="empty-state"><h3>No hay clases en vivo programadas</h3><p>Crea tu primera clase en vivo para conectar con tus estudiantes en tiempo real.</p></div>'
        : `<div class="live-classes-list">${liveClasses.map(c => {
            const classDate = new Date(c.date)
            const isActive = classDate.toDateString() === now.toDateString()
            const isPast = classDate < now
            const plat = platforms.find(p => p.id === c.platform)
            return `
              <div class="live-class-card ${isActive ? 'live-class-active' : ''} ${isPast ? 'live-class-past' : ''}">
                <div class="live-class-header">
                  <div class="live-class-platform">${plat ? plat.icon : icons.meetings}</div>
                  <div class="live-class-status">
                    ${isActive ? '<span class="live-badge-live"><span class="live-dot"></span> EN VIVO</span>' : isPast ? '<span class="live-badge-ended">Finalizada</span>' : '<span class="live-badge-scheduled">Programada</span>'}
                  </div>
                </div>
                <h3 class="live-class-title">${c.title}</h3>
                <div class="live-class-meta">
                  <span>${icons.calendar} ${new Date(c.date).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
                  <span>${icons.clock} ${c.time}</span>
                  <span>${plat ? plat.name : '—'}</span>
                </div>
                ${c.link ? `
                <div class="live-class-link-row">
                  <input type="text" class="live-class-link-input" value="${c.link}" readonly>
                  <button class="btn btn-sm btn-outline copy-link-btn" data-link="${c.link}">${icons.link} Copiar</button>
                </div>` : ''}
                <div class="live-class-actions">
                  ${isActive ? `<a href="${c.link || '#'}" target="_blank" class="btn btn-gold-premium btn-sm">${iPlay} Unirse a la Clase</a>` : ''}
                  <button class="btn btn-outline btn-sm delete-class-btn" data-id="${c.id}">${icons.trash}</button>
                </div>
              </div>
            `
          }).join('')}</div>`
      }
    `

    document.querySelectorAll('.copy-link-btn').forEach(b => {
      b.addEventListener('click', () => {
        navigator.clipboard.writeText(b.dataset.link)
          .then(() => showToast('Enlace copiado al portapapeles', 'success'))
          .catch(() => showToast('No se pudo copiar el enlace', 'error'))
      })
    })

    document.querySelectorAll('.delete-class-btn').forEach(b => {
      b.addEventListener('click', async () => {
        if (!confirm('¿Eliminar esta clase en vivo?')) return
        await dbService.deleteMeeting(b.dataset.id)
        showToast('Clase eliminada', 'success')
        renderTeacherLiveClasses(mainContent, headerActions, userProfile)
      })
    })

    document.getElementById('startLiveClassBtn').addEventListener('click', () => showStartLiveClassModal(userProfile, () => renderTeacherLiveClasses(mainContent, headerActions, userProfile)))

  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Ocurrió un error</h3><p>${err.message}</p></div>`
  }
}

function showStartLiveClassModal(userProfile, onCreated) {
  const minDate = new Date().toISOString().split('T')[0]
  openModal(`
    <div class="modal-header"><h2>Iniciar Clase en Vivo</h2><button class="modal-close" onclick="closeModal()">✕</button></div>
    <form id="startLiveClassForm">
      <div class="form-group-custom">
        <input type="text" id="liveClassTitle" required placeholder=" ">
        <label>Título de la Clase</label>
      </div>
      <div class="form-group-custom">
        <input type="date" id="liveClassDate" value="${minDate}" required>
        <label>Fecha</label>
      </div>
      <div class="form-group-custom">
        <input type="time" id="liveClassTime" value="${new Date().toTimeString().substring(0, 5)}" required>
        <label>Hora</label>
      </div>
      <div class="form-group-custom">
        <select id="liveClassPlatform" required>
          <option value="">Selecciona una plataforma</option>
          ${platforms.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
        </select>
        <label>Plataforma de Transmisión</label>
      </div>
      <div class="live-platform-info" id="platformInfo" style="display:none;padding:12px;background:rgba(197,160,55,0.06);border-radius:8px;border:1px solid var(--border-gold);margin-bottom:12px;font-size:12px;color:var(--text-muted)">
        El enlace de la clase se generará automáticamente según la plataforma seleccionada.
      </div>
      <button type="submit" class="btn btn-gold-premium" style="width:100%;justify-content:center">${iPlay} Iniciar Clase en Vivo</button>
    </form>
  `)

  document.getElementById('liveClassPlatform').addEventListener('change', function() {
    const info = document.getElementById('platformInfo')
    info.style.display = this.value ? 'block' : 'none'
    if (this.value) {
      const plat = platforms.find(p => p.id === this.value)
      info.innerHTML = `<strong>${plat ? plat.name : ''}:</strong> Se generará un enlace único para la clase. Compártelo con tus estudiantes para que puedan unirse.`
    }
  })

  document.getElementById('startLiveClassForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    const title = document.getElementById('liveClassTitle').value.trim()
    const dateStr = document.getElementById('liveClassDate').value
    const time = document.getElementById('liveClassTime').value
    const platform = document.getElementById('liveClassPlatform').value

    if (!title) return showToast('Ingresa un título para la clase', 'error')
    if (!platform) return showToast('Selecciona una plataforma de transmisión', 'error')

    const link = generatePlatformLink(platform, title)
    try {
      await dbService.createMeeting(userProfile.id, title, new Date(dateStr).toISOString(), time, link, { isLiveClass: true, platform })
      showToast('Clase en vivo creada exitosamente', 'success')
      closeModal()
      if (onCreated) onCreated()
    } catch (err) {
      showToast(err.message || 'Error al crear la clase', 'error')
    }
  })
}

const iPlay = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>'
