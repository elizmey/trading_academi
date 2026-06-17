// @ts-nocheck
import { icons } from '../../components/icons.js'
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
.progress-mini { height:4px; background:var(--bg-secondary); border-radius:2px; overflow:hidden; margin-top:8px; }
.progress-mini-fill { height:100%; background:var(--gold-gradient); border-radius:2px; transition:width 0.5s ease; }
.progress-text { font-size:10px; color:var(--text-muted); margin-top:4px; }
`
document.head.appendChild(style)

export async function renderStudentMyCourses(mainContent, userProfile) {
  mainContent.innerHTML = `<div class="empty-state"><h3>Cargando...</h3></div>`
  try {
    const myCourses = await API.getStudentCourses(userProfile.id)
    const progressMap = new Map()
    for (const c of myCourses) {
      const p = await API.getCourseProgress(userProfile.id, c.id)
      progressMap.set(c.id, p)
    }

    mainContent.innerHTML = `
      <div class="section-title">${icons.students} <span class="gold">Mis Cursos</span></div>
      ${myCourses.length === 0 ? '<div class="empty-state"><h3>No estás inscrito en ningún curso</h3><p style="font-size:13px;margin-top:8px">Explora los cursos disponibles e inscríbete</p></div>' :
        `<div class="course-grid">
          ${myCourses.map(c => {
            const studentInfo = c.students.find(s => s.studentId === userProfile.id)
            const blocked = studentInfo ? studentInfo.blocked : false
            if (blocked) return ''
            const progress = progressMap.get(c.id) || []
            const completed = progress.filter(p => p.completed).length
            const total = c.lessons.length
            const pct = total > 0 ? Math.round((completed / total) * 100) : 0
            return `
              <div class="course-card" data-id="${c.id}">
                <div class="course-card-header">
                  <div class="course-thumb">${icons.lessons}</div>
                  <div class="course-badge">${c.lessons.length} lecciones</div>
                </div>
                <div class="course-card-body">
                  <h3 class="course-title">${c.title}</h3>
                  <p class="course-desc">${c.description.substring(0, 120)}${c.description.length > 120 ? '...' : ''}</p>
                  <div class="progress-mini"><div class="progress-mini-fill" style="width:${pct}%"></div></div>
                  <div class="progress-text">${completed}/${total} completadas (${pct}%)</div>
                </div>
                <div class="course-card-footer">
                  <span class="course-students">${icons.students} ${c.students.length} estudiantes</span>
                  <button class="btn btn-gold-premium btn-sm view-course-btn" data-id="${c.id}">${icons.lessons} Entrar</button>
                </div>
              </div>
            `
          }).filter(Boolean).join('')}
        </div>`
      }
    `

    document.querySelectorAll('.view-course-btn').forEach(b => {
      b.addEventListener('click', () => {
        import('./studentCourseDetail.js').then(m => m.renderStudentCourseDetail(mainContent, userProfile, b.dataset.id))
      })
    })
  } catch (err) {
    mainContent.innerHTML = `<div class="empty-state"><h3>Error</h3><p>${err.message}</p></div>`
  }
}
