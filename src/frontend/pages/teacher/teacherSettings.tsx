// @ts-nocheck
import { icons } from '../../components/icons.js'
import { showToast } from '../../components/toast.js'

function loadSettings(userId) {
  try { return JSON.parse(localStorage.getItem('settings_' + userId)) || {} } catch { return {} }
}
function saveSettings(userId, data) {
  localStorage.setItem('settings_' + userId, JSON.stringify(data))
}

export async function renderTeacherSettings(mainContent, userProfile) {
  const saved = loadSettings(userProfile.id)
  const bio = saved.bio || 'Profesor de trading con experiencia en mercados financieros. Especialista en análisis técnico y gestión de riesgo.'
  const phone = saved.phone || ''
  const lang = saved.lang || 'es'

  mainContent.innerHTML = `
    <div class="section-title">${icons.settings} <span class="gold">Configuración</span></div>
    <div class="grid grid-2">
      <div class="card card-gold">
        <h3 style="font-size:16px;margin-bottom:16px;font-weight:600">${icons.profile} Perfil Público</h3>
        <div class="form-group-custom">
          <input type="text" id="teacherDisplayName" value="${userProfile.name}" placeholder=" ">
          <label>Nombre Visible</label>
        </div>
        <div class="form-group-custom">
          <textarea id="teacherBio" placeholder=" ">${bio}</textarea>
          <label>Biografía</label>
        </div>
        <div class="form-group-custom">
          <input type="tel" id="teacherPhone" value="${phone}" placeholder=" ">
          <label>Teléfono (opcional)</label>
        </div>
        <div class="form-group-custom">
          <select id="teacherLang" style="width:100%;padding:14px 16px;background:var(--bg-input);border:1px solid var(--border-color);border-radius:8px;color:var(--text-primary);font-size:14px">
            <option value="es" ${lang === 'es' ? 'selected' : ''}>Español</option>
            <option value="en" ${lang === 'en' ? 'selected' : ''}>English</option>
          </select>
          <label>Idioma</label>
        </div>
        <button class="btn btn-gold-premium btn-sm" id="saveProfileBtn">${icons.check} Guardar Perfil</button>
      </div>
      <div class="card card-gold">
        <h3 style="font-size:16px;margin-bottom:16px;font-weight:600">${icons.lock} Seguridad</h3>
        <div class="form-group-custom">
          <input type="password" id="teacherNewPass" placeholder=" ">
          <label>Nueva Contraseña</label>
        </div>
        <div class="form-group-custom">
          <input type="password" id="teacherConfirmPass" placeholder=" ">
          <label>Confirmar Contraseña</label>
        </div>
        <button class="btn btn-gold-premium btn-sm" id="changePassBtn">${icons.check} Cambiar Contraseña</button>
        <hr style="border-color:var(--border-color);margin:24px 0">
        <h3 style="font-size:16px;margin-bottom:12px;font-weight:600">${icons.info} Zona de Peligro</h3>
        <button class="btn btn-danger btn-sm" id="resetDataBtn">${icons.trash} Restablecer Datos de Demo</button>
      </div>
    </div>
  `

  document.getElementById('saveProfileBtn').addEventListener('click', () => {
    const name = document.getElementById('teacherDisplayName').value.trim()
    const bio = document.getElementById('teacherBio').value.trim()
    const phone = document.getElementById('teacherPhone').value.trim()
    const lang = document.getElementById('teacherLang').value
    saveSettings(userProfile.id, { bio, phone, lang })
    userProfile.name = name
    document.getElementById('sidebarName').textContent = name
    showToast('Perfil guardado correctamente', 'success')
  })

  document.getElementById('changePassBtn').addEventListener('click', () => {
    const np = document.getElementById('teacherNewPass').value
    const cp = document.getElementById('teacherConfirmPass').value
    if (!np) return showToast('Ingresa una contraseña nueva', 'error')
    if (np !== cp) return showToast('Las contraseñas no coinciden', 'error')
    if (np.length < 6) return showToast('La contraseña debe tener al menos 6 caracteres', 'error')
    showToast('Contraseña cambiada exitosamente (modo demo)', 'success')
    document.getElementById('teacherNewPass').value = ''
    document.getElementById('teacherConfirmPass').value = ''
  })

  document.getElementById('resetDataBtn').addEventListener('click', () => {
    if (!confirm('¿Restablecer todos los datos de demo? Se perderán los cambios.')) return
    const keys = ['db_lessons', 'db_tasks', 'db_meetings', 'db_announcements', 'db_submissions', 'demo_courses']
    keys.forEach(k => localStorage.removeItem(k))
    showToast('Datos de demo restablecidos. Recarga la página.', 'success')
  })
}
