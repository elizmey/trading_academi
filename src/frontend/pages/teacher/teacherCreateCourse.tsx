// @ts-nocheck
import { icons } from '../../components/icons.js'
import { openModal, closeModal } from '../../components/modal.js'
import { courseService } from '../../../backend/services/courseService.js'
import { showToast } from '../../components/toast.js'

export function showCreateCourseModal(userProfile) {
  openModal(`
    <div class="modal-header"><h2>${icons.add} Nuevo Curso</h2><button class="modal-close" onclick="closeModal()">✕</button></div>
    <form id="createCourseForm">
      <div class="form-group-custom">
        <input type="text" id="courseTitle" required placeholder=" ">
        <label>Título del Curso</label>
      </div>
      <div class="form-group-custom">
        <textarea id="courseDesc" required placeholder=" " style="min-height:100px"></textarea>
        <label>Descripción del Curso</label>
      </div>
      <button type="submit" class="btn btn-gold-premium" style="width:100%;justify-content:center">${icons.check} Crear Curso</button>
    </form>
  `)

  document.getElementById('createCourseForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    const title = document.getElementById('courseTitle').value.trim()
    const description = document.getElementById('courseDesc').value.trim()
    try {
      await courseService.createCourse(userProfile.id, title, description)
      showToast('Curso creado', 'success')
      closeModal()
      const { renderTeacherCourses } = await import('./teacherCourses.js')
      renderTeacherCourses(document.getElementById('mainContent'), document.getElementById('headerActions'), userProfile)
    } catch (err) {
      showToast(err.message, 'error')
    }
  })
}
