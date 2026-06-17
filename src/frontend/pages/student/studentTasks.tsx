// @ts-nocheck
import { icons } from '../../components/icons.js'
import { dbService } from '../../../backend/services/dbService.js'
import { openModal, closeModal } from '../../components/modal.js'
import { showToast } from '../../components/toast.js'

export async function renderStudentTasks(mainContent, userProfile) {
  mainContent.innerHTML = `<div class="empty-state"><h3>Cargando información...</h3></div>`
  try {
    const tasks = await dbService.getTasks()
    const mySubs = await dbService.getStudentSubmissions(userProfile.id)
    const subsMap = (mySubs || []).reduce((acc, curr) => {
      acc[curr.task_id] = curr
      return acc
    }, {})

    mainContent.innerHTML = `
      <div class="section-title">${icons.tasks} <span class="gold">Mis Tareas</span></div>
      ${tasks.length === 0 ? '<div class="empty-state"><h3>No hay tareas asignadas</h3></div>' :
        tasks.map(t => {
          const sub = subsMap[t.id]
          const isOverdue = new Date(t.due_date) < new Date()
          const status = sub ? (sub.grade !== null ? `${icons.check} Completada (${sub.grade}/100)` : `${icons.pending} Entregada (sin calificar)`) : `${icons.error} Pendiente`
          return `
            <div class="task-item" style="${!sub && isOverdue ? 'border-color:#c0392b' : ''}">
              <div class="task-title">${t.title} ${!sub && isOverdue ? '<span style="color:#e74c3c;font-size:11px">(Vencida)</span>' : ''}</div>
              <div class="task-meta">
                <span>${icons.teacher} ${t.profiles ? t.profiles.name : 'Profesor'}</span>
                <span>${icons.calendar} Vence: ${new Date(t.due_date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                <span>${icons.dashboard} ${status}</span>
              </div>
              <div class="task-desc">${t.description}</div>
              <div style="margin-top:14px;">
                ${!sub ? `
                  <button class="btn btn-gold-premium btn-sm submit-task-btn" data-id="${t.id}">${icons.submit} Entregar Tarea</button>
                ` : sub.grade === null ? `
                  <button class="btn btn-outline btn-sm submit-task-btn" data-id="${t.id}">${icons.edit} Editar Entrega</button>
                ` : ''}
              </div>
            </div>
          `
        }).join('')}
    `

    document.querySelectorAll('.submit-task-btn').forEach(b => {
      b.addEventListener('click', () => {
        const task = tasks.find(x => x.id === b.dataset.id)
        const sub = subsMap[b.dataset.id]
        showSubmitTaskModal(task, sub, userProfile)
      })
    })
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Ocurrió un error</h3><p>${err.message}</p></div>`
  }
}

function showSubmitTaskModal(task, existingSub, userProfile) {
  openModal(`
    <div class="modal-header"><h2>${existingSub ? 'Editar' : 'Entregar'} Tarea</h2><button class="modal-close" onclick="closeModal()">✕</button></div>
    <form id="submitTaskForm">
      <div class="form-group"><label style="display:block; margin-bottom:8px; font-size:11px; text-transform:uppercase; color:var(--gold-primary); font-weight:700;">Tarea</label><p style="font-size:14px;color:var(--text-secondary); margin-bottom: 20px;">${task.title}</p></div>
      <div class="form-group-custom">
        <textarea id="submitContent" required placeholder=" " style="min-height:120px">${existingSub ? existingSub.content : ''}</textarea>
        <label>Tu Respuesta / Enlace de la tarea</label>
      </div>
      <button type="submit" class="btn btn-gold-premium" style="width:100%;justify-content:center">${existingSub ? 'Actualizar' : 'Entregar'} Tarea</button>
    </form>
  `)

  document.getElementById('submitTaskForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    const content = document.getElementById('submitContent').value.trim()
    try {
      if (existingSub) {
        await dbService.updateSubmission(existingSub.id, content)
        showToast('Entrega actualizada', 'success')
      } else {
        await dbService.submitTask(task.id, userProfile.id, content)
        showToast('Tarea entregada con éxito', 'success')
      }
      closeModal()
      renderStudentTasks(document.getElementById('mainContent'), userProfile)
    } catch (err) {
      showToast(err.message, 'error')
    }
  })
}
