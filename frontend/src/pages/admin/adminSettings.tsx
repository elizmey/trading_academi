// @ts-nocheck
import { icons } from '../../components/icons.js'
import { showToast } from '../../components/toast.js'

export async function renderAdminSettings(mainContent) {
  const saved = (() => { try { return JSON.parse(localStorage.getItem('admin_settings')) || {} } catch { return {} } })()

  mainContent.innerHTML = `
    <div class="section-title">${icons.settings} <span class="gold">Configuración del Sistema</span></div>
    <div class="grid grid-2">
      <div class="card card-gold">
        <h3 style="font-size:16px;margin-bottom:16px;font-weight:600">${icons.info} Información General</h3>
        <div class="form-group-custom">
          <input type="text" id="siteName" value="${saved.siteName || 'Premium Trading Academy'}" placeholder=" ">
          <label>Nombre del Sitio</label>
        </div>
        <div class="form-group-custom">
          <textarea id="siteDesc" placeholder=" ">${saved.siteDesc || 'Plataforma educativa premium de trading con lecciones, tareas y reuniones en vivo para estudiantes y profesores.'}</textarea>
          <label>Descripción del Sitio</label>
        </div>
        <div class="form-group-custom">
          <input type="text" id="siteEmail" value="${saved.siteEmail || 'contacto@tradingacademy.com'}" placeholder=" ">
          <label>Correo de Contacto</label>
        </div>
        <button class="btn btn-gold-premium btn-sm" id="saveSiteBtn">${icons.check} Guardar Cambios</button>
      </div>
      <div class="card card-gold">
        <h3 style="font-size:16px;margin-bottom:16px;font-weight:600">${icons.lock} Seguridad</h3>
        <div class="form-group-custom">
          <input type="password" id="newAdminPass" placeholder=" ">
          <label>Nueva Contraseña Maestra</label>
        </div>
        <div class="form-group-custom">
          <input type="password" id="confirmAdminPass" placeholder=" ">
          <label>Confirmar Contraseña</label>
        </div>
        <button class="btn btn-gold-premium btn-sm" id="changeAdminPassBtn">${icons.check} Actualizar Contraseña</button>
        <hr style="border-color:var(--border-color);margin:24px 0">
        <h3 style="font-size:16px;margin-bottom:12px;font-weight:600">${icons.trash} Mantenimiento</h3>
        <button class="btn btn-danger btn-sm" id="resetAllBtn" style="width:100%;justify-content:center">${icons.trash} Restablecer Todos los Datos Demo</button>
        <p style="font-size:11px;color:var(--text-muted);margin-top:8px">Esto eliminará todas las lecciones, tareas, reuniones, anuncios y cursos de demo.</p>
      </div>
    </div>
  `

  document.getElementById('saveSiteBtn').addEventListener('click', () => {
    const data = {
      siteName: document.getElementById('siteName').value.trim(),
      siteDesc: document.getElementById('siteDesc').value.trim(),
      siteEmail: document.getElementById('siteEmail').value.trim()
    }
    localStorage.setItem('admin_settings', JSON.stringify(data))
    showToast('Configuración guardada correctamente', 'success')
  })

  document.getElementById('changeAdminPassBtn').addEventListener('click', () => {
    const np = document.getElementById('newAdminPass').value
    const cp = document.getElementById('confirmAdminPass').value
    if (!np) return showToast('Ingresa una contraseña nueva', 'error')
    if (np !== cp) return showToast('Las contraseñas no coinciden', 'error')
    if (np.length < 6) return showToast('La contraseña debe tener al menos 6 caracteres', 'error')
    showToast('Contraseña maestra actualizada (modo demo)', 'success')
    document.getElementById('newAdminPass').value = ''
    document.getElementById('confirmAdminPass').value = ''
  })

  document.getElementById('resetAllBtn').addEventListener('click', () => {
    if (!confirm('¿Estás seguro? Se eliminarán TODOS los datos de demo.')) return
    if (!confirm('Esta acción no se puede deshacer. ¿Continuar?')) return
    const keys = ['db_lessons', 'db_tasks', 'db_meetings', 'db_announcements', 'db_submissions', 'demo_courses', 'admin_settings']
    keys.forEach(k => localStorage.removeItem(k))
    showToast('Todos los datos de demo han sido restablecidos. Recarga la página.', 'success')
  })
}
