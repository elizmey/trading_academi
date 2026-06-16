import { icons } from '../../components/icons.js'
import { courseService } from '../../../backend/services/courseService.js'
import { showToast } from '../../components/toast.js'

const style = document.createElement('style')
style.textContent = `
.course-detail-tabs { display:flex; gap:8px; border-bottom:1px solid var(--border-color); padding-bottom:0; }
.course-detail-tabs .tab { padding:10px 16px; border-radius:var(--radius-md) var(--radius-md) 0 0; font-size:12px; background:none; border:none; color:var(--text-secondary); cursor:pointer; transition:var(--transition); display:flex; align-items:center; gap:6px; }
.course-detail-tabs .tab.active { background:var(--bg-card); border:1px solid var(--border-color); border-bottom-color:var(--bg-card); color:var(--gold-primary); }
`
document.head.appendChild(style)

export async function renderStudentCourseDetail(mainContent, userProfile, courseId) {
  const course = await courseService.getCourseById(courseId)
  if (!course) {
    mainContent.innerHTML = '<div class="empty-state"><h3>Curso no encontrado</h3></div>'
    return
  }

  const studentInfo = course.students.find(s => s.studentId === userProfile.id)
  if (!studentInfo || studentInfo.blocked) {
    mainContent.innerHTML = '<div class="empty-state"><h3>No tienes acceso a este curso</h3></div>'
    return
  }

  mainContent.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
      <div>
        <button class="btn btn-outline btn-sm" id="backToCourses">${icons.close} Volver</button>
      </div>
    </div>
    <div class="section-title">${icons.lessons} <span class="gold">${course.title}</span></div>
    <p style="font-size:13px;color:var(--text-secondary);margin-bottom:24px">${course.description}</p>

    <div class="course-detail-tabs">
      <button class="tab active" data-ctab="lessons">${icons.lessons} Lecciones (${course.lessons.length})</button>
      <button class="tab" data-ctab="meetings">${icons.meetings} Reuniones (${(course.meetings||[]).length})</button>
    </div>
    <div id="courseTabContent" style="margin-top:20px"></div>
  `

  document.getElementById('backToCourses').addEventListener('click', () => {
    import('./studentMyCourses.js').then(m => m.renderStudentMyCourses(mainContent, userProfile))
  })

  function renderLessons() {
    document.getElementById('courseTabContent').innerHTML = course.lessons.length === 0
      ? '<div class="empty-state"><h3>No hay lecciones disponibles</h3></div>'
      : course.lessons.map(l => `
          <div class="lesson-item" style="margin-bottom:10px">
            <div class="lesson-title">${l.title}</div>
            <div style="font-size:13px;color:var(--text-secondary);margin-top:8px;line-height:1.7">${l.content}</div>
            ${l.videoUrl ? `<div style="margin-top:12px"><a href="${l.videoUrl}" target="_blank" class="btn btn-gold-premium btn-sm">${icons.link} Ver Video</a></div>` : ''}
          </div>
        `).join('')
  }

  function renderMeetings() {
    const meetings = course.meetings || []
    const upcoming = meetings.filter(m => new Date(m.date) >= new Date().setHours(0,0,0,0))
    const past = meetings.filter(m => new Date(m.date) < new Date().setHours(0,0,0,0))

    document.getElementById('courseTabContent').innerHTML = `
      <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">${icons.meetings} Próximas Reuniones</h3>
      ${upcoming.length === 0 ? '<div class="empty-state"><h3>No hay reuniones próximas</h3></div>' :
        upcoming.map(m => `
          <div class="meeting-item" style="margin-bottom:10px">
            <div class="meeting-title">${m.title}</div>
            <div class="meeting-meta">
              <span>${icons.calendar} ${new Date(m.date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              <span>${icons.clock} ${m.time}</span>
            </div>
            ${m.link ? `<div style="margin-top:12px"><a href="${m.link}" target="_blank" class="btn btn-gold-premium btn-sm">${icons.link} Unirse a la Reunión</a></div>` : ''}
          </div>
        `).join('')}

      ${past.length > 0 ? `
        <h3 style="font-size:14px;font-weight:600;margin:24px 0 16px">${icons.history} Reuniones Anteriores</h3>
        ${past.map(m => `
          <div class="meeting-item" style="opacity:0.5;margin-bottom:8px">
            <div class="meeting-title">${m.title}</div>
            <div class="meeting-meta">
              <span>${icons.calendar} ${new Date(m.date).toLocaleDateString('es-ES')}</span>
              <span>${icons.clock} ${m.time}</span>
            </div>
          </div>
        `).join('')}
      ` : ''}
    `
  }

  document.querySelectorAll('[data-ctab]').forEach(t => {
    t.addEventListener('click', function() {
      document.querySelectorAll('[data-ctab]').forEach(x => x.classList.remove('active'))
      this.classList.add('active')
      if (this.dataset.ctab === 'lessons') renderLessons()
      else renderMeetings()
    })
  })

  renderLessons()
}
