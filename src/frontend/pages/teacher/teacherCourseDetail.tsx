// @ts-nocheck
import { icons } from '../../components/icons.js'
import { openModal, closeModal } from '../../components/modal.js'
import { courseService } from '../../../backend/services/courseService.js'
import { showToast } from '../../components/toast.js'

export async function renderTeacherCourseDetail(mainContent, headerActions, userProfile, courseId) {
  headerActions.innerHTML = ''
  const course = await courseService.getCourseById(courseId)
  if (!course) {
    mainContent.innerHTML = '<div class="empty-state"><h3>Curso no encontrado</h3></div>'
    return
  }

  const backBtn = document.createElement('button')
  backBtn.className = 'btn btn-outline btn-sm'
  backBtn.innerHTML = `${icons.close} Volver`
  backBtn.addEventListener('click', () => {
    import('./teacherCourses.js').then(m => m.renderTeacherCourses(mainContent, headerActions, userProfile))
  })
  headerActions.appendChild(backBtn)

  const renderTab = (tab) => {
    if (tab === 'lessons') renderLessons()
    else if (tab === 'students') renderStudents()
    else if (tab === 'meetings') renderMeetings()
  }

  let currentTab = 'lessons'

  function renderLayout(contentHtml) {
    mainContent.innerHTML = `
      <div class="section-title">${icons.lessons} <span class="gold">${course.title}</span></div>
      <p style="font-size:13px;color:var(--text-secondary);margin-bottom:20px">${course.description}</p>
      <div class="course-detail-tabs">
        <button class="tab ${currentTab === 'lessons' ? 'active' : ''}" data-ctab="lessons">${icons.lessons} Lecciones (${course.lessons.length})</button>
        <button class="tab ${currentTab === 'students' ? 'active' : ''}" data-ctab="students">${icons.students} Estudiantes (${course.students.length})</button>
        <button class="tab ${currentTab === 'meetings' ? 'active' : ''}" data-ctab="meetings">${icons.meetings} Reuniones (${(course.meetings||[]).length})</button>
      </div>
      <div id="courseTabContent" style="margin-top:20px">${contentHtml}</div>
    `

    document.querySelectorAll('[data-ctab]').forEach(t => {
      t.addEventListener('click', function() {
        document.querySelectorAll('[data-ctab]').forEach(x => x.classList.remove('active'))
        this.classList.add('active')
        currentTab = this.dataset.ctab
        renderTab(currentTab)
      })
    })
  }

  function renderLessons() {
    const html = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
        <h3 style="font-size:14px;font-weight:600">${icons.lessons} Lecciones del Curso</h3>
        <button class="btn btn-gold-premium btn-sm" id="addLessonBtn">${icons.add} Nueva Lección</button>
      </div>
      ${course.lessons.length === 0 ? '<div class="empty-state"><h3>No hay lecciones aún</h3><p style="font-size:13px;margin-top:8px">Crea la primera lección</p></div>' :
        course.lessons.map(l => `
          <div class="lesson-item" style="margin-bottom:10px">
            <div class="lesson-title">${l.title}</div>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:6px;line-height:1.6">${l.content}</div>
            ${l.videoUrl ? `<div style="margin-top:8px"><a href="${l.videoUrl}" target="_blank" style="font-size:12px;color:var(--gold-primary)">${icons.link} Ver Video</a></div>` : ''}
            <div class="lesson-actions" style="margin-top:12px;display:flex;gap:8px">
              <button class="btn btn-outline btn-sm edit-lesson-btn" data-id="${l.id}">${icons.edit} Editar</button>
              <button class="btn btn-danger btn-sm delete-lesson-btn" data-id="${l.id}">${icons.trash}</button>
            </div>
          </div>
        `).join('')}
    `

    document.getElementById('courseTabContent').innerHTML = html

    document.getElementById('addLessonBtn').addEventListener('click', () => showAddLessonModal())
    document.querySelectorAll('.edit-lesson-btn').forEach(b => {
      b.addEventListener('click', () => {
        const lesson = course.lessons.find(l => l.id === b.dataset.id)
        if (lesson) showEditLessonModal(lesson)
      })
    })
    document.querySelectorAll('.delete-lesson-btn').forEach(b => {
      b.addEventListener('click', async () => {
        if (!confirm('¿Eliminar esta lección?')) return
        await courseService.deleteLesson(courseId, b.dataset.id)
        Object.assign(course, await courseService.getCourseById(courseId))
        renderTab('lessons')
        showToast('Lección eliminada', 'success')
      })
    })
  }

  function showAddLessonModal() {
    openModal(`
      <div class="modal-header"><h2>${icons.add} Nueva Lección</h2><button class="modal-close" onclick="closeModal()">✕</button></div>
      <form id="addLessonForm">
        <div class="form-group-custom">
          <input type="text" id="lessonTitle" required placeholder=" ">
          <label>Título de la Lección</label>
        </div>
        <div class="form-group-custom">
          <textarea id="lessonContent" required placeholder=" " style="min-height:100px"></textarea>
          <label>Contenido de la Lección</label>
        </div>
        <div class="form-group-custom">
          <input type="url" id="lessonVideo" placeholder=" ">
          <label>Video (URL opcional)</label>
        </div>
        <button type="submit" class="btn btn-gold-premium" style="width:100%;justify-content:center">${icons.check} Crear Lección</button>
      </form>
    `)

    document.getElementById('addLessonForm').addEventListener('submit', async (e) => {
      e.preventDefault()
      const title = document.getElementById('lessonTitle').value.trim()
      const content = document.getElementById('lessonContent').value.trim()
      const videoUrl = document.getElementById('lessonVideo').value.trim()
      try {
        await courseService.addLesson(courseId, title, content, videoUrl)
        showToast('Lección creada', 'success')
        closeModal()
        Object.assign(course, await courseService.getCourseById(courseId))
        renderTab('lessons')
      } catch (err) {
        showToast(err.message, 'error')
      }
    })
  }

  function showEditLessonModal(lesson) {
    openModal(`
      <div class="modal-header"><h2>${icons.edit} Editar Lección</h2><button class="modal-close" onclick="closeModal()">✕</button></div>
      <form id="editLessonForm">
        <div class="form-group-custom">
          <input type="text" id="editLessonTitle" value="${lesson.title}" required placeholder=" ">
          <label>Título</label>
        </div>
        <div class="form-group-custom">
          <textarea id="editLessonContent" required placeholder=" " style="min-height:100px">${lesson.content}</textarea>
          <label>Contenido</label>
        </div>
        <div class="form-group-custom">
          <input type="url" id="editLessonVideo" value="${lesson.videoUrl || ''}" placeholder=" ">
          <label>Video (URL)</label>
        </div>
        <button type="submit" class="btn btn-gold-premium" style="width:100%;justify-content:center">${icons.check} Guardar</button>
      </form>
    `)

    document.getElementById('editLessonForm').addEventListener('submit', async (e) => {
      e.preventDefault()
      const title = document.getElementById('editLessonTitle').value.trim()
      const content = document.getElementById('editLessonContent').value.trim()
      const videoUrl = document.getElementById('editLessonVideo').value.trim()
      try {
        await courseService.updateLesson(courseId, lesson.id, { title, content, videoUrl })
        showToast('Lección actualizada', 'success')
        closeModal()
        Object.assign(course, await courseService.getCourseById(courseId))
        renderTab('lessons')
      } catch (err) {
        showToast(err.message, 'error')
      }
    })
  }

  function renderStudents() {
    const html = `
      <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">${icons.students} Estudiantes Inscritos (${course.students.length})</h3>
      ${course.students.length === 0 ? '<div class="empty-state"><h3>No hay estudiantes inscritos</h3></div>' :
        course.students.map(s => `
          <div class="user-item" style="${s.blocked ? 'opacity:0.4' : ''}">
            <div class="user-avatar ua-student">${s.studentName.charAt(0).toUpperCase()}</div>
            <div class="user-details">
              <div class="uname">${s.studentName} ${s.blocked ? '<span style="color:var(--color-error);font-size:11px">(Bloqueado)</span>' : ''}</div>
              <div class="uinfo">${s.studentEmail} · ${new Date(s.enrolledAt).toLocaleDateString('es-ES')}</div>
            </div>
            <div class="user-actions">
              <button class="btn ${s.blocked ? 'btn-gold-premium' : 'btn-outline'} btn-sm toggle-block-btn" data-sid="${s.studentId}">
                ${s.blocked ? icons.check + ' Desbloquear' : icons.error + ' Bloquear'}
              </button>
            </div>
          </div>
        `).join('')}
    `

    document.getElementById('courseTabContent').innerHTML = html

    document.querySelectorAll('.toggle-block-btn').forEach(b => {
      b.addEventListener('click', async () => {
        await courseService.toggleBlockStudent(courseId, b.dataset.sid)
        Object.assign(course, await courseService.getCourseById(courseId))
        renderTab('students')
        showToast('Estado actualizado', 'success')
      })
    })
  }

  function renderMeetings() {
    const meetings = course.meetings || []
    const html = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
        <h3 style="font-size:14px;font-weight:600">${icons.meetings} Reuniones Programadas</h3>
        <button class="btn btn-gold-premium btn-sm" id="addMeetingBtn">${icons.add} Programar Reunión</button>
      </div>
      ${meetings.length === 0 ? '<div class="empty-state"><h3>No hay reuniones</h3></div>' :
        meetings.map(m => `
          <div class="meeting-item" style="margin-bottom:10px">
            <div class="meeting-title">${m.title}</div>
            <div class="meeting-meta">
              <span>${icons.calendar} ${new Date(m.date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              <span>${icons.clock} ${m.time}</span>
              <span style="text-transform:uppercase;font-size:10px">${m.platform || 'custom'}</span>
            </div>
            ${m.link ? `<div style="margin-top:10px"><a href="${m.link}" target="_blank" class="btn btn-gold-premium btn-sm">${icons.link} Unirse a la Reunión</a></div>` : ''}
            <div style="margin-top:10px">
              <button class="btn btn-danger btn-sm delete-meeting-btn" data-id="${m.id}">${icons.trash} Eliminar</button>
            </div>
          </div>
        `).join('')}
    `

    document.getElementById('courseTabContent').innerHTML = html

    document.getElementById('addMeetingBtn').addEventListener('click', () => showScheduleMeetingModal())

    document.querySelectorAll('.delete-meeting-btn').forEach(b => {
      b.addEventListener('click', async () => {
        if (!confirm('¿Eliminar esta reunión?')) return
        await courseService.deleteMeeting(courseId, b.dataset.id)
        Object.assign(course, await courseService.getCourseById(courseId))
        renderTab('meetings')
        showToast('Reunión eliminada', 'success')
      })
    })
  }

  function showScheduleMeetingModal() {
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0]
    openModal(`
      <div class="modal-header"><h2>${icons.add} Programar Reunión</h2><button class="modal-close" onclick="closeModal()">✕</button></div>
      <form id="scheduleMeetingForm">
        <div class="form-group-custom">
          <input type="text" id="meetTitle" required placeholder=" ">
          <label>Título de la Reunión</label>
        </div>
        <div class="form-group-custom">
          <input type="date" id="meetDate" value="${tomorrow}" required>
          <label>Fecha</label>
        </div>
        <div class="form-group-custom">
          <input type="time" id="meetTime" value="18:00" required>
          <label>Hora</label>
        </div>
        <div class="form-group-custom">
          <select id="meetPlatform" required>
            <option value="zoom">Zoom</option>
            <option value="meet">Google Meet</option>
            <option value="custom">Enlace Personalizado</option>
          </select>
          <label>Plataforma</label>
        </div>
        <div class="form-group-custom" id="customLinkGroup" style="display:none">
          <input type="url" id="meetCustomLink" placeholder=" ">
          <label>Enlace Personalizado</label>
        </div>
        <p style="font-size:11px;color:var(--text-muted);margin-bottom:16px">${icons.info} Zoom y Google Meet no tienen límite de duración. Se generará un enlace automáticamente.</p>
        <button type="submit" class="btn btn-gold-premium" style="width:100%;justify-content:center">${icons.check} Programar Reunión</button>
      </form>
    `)

    document.getElementById('meetPlatform').addEventListener('change', function() {
      document.getElementById('customLinkGroup').style.display = this.value === 'custom' ? 'block' : 'none'
    })

    document.getElementById('scheduleMeetingForm').addEventListener('submit', async (e) => {
      e.preventDefault()
      const title = document.getElementById('meetTitle').value.trim()
      const date = document.getElementById('meetDate').value
      const time = document.getElementById('meetTime').value
      const platform = document.getElementById('meetPlatform').value
      
      let link = document.getElementById('meetCustomLink').value.trim()
      if (!link) {
        if (platform === 'zoom') {
          const meetingId = Math.floor(Math.random() * 9000000000) + 1000000000
          link = `https://zoom.us/j/${meetingId}`
        } else if (platform === 'meet') {
          const code = Array.from({length:10}, () => 'abcdefghijklmnopqrstuvwxyz'[Math.floor(Math.random()*26)]).join('')
          link = `https://meet.google.com/${code.substring(0,3)}-${code.substring(3,7)}-${code.substring(7,10)}`
        }
      }

      try {
        await courseService.addMeeting(courseId, title, new Date(date).toISOString(), time, platform, link)
        showToast('Reunión programada', 'success')
        closeModal()
        Object.assign(course, await courseService.getCourseById(courseId))
        renderTab('meetings')
      } catch (err) {
        showToast(err.message, 'error')
      }
    })
  }

  renderLayout('')
  renderTab('lessons')
}
