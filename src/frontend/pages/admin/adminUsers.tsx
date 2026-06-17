// @ts-nocheck
import { dbService } from '../../../backend/services/dbService.js'
import { openModal, closeModal } from '../../components/modal.js'
import { showToast } from '../../components/toast.js'
import { icons } from '../../components/icons.js'

export async function renderAdminUsers(mainContent) {
  mainContent.innerHTML = `<div class="empty-state"><h3>Cargando información...</h3></div>`
  try {
    const users = await dbService.getUsers()
    const roleName = { admin: 'Admin', teacher: 'Profesor', student: 'Estudiante' }

    mainContent.innerHTML = `
      <div class="section-title">${icons.users} <span class="gold">Gestión de Usuarios</span></div>
      <div class="tabs">
        <button class="tab active" data-ufilter="all">Todos (${users.length})</button>
        <button class="tab" data-ufilter="admin">Admin (${users.filter(u => u.role === 'admin').length})</button>
        <button class="tab" data-ufilter="teacher">Profesores (${users.filter(u => u.role === 'teacher').length})</button>
        <button class="tab" data-ufilter="student">Estudiantes (${users.filter(u => u.role === 'student').length})</button>
      </div>
      <div id="usersList">
        ${users.map(u => `
          <div class="user-item">
            <div class="user-avatar ua-${u.role}">${u.name.charAt(0).toUpperCase()}</div>
            <div class="user-details">
              <div class="uname">${u.name}</div>
              <div class="uinfo">@${u.username} · ${u.email} · <span class="badge badge-${u.role}">${roleName[u.role]}</span></div>
            </div>
            <div class="user-actions">
              <button class="btn btn-outline btn-sm edit-user-btn" data-id="${u.id}">${icons.edit}</button>
            </div>
          </div>
        `).join('')}
      </div>
    `

    document.querySelectorAll('.tab[data-ufilter]').forEach(tab => {
      tab.addEventListener('click', function () {
        document.querySelectorAll('.tab[data-ufilter]').forEach(x => x.classList.remove('active'))
        this.classList.add('active')
        const filter = this.dataset.ufilter
        document.querySelectorAll('#usersList .user-item').forEach(item => {
          if (filter === 'all') {
            item.style.display = 'flex'
          } else {
            item.style.display = item.querySelector(`.badge-${filter}`) ? 'flex' : 'none'
          }
        })
      })
    })

    document.querySelectorAll('.edit-user-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const user = users.find(x => x.id === btn.dataset.id)
        if (user) showEditUserModal(user, mainContent)
      })
    })
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Ocurrió un error</h3><p>${err.message}</p></div>`
  }
}

function showEditUserModal(user, mainContent) {
  openModal(`
    <div class="modal-header">
      <h2>Editar Usuario</h2>
      <button class="modal-close" onclick="closeModal()">${icons.close}</button>
    </div>
    <form id="editUserForm">
      <div class="form-group-custom">
        <input type="text" id="editName" value="${user.name}" required placeholder=" ">
        <label>Nombre Completo</label>
      </div>
      <div class="form-group-custom">
        <input type="text" id="editUsername" value="${user.username}" required placeholder=" ">
        <label>Nombre de Usuario</label>
      </div>
      <div class="form-group-custom">
        <select id="editRole" required>
          <option value="student" ${user.role === 'student' ? 'selected' : ''}>Estudiante</option>
          <option value="teacher" ${user.role === 'teacher' ? 'selected' : ''}>Profesor</option>
          <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Admin</option>
        </select>
        <label>Rol del Usuario</label>
      </div>
      <button type="submit" class="btn btn-gold-premium" style="width:100%;justify-content:center">Guardar Cambios</button>
    </form>
  `)

  document.getElementById('editUserForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    const name = document.getElementById('editName').value.trim()
    const username = document.getElementById('editUsername').value.trim()
    const role = document.getElementById('editRole').value
    try {
      await dbService.updateProfile(user.id, { name, username, role })
      showToast('Usuario actualizado', 'success')
      closeModal()
      renderAdminUsers(mainContent)
    } catch (err) {
      showToast(err.message, 'error')
    }
  })
}
