// @ts-nocheck
import { dbService } from '../../../backend/services/dbService.js'
import { openModal, closeModal } from '../../components/modal.js'
import { showToast } from '../../components/toast.js'
import { icons } from '../../components/icons.js'

export async function renderTeacherLessons(mainContent, headerActions, userProfile) {
  headerActions.innerHTML = ''
  const btn = document.createElement('button')
  btn.className = 'btn btn-gold-premium btn-sm'
  btn.textContent = '+ Nueva Lección'
  btn.addEventListener('click', () => showAddLessonModal(userProfile))
  headerActions.appendChild(btn)

  mainContent.innerHTML = `<div class="empty-state"><h3>Cargando información...</h3></div>`
  try {
    const lessons = await dbService.getTeacherLessons(userProfile.id)
    mainContent.innerHTML = `
      <div class="section-title">${icons.lessons} <span class="gold">Mis Lecciones</span></div>
      ${lessons.length === 0 ? '<div class="empty-state"><h3>No hay lecciones aún</h3><p style="font-size:13px;margin-top:8px">Crea tu primera lección usando el botón superior</p></div>' :
        lessons.map(l => `
          <div class="lesson-item">
            <div class="lesson-title">${l.title}</div>
            <div class="lesson-meta">
              <span>${icons.calendar} ${new Date(l.date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div style="font-size:13px;color:var(--text-secondary);margin-top:8px">${l.content}</div>
            <div class="lesson-actions" style="margin-top:14px; display:flex; gap:8px;">
              <button class="btn btn-outline btn-sm edit-lesson-btn" data-id="${l.id}">${icons.edit} Editar</button>
              <button class="btn btn-danger btn-sm delete-lesson-btn" data-id="${l.id}">${icons.trash}</button>
            </div>
          </div>
        `).join('')}
    `

    document.querySelectorAll('.edit-lesson-btn').forEach(b => {
      b.addEventListener('click', () => {
        const lesson = lessons.find(x => x.id === b.dataset.id)
        if (lesson) showEditLessonModal(lesson, userProfile)
      })
    })

    document.querySelectorAll('.delete-lesson-btn').forEach(b => {
      b.addEventListener('click', async () => {
        if (!confirm('¿Eliminar esta lección?')) return
        await dbService.deleteLesson(b.dataset.id)
        showToast('Lección eliminada', 'success')
        renderTeacherLessons(mainContent, headerActions, userProfile)
      })
    })
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Ocurrió un error</h3><p>${err.message}</p></div>`
  }
}

function showAddLessonModal(userProfile) {
  openModal(`
    <div class="modal-header"><h2>Nueva Lección</h2><button class="modal-close" onclick="closeModal()">✕</button></div>
    <form id="addLessonForm">
      <div class="form-group-custom">
        <input type="text" id="lessonTitle" required placeholder=" ">
        <label>Título de la Lección</label>
      </div>
      <div class="form-group-custom">
        <textarea id="lessonContent" required placeholder=" "></textarea>
        <label>Contenido</label>
      </div>
      <div class="form-group-custom">
        <input type="date" id="lessonDate" value="${new Date().toISOString().split('T')[0]}" required>
        <label>Fecha de Publicación</label>
      </div>
      <button type="submit" class="btn btn-gold-premium" style="width:100%;justify-content:center">Crear Lección</button>
    </form>
  `)

  document.getElementById('addLessonForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    const title = document.getElementById('lessonTitle').value.trim()
    const content = document.getElementById('lessonContent').value.trim()
    const dateStr = document.getElementById('lessonDate').value
    try {
      await dbService.createLesson(userProfile.id, title, content, new Date(dateStr).toISOString())
      showToast('Lección creada', 'success')
      closeModal()
      renderTeacherLessons(document.getElementById('mainContent'), document.getElementById('headerActions'), userProfile)
    } catch (err) {
      showToast(err.message, 'error')
    }
  })
}

function showEditLessonModal(lesson, userProfile) {
  const formattedDate = new Date(lesson.date).toISOString().split('T')[0]
  openModal(`
    <div class="modal-header"><h2>Editar Lección</h2><button class="modal-close" onclick="closeModal()">✕</button></div>
    <form id="editLessonForm">
      <div class="form-group-custom">
        <input type="text" id="editLessonTitle" value="${lesson.title}" required placeholder=" ">
        <label>Título</label>
      </div>
      <div class="form-group-custom">
        <textarea id="editLessonContent" required placeholder=" ">${lesson.content}</textarea>
        <label>Contenido</label>
      </div>
      <div class="form-group-custom">
        <input type="date" id="editLessonDate" value="${formattedDate}">
        <label>Fecha</label>
      </div>
      <button type="submit" class="btn btn-gold-premium" style="width:100%;justify-content:center">Guardar Cambios</button>
    </form>
  `)

  document.getElementById('editLessonForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    const title = document.getElementById('editLessonTitle').value.trim()
    const content = document.getElementById('editLessonContent').value.trim()
    const dateStr = document.getElementById('editLessonDate').value
    try {
      await dbService.updateLesson(lesson.id, title, content, new Date(dateStr).toISOString())
      showToast('Lección actualizada', 'success')
      closeModal()
      renderTeacherLessons(document.getElementById('mainContent'), document.getElementById('headerActions'), userProfile)
    } catch (err) {
      showToast(err.message, 'error')
    }
  })
}
