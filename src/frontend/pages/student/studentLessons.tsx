// @ts-nocheck
import { icons } from '../../components/icons.js'
import { dbService } from '../../../backend/services/dbService.js'
import { courseService } from '../../../backend/services/courseService.js'

export async function renderStudentLessons(mainContent, userProfile) {
  mainContent.innerHTML = '<div class="empty-state"><h3>Cargando información...</h3></div>'
  try {
    const [lessons, myCourses] = await Promise.all([
      dbService.getLessons(),
      courseService.getStudentCourses(userProfile.id)
    ])

    const courseLessons = myCourses.flatMap(c =>
      c.lessons.map(l => ({ ...l, courseTitle: c.title, courseId: c.id }))
    )

    mainContent.innerHTML = `
      <div class="section-title">${icons.lessons} <span class="gold">Biblioteca de Lecciones</span></div>
      <div style="display:flex;gap:8px;margin-bottom:20px;flex-wrap:wrap">
        <button class="tab active" data-tab="all">Todas (${lessons.length + courseLessons.length})</button>
        <button class="tab" data-tab="general">Generales (${lessons.length})</button>
        <button class="tab" data-tab="courses">De Cursos (${courseLessons.length})</button>
      </div>
      <div id="lessonsContainer">
        ${[...lessons, ...courseLessons].length === 0
          ? '<div class="empty-state"><h3>No hay lecciones disponibles</h3></div>'
          : [...lessons.map(l => ({ ...l, type: 'general' })), ...courseLessons.map(l => ({ ...l, type: 'course' }))]
              .map(l => `
                <div class="lesson-item" data-type="${l.type}">
                  <div class="lesson-title">${l.title}</div>
                  <div class="lesson-meta">
                    <span>${l.type === 'course' ? icons.lessons : icons.teacher} ${l.type === 'course' ? l.courseTitle : 'Prof. Carlos Trader'}</span>
                    <span>${icons.calendar} ${new Date(l.date || l.createdAt).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div style="font-size:13px;color:var(--text-secondary);margin-top:8px;line-height:1.7">${l.content}</div>
                  ${l.type === 'course' ? `<div style="margin-top:10px"><span class="badge badge-student">${l.courseTitle}</span></div>` : ''}
                </div>
              `).join('')
        }
      </div>
    `

    document.querySelectorAll('.tab[data-tab]').forEach(tab => {
      tab.addEventListener('click', function () {
        document.querySelectorAll('.tab[data-tab]').forEach(x => x.classList.remove('active'))
        this.classList.add('active')
        const filter = this.dataset.tab
        document.querySelectorAll('#lessonsContainer .lesson-item').forEach(el => {
          if (filter === 'all') { el.style.display = ''; return }
          el.style.display = el.dataset.type === filter ? '' : 'none'
        })
      })
    })
  } catch (err) {
    mainContent.innerHTML = '<div class="empty-state"><h3>Ocurrió un error</h3><p>' + err.message + '</p></div>'
  }
}
