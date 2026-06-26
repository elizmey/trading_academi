// @ts-nocheck
import { icons } from '../../components/icons.js'
import { showToast } from '../../components/toast.js'

function loadSettings(userId) {
  try { return JSON.parse(localStorage.getItem('settings_' + userId)) || {} } catch { return {} }
}
function saveSettings(userId, data) {
  localStorage.setItem('settings_' + userId, JSON.stringify(data))
}

export async function renderStudentSettings(mainContent, userProfile) {
  const saved = loadSettings(userProfile.id)
  const displayName = saved.name || userProfile.name
  const email = saved.email || userProfile.email
  const phone = saved.phone || ''
  const lang = saved.lang || 'es'

  mainContent.innerHTML = `
    <div class="section-title">${icons.settings} <span class="gold">Configuración</span></div>
    <div class="grid grid-2">
      <div class="card card-gold">
        <h3 style="font-size:16px;margin-bottom:16px;font-weight:600">${icons.profile} Mi Cuenta</h3>
        <div class="form-group-custom">
          <input type="text" id="studentName" value="${displayName}" placeholder=" ">
          <label>Nombre Completo</label>
        </div>
        <div class="form-group-custom">
          <input type="text" id="studentUsername" value="${userProfile.username}" placeholder=" ">
          <label>Nombre de Usuario</label>
        </div>
        <div class="form-group-custom">
          <input type="email" id="studentEmail" value="${email}" placeholder=" ">
          <label>Correo Electrónico</label>
        </div>
        <div class="form-group-custom">
          <input type="tel" id="studentPhone" value="${phone}" placeholder=" ">
          <label>Teléfono (opcional)</label>
        </div>
        <div class="form-group-custom">
          <select id="studentLang" style="width:100%;padding:14px 16px;background:var(--bg-input);border:1px solid var(--border-color);border-radius:8px;color:var(--text-primary);font-size:14px">
            <option value="es" ${lang === 'es' ? 'selected' : ''}>Español</option>
            <option value="en" ${lang === 'en' ? 'selected' : ''}>English</option>
          </select>
          <label>Idioma</label>
        </div>
        <button class="btn btn-gold-premium btn-sm" id="saveAccountBtn">${icons.check} Actualizar Perfil</button>
      </div>
      <div class="card card-gold">
        <h3 style="font-size:16px;margin-bottom:16px;font-weight:600">${icons.lock} Seguridad</h3>
        <div class="form-group-custom">
          <input type="password" id="studentNewPass" placeholder=" ">
          <label>Nueva Contraseña</label>
        </div>
        <div class="form-group-custom">
          <input type="password" id="studentConfirmPass" placeholder=" ">
          <label>Confirmar Contraseña</label>
        </div>
        <button class="btn btn-gold-premium btn-sm" id="changePassBtn">${icons.check} Cambiar Contraseña</button>
        <hr style="border-color:var(--border-color);margin:24px 0">
        <h3 style="font-size:16px;margin-bottom:12px;font-weight:600">Notificaciones</h3>
        <div style="display:flex;flex-direction:column;gap:10px">
          <label style="display:flex;align-items:center;gap:10px;font-size:13px;cursor:pointer">
            <input type="checkbox" id="notifEmail" checked> Recibir notificaciones por correo
          </label>
          <label style="display:flex;align-items:center;gap:10px;font-size:13px;cursor:pointer">
            <input type="checkbox" id="notifMeeting" checked> Recordatorio de reuniones
          </label>
        </div>
      </div>
    </div>
  `

  document.getElementById('saveAccountBtn').addEventListener('click', () => {
    const name = document.getElementById('studentName').value.trim()
    const email = document.getElementById('studentEmail').value.trim()
    const phone = document.getElementById('studentPhone').value.trim()
    const lang = document.getElementById('studentLang').value
    saveSettings(userProfile.id, { name, email, phone, lang })
    document.getElementById('sidebarName').textContent = name
    showToast('Perfil actualizado correctamente', 'success')
  })

  document.getElementById('changePassBtn').addEventListener('click', () => {
    const np = document.getElementById('studentNewPass').value
    const cp = document.getElementById('studentConfirmPass').value
    if (!np) return showToast('Ingresa una contraseña nueva', 'error')
    if (np !== cp) return showToast('Las contraseñas no coinciden', 'error')
    if (np.length < 6) return showToast('La contraseña debe tener al menos 6 caracteres', 'error')
    showToast('Contraseña cambiada exitosamente (modo demo)', 'success')
    document.getElementById('studentNewPass').value = ''
    document.getElementById('studentConfirmPass').value = ''
  })
}

