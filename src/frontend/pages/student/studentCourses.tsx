// @ts-nocheck
import { icons } from '../../components/icons.js'
import { showToast } from '../../components/toast.js'
import API from '../../../api/index.js'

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
`
document.head.appendChild(style)

export async function renderStudentCourses(mainContent, userProfile) {
  mainContent.innerHTML = `<div class="empty-state"><h3>Cargando cursos...</h3></div>`
  try {
    const allCourses = await API.getAllCourses()
    const myCourses = await API.getStudentCourses(userProfile.id)
    const myCourseIds = new Set(myCourses.map(c => c.id))

    mainContent.innerHTML = `
      <div class="section-title">${icons.lessons} <span class="gold">Explorar Cursos</span></div>
      ${allCourses.length === 0 ? '<div class="empty-state"><h3>No hay cursos disponibles aún</h3></div>' :
        `<div class="course-grid">
          ${allCourses.map(c => {
            const enrolled = myCourseIds.has(c.id)
            return `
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
                  ${enrolled ? 
                    `<button class="btn btn-gold-premium btn-sm view-course-btn" data-id="${c.id}">${icons.lessons} Entrar</button>` :
                    `<button class="btn btn-outline btn-sm enroll-course-btn" data-id="${c.id}">${icons.add} Inscribirse</button>`
                  }
                </div>
              </div>
            `
          }).join('')}
        </div>`
      }
    `

    document.querySelectorAll('.enroll-course-btn').forEach(b => {
      b.addEventListener('click', async () => {
        try {
          await API.enrollStudent(b.dataset.id, userProfile.id, userProfile.name, userProfile.email)
          showToast('¡Inscrito exitosamente!', 'success')
          renderStudentCourses(mainContent, userProfile)
        } catch (err) {
          showToast(err.message, 'error')
        }
      })
    })

    document.querySelectorAll('.view-course-btn').forEach(b => {
      b.addEventListener('click', () => {
        import('./studentCourseDetail.js').then(m => m.renderStudentCourseDetail(mainContent, userProfile, b.dataset.id))
      })
    })
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Error</h3><p>${err.message}</p></div>`
  }
}
