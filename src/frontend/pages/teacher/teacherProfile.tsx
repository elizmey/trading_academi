// @ts-nocheck
import { icons } from '../../components/icons.js'

export async function renderTeacherProfile(mainContent, userProfile) {
  mainContent.innerHTML = `
    <div class="section-title">${icons.profile} <span class="gold">Mi Perfil</span></div>
    <div class="profile-card">
      <div class="profile-header">
        <div class="profile-avatar-large" style="background:var(--gold-gradient);color:#0c0e14">${userProfile.name.charAt(0).toUpperCase()}</div>
        <div class="profile-info">
          <h2>${userProfile.name}</h2>
          <span class="badge badge-${userProfile.role}">Profesor</span>
        </div>
      </div>
      <div class="profile-details">
        <div class="detail-row">
          <span class="detail-label">${icons.mail} Correo</span>
          <span class="detail-value">${userProfile.email}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">${icons.users} Usuario</span>
          <span class="detail-value">@${userProfile.username}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">${icons.teacher} Rol</span>
          <span class="detail-value"><span class="badge badge-${userProfile.role}">Profesor</span></span>
        </div>
        <div class="detail-row">
          <span class="detail-label">${icons.calendar} Miembro desde</span>
          <span class="detail-value">${new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long' })}</span>
        </div>
      </div>
    </div>
  `
}
