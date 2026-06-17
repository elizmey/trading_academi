// @ts-nocheck
import { dbService } from '../../../backend/services/dbService.js'
import { openModal, closeModal } from '../../components/modal.js'
import { showToast } from '../../components/toast.js'
import { icons } from '../../components/icons.js'

export async function renderTeacherTasks(mainContent, headerActions, userProfile) {
  headerActions.innerHTML = ''
  const btn = document.createElement('button')
  btn.className = 'btn btn-gold-premium btn-sm'
  btn.textContent = '+ Nueva Tarea'
  btn.addEventListener('click', () => showAddTaskModal(userProfile))
  headerActions.appendChild(btn)

  mainContent.innerHTML = `<div class="empty-state"><h3>Cargando información...</h3></div>`
  try {
    const tasks = await dbService.getTeacherTasks(userProfile.id)
    const subs = await dbService.getAllSubmissionsSummary()

    mainContent.innerHTML = `
      <div class="section-title">${icons.tasks} <span class="gold">Tareas Asignadas</span></div>
      ${tasks.length === 0 ? '<div class="empty-state"><h3>No has creado tareas aún</h3></div>' :
        tasks.map(t => {
          const taskSubs = (subs || []).filter(s => s.task_id === t.id)
          const graded = taskSubs.filter(s => s.grade !== null).length
          const isOverdue = new Date(t.due_date) < new Date()
          return `
            <div class="task-item">
              <div class="task-title">${t.title} ${isOverdue ? '<span style="color:#e74c3c;font-size:11px">(Vencida)</span>' : ''}</div>
              <div class="task-meta">
                <span>${icons.calendar} Vence: ${new Date(t.due_date).toLocaleDateString('es-ES')}</span>
                <span>${icons.dashboard} Entregas: ${taskSubs.length} | Calificadas: ${graded}</span>
              </div>
              <div class="task-desc">${t.description}</div>
              <div style="margin-top:14px; display:flex; gap:8px;">
                <button class="btn btn-outline btn-sm view-submissions-btn" data-id="${t.id}">${icons.tasks} Ver Entregas (${taskSubs.length})</button>
                <button class="btn btn-outline btn-sm edit-task-btn" data-id="${t.id}">${icons.edit} Editar</button>
                <button class="btn btn-danger btn-sm delete-task-btn" data-id="${t.id}">${icons.trash}</button>
              </div>
            </div>
          `
        }).join('')}
    `

    document.querySelectorAll('.view-submissions-btn').forEach(b => {
      b.addEventListener('click', () => viewSubmissions(b.dataset.id))
    })

    document.querySelectorAll('.edit-task-btn').forEach(b => {
      b.addEventListener('click', () => {
        const task = tasks.find(x => x.id === b.dataset.id)
        if (task) showEditTaskModal(task, userProfile)
      })
    })

    document.querySelectorAll('.delete-task-btn').forEach(b => {
      b.addEventListener('click', async () => {
        if (!confirm('¿Eliminar esta tarea?')) return
        await dbService.deleteTask(b.dataset.id)
        showToast('Tarea eliminada', 'success')
        renderTeacherTasks(mainContent, headerActions, userProfile)
      })
    })
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Ocurrió un error</h3><p>${err.message}</p></div>`
  }
}

function showAddTaskModal(userProfile) {
  const minDate = new Date(Date.now() + 86400000).toISOString().split('T')[0]
  openModal(`
    <div class="modal-header"><h2>Nueva Tarea</h2><button class="modal-close" onclick="closeModal()">✕</button></div>
    <form id="addTaskForm">
      <div class="form-group-custom">
        <input type="text" id="taskTitle" required placeholder=" ">
        <label>Título de la Tarea</label>
      </div>
      <div class="form-group-custom">
        <textarea id="taskDesc" required placeholder=" "></textarea>
        <label>Descripción detallada</label>
      </div>
      <div class="form-group-custom">
        <input type="date" id="taskDue" value="${minDate}" required>
        <label>Fecha de Entrega</label>
      </div>
      <button type="submit" class="btn btn-gold-premium" style="width:100%;justify-content:center">Crear Tarea</button>
    </form>
  `)

  document.getElementById('addTaskForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    const title = document.getElementById('taskTitle').value.trim()
    const description = document.getElementById('taskDesc').value.trim()
    const dueStr = document.getElementById('taskDue').value
    try {
      await dbService.createTask(userProfile.id, title, description, new Date(dueStr).toISOString())
      showToast('Tarea creada', 'success')
      closeModal()
      renderTeacherTasks(document.getElementById('mainContent'), document.getElementById('headerActions'), userProfile)
    } catch (err) {
      showToast(err.message, 'error')
    }
  })
}

function showEditTaskModal(task, userProfile) {
  const formattedDate = new Date(task.due_date).toISOString().split('T')[0]
  openModal(`
    <div class="modal-header"><h2>Editar Tarea</h2><button class="modal-close" onclick="closeModal()">✕</button></div>
    <form id="editTaskForm">
      <div class="form-group-custom">
        <input type="text" id="editTaskTitle" value="${task.title}" required placeholder=" ">
        <label>Título</label>
      </div>
      <div class="form-group-custom">
        <textarea id="editTaskDesc" required placeholder=" ">${task.description}</textarea>
        <label>Descripción</label>
      </div>
      <div class="form-group-custom">
        <input type="date" id="editTaskDue" value="${formattedDate}">
        <label>Fecha de Entrega</label>
      </div>
      <button type="submit" class="btn btn-gold-premium" style="width:100%;justify-content:center">Guardar</button>
    </form>
  `)

  document.getElementById('editTaskForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    const title = document.getElementById('editTaskTitle').value.trim()
    const description = document.getElementById('editTaskDesc').value.trim()
    const dueStr = document.getElementById('editTaskDue').value
    try {
      await dbService.updateTask(task.id, title, description, new Date(dueStr).toISOString())
      showToast('Tarea actualizada', 'success')
      closeModal()
      renderTeacherTasks(document.getElementById('mainContent'), document.getElementById('headerActions'), userProfile)
    } catch (err) {
      showToast(err.message, 'error')
    }
  })
}

async function viewSubmissions(taskId) {
  openModal(`<div class="modal-header"><h2>Cargando entregas...</h2></div>`)
  try {
    const subs = await dbService.getTaskSubmissions(taskId)
    const contentHtml = subs.length === 0 ? '<p style="color:var(--text-muted)">No hay entregas aún</p>' :
      subs.map(s => `
        <div class="submission-item">
          <div class="sub-student">${icons.students} ${s.profiles ? s.profiles.name : 'Desconocido'}</div>
          <div class="sub-content" style="white-space: pre-wrap; margin-top:8px; font-size:13px; color:var(--text-secondary);">${s.content}</div>
          <div class="sub-meta" style="margin-top:12px; display:flex; gap:12px; align-items:center;">
            <span>${icons.calendar} ${new Date(s.submitted_at).toLocaleDateString('es-ES')}</span>
            <span class="grade-badge ${s.grade === null ? 'pending' : 'graded'}">${s.grade === null ? 'Sin calificar' : 'Calificado: ' + s.grade + '/100'}</span>
          </div>
          ${s.grade === null ? `
            <div style="margin-top:12px;display:flex;gap:8px;align-items:center">
              <input type="number" id="gradeInput_${s.id}" min="0" max="100" placeholder="Nota" style="width:80px;padding:8px 12px;background:var(--bg-input);border:1px solid var(--border-color);border-radius:6px;color:var(--text-primary);font-size:13px">
              <button class="btn btn-gold-premium btn-sm grade-sub-btn" data-sub-id="${s.id}">Calificar</button>
            </div>` : ''}
        </div>
      `).join('')

    openModal(`
      <div class="modal-header"><h2>Entregas Recibidas</h2><button class="modal-close" onclick="closeModal()">✕</button></div>
      <div style="max-height:60vh; overflow-y:auto; padding-right:5px;">
        ${contentHtml}
      </div>
    `)

    document.querySelectorAll('.grade-sub-btn').forEach(b => {
      b.addEventListener('click', async () => {
        const subId = b.dataset.subId
        const input = document.getElementById(`gradeInput_${subId}`)
        const grade = parseInt(input.value)
        if (isNaN(grade) || grade < 0 || grade > 100) {
          showToast('Ingresa una nota de 0 a 100', 'error')
          return
        }
        try {
          await dbService.gradeSubmission(subId, grade)
          showToast('Calificación guardada', 'success')
          closeModal()
          viewSubmissions(taskId)
        } catch (err) {
          showToast(err.message, 'error')
        }
      })
    })
  } catch (err) {
    showToast(err.message, 'error')
  }
}
