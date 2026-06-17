// @ts-nocheck
import { icons } from '../../components/icons.js'
import { courseService } from '../../../backend/services/courseService.js'
import { showToast } from '../../components/toast.js'

const style = document.createElement('style')
style.textContent = `
.course-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(300px,1fr)); gap:20px; }
.course-card { background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-lg); overflow:hidden; transition:var(--transition); }
.course-card:hover { border-color:var(--border-gold); }
.course-card-header { padding:20px; background:linear-gradient(180deg,rgba(197,160,55,0.05),transparent); display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid var(--border-color); }
.course-thumb svg { width:40px; height:40px; color:var(--gold-primary); }
.course-badge { font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:1px; color:var(--text-muted); background:var(--bg-main); padding:4px 10px; border-radius:var(--radius-sm); }
.course-card-body { padding:20px; }
.course-title { font-family:var(--font-display); font-size:16px; font-weight:600; margin-bottom:8px; color:var(--text-primary); }
.course-desc { font-size:12px; color:var(--text-secondary); line-height:1.6; }
.course-card-footer { padding:16px 20px; border-top:1px solid var(--border-color); display:flex; align-items:center; justify-content:space-between; gap:12px; }
.course-students { font-size:11px; color:var(--text-muted); display:flex; align-items:center; gap:6px; }
.course-actions { display:flex; gap:6px; }
`
document.head.appendChild(style)

export async function renderTeacherCourses(mainContent, headerActions, userProfile) {
  headerActions.innerHTML = ''
  const btn = document.createElement('button')
  btn.className = 'btn btn-gold-premium btn-sm'
  btn.innerHTML = `${icons.add} Nuevo Curso`
  btn.addEventListener('click', () => {
    import('./teacherCreateCourse.js').then(m => m.showCreateCourseModal(userProfile))
  })
  headerActions.appendChild(btn)

  mainContent.innerHTML = `<div class="empty-state"><h3>Cargando cursos...</h3></div>`
  try {
    await courseService.ensureDemoData(userProfile.id, userProfile.name)
    const courses = await courseService.getTeacherCourses(userProfile.id)
    
    mainContent.innerHTML = `
      <div class="section-title">${icons.lessons} <span class="gold">Mis Cursos</span></div>
      ${courses.length === 0 ? '<div class="empty-state"><h3>No has creado cursos aún</h3></div>' :
        `<div class="course-grid">
          ${courses.map(c => `
            <div class="course-card" data-id="${c.id}">
              <div class="course-card-header">
                <div class="course-thumb">${icons.lessons}</div>
                <div class="course-badge">${c.lessons.length} lecciones</div>
              </div>
              <div class="course-card-body">
                <h3 class="course-title">${c.title}</h3>
                <p class="course-desc">${c.description.substring(0, 120)}${c.description.length > 120 ? '...' : ''}</p>
              </div>
              <div class="course-card-footer">
                <span class="course-students">${icons.students} ${c.students.length} estudiantes</span>
                <div class="course-actions">
                  <button class="btn btn-outline btn-sm view-course-btn" data-id="${c.id}">${icons.lessons} Entrar</button>
                  <button class="btn btn-danger btn-sm delete-course-btn" data-id="${c.id}">${icons.trash}</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>`
      }
    `

    document.querySelectorAll('.view-course-btn').forEach(b => {
      b.addEventListener('click', () => {
        const id = b.dataset.id
        import('./teacherCourseDetail.js').then(m => m.renderTeacherCourseDetail(mainContent, headerActions, userProfile, id))
      })
    })

    document.querySelectorAll('.delete-course-btn').forEach(b => {
      b.addEventListener('click', async () => {
        if (!confirm('¿Eliminar este curso?')) return
        await courseService.deleteCourse(b.dataset.id)
        showToast('Curso eliminado', 'success')
        renderTeacherCourses(mainContent, headerActions, userProfile)
      })
    })
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Error</h3><p>${err.message}</p></div>`
  }
}
