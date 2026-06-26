import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import db, { initSchema, genId, hashPassword } from './db.js'
import seedData from './seed.js'
import { DOCS_HTML } from './docs.js'

const app = express()
const PORT = 3008

app.use(cors())
app.use(express.json())

// --- Init ---
initSchema()
seedData()

// --- Auth Middleware ---
function requireAuth(req, res, next) {
  const header = req.headers.authorization
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No autorizado' })
  }
  const session = db.prepare('SELECT user_id FROM sessions WHERE token = ?').get(header.slice(7))
  if (!session) return res.status(401).json({ error: 'Sesión inválida' })
  const user = db.prepare('SELECT id, name, username, email, role, created_at FROM users WHERE id = ?').get(session.user_id)
  if (!user) return res.status(401).json({ error: 'Usuario no encontrado' })
  req.user = user
  next()
}

// --- AUTH ---
app.post('/api/auth/register', (req, res) => {
  try {
    const { name, username, email, password } = req.body
    if (!name || !username || !email || !password) return res.status(400).json({ error: 'Todos los campos son obligatorios' })

    const existing = db.prepare('SELECT id FROM users WHERE email = ? OR username = ?').get(email, username)
    if (existing) return res.status(400).json({ error: 'El correo o usuario ya está registrado' })

    const id = genId()
    const now = new Date().toISOString()
    db.prepare('INSERT INTO users (id, name, username, email, password_hash, role, created_at) VALUES (?,?,?,?,?,?,?)')
      .run(id, name, username, email, hashPassword(password), 'student', now)

    const token = genId()
    db.prepare('INSERT INTO sessions (token, user_id, created_at) VALUES (?,?,?)').run(token, id, now)

    console.log(`[REGISTER] ${email} -> ${id}`)
    res.json({ user: { id, name, username, email, role: 'student' }, token })
  } catch (err) {
    console.error('[REGISTER ERROR]', err)
    res.status(500).json({ error: 'Error al registrar usuario' })
  }
})

app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ error: 'Correo y contraseña obligatorios' })

    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email)
    if (!user || user.password_hash !== hashPassword(password)) {
      return res.status(401).json({ error: 'Correo o contraseña incorrectos' })
    }

    const token = genId()
    const now = new Date().toISOString()
    db.prepare('INSERT INTO sessions (token, user_id, created_at) VALUES (?,?,?)').run(token, user.id, now)

    console.log(`[LOGIN] ${email} -> ${user.id}`)
    res.json({
      user: { id: user.id, name: user.name, username: user.username, email: user.email, role: user.role },
      token
    })
  } catch (err) {
    console.error('[LOGIN ERROR]', err)
    res.status(500).json({ error: 'Error al iniciar sesión' })
  }
})

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json(req.user)
})

app.post('/api/auth/logout', requireAuth, (req, res) => {
  const header = req.headers.authorization
  db.prepare('DELETE FROM sessions WHERE token = ?').run(header.slice(7))
  res.json({ ok: true })
})

app.get('/api/auth/supabase-config', (req, res) => {
  const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL
  const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY
  if (!supabaseUrl || !supabaseAnonKey) {
    return res.json({ configured: false })
  }
  res.json({ configured: true, supabaseUrl, supabaseAnonKey })
})

// --- API Docs ---
app.get('/api/docs', (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.send(DOCS_HTML)
})

// --- USERS ---
app.get('/api/users', requireAuth, (req, res) => {
  try {
    const users = db.prepare('SELECT id, name, username, email, role, created_at FROM users ORDER BY created_at DESC').all()
    res.json(users)
  } catch (err) {
    console.error('[USERS ERROR]', err)
    res.status(500).json({ error: 'Error al obtener usuarios' })
  }
})

app.get('/api/users/counts', requireAuth, (req, res) => {
  try {
    const counts = db.prepare('SELECT role, COUNT(*) as count FROM users GROUP BY role').all()
    const total = counts.reduce((s, c) => s + c.count, 0)
    const admin = counts.find(c => c.role === 'admin')?.count || 0
    const teacher = counts.find(c => c.role === 'teacher')?.count || 0
    const student = counts.find(c => c.role === 'student')?.count || 0
    res.json({ total, admin, teacher, student })
  } catch (err) {
    console.error('[USER COUNTS ERROR]', err)
    res.status(500).json({ error: 'Error al obtener conteos' })
  }
})

app.put('/api/users/profile', requireAuth, (req, res) => {
  try {
    const { name, username } = req.body
    db.prepare('UPDATE users SET name = COALESCE(?, name), username = COALESCE(?, username) WHERE id = ?')
      .run(name || null, username || null, req.user.id)
    const updated = db.prepare('SELECT id, name, username, email, role FROM users WHERE id = ?').get(req.user.id)
    res.json(updated)
  } catch (err) {
    console.error('[PROFILE UPDATE ERROR]', err)
    res.status(500).json({ error: 'Error al actualizar perfil' })
  }
})

// --- LESSONS ---
app.get('/api/lessons', requireAuth, (req, res) => {
  try {
    const lessons = db.prepare(`
      SELECT l.*, u.name as teacher_name FROM lessons l
      LEFT JOIN users u ON u.id = l.teacher_id
      ORDER BY l.date DESC
    `).all()
    res.json(lessons)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.get('/api/lessons/count', requireAuth, (req, res) => {
  try {
    const r = db.prepare('SELECT COUNT(*) as count FROM lessons').get()
    res.json(r.count)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.get('/api/lessons/teacher', requireAuth, (req, res) => {
  try {
    const lessons = db.prepare('SELECT * FROM lessons WHERE teacher_id = ? ORDER BY date DESC').all(req.user.id)
    res.json(lessons)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.post('/api/lessons', requireAuth, (req, res) => {
  try {
    const { title, content, date } = req.body
    const id = genId()
    db.prepare('INSERT INTO lessons (id, teacher_id, title, content, date, created_at) VALUES (?,?,?,?,?,?)')
      .run(id, req.user.id, title, content, date, new Date().toISOString())
    const lesson = db.prepare('SELECT * FROM lessons WHERE id = ?').get(id)
    res.json(lesson)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.put('/api/lessons/:id', requireAuth, (req, res) => {
  try {
    const { title, content, date } = req.body
    db.prepare('UPDATE lessons SET title = ?, content = ?, date = ? WHERE id = ? AND teacher_id = ?')
      .run(title, content, date, req.params.id, req.user.id)
    const lesson = db.prepare('SELECT * FROM lessons WHERE id = ?').get(req.params.id)
    res.json(lesson)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.delete('/api/lessons/:id', requireAuth, (req, res) => {
  try {
    db.prepare('DELETE FROM lessons WHERE id = ? AND teacher_id = ?').run(req.params.id, req.user.id)
    res.json({ ok: true })
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

// --- TASKS ---
app.get('/api/tasks', requireAuth, (req, res) => {
  try {
    const tasks = db.prepare(`
      SELECT t.*, u.name as teacher_name FROM tasks t
      LEFT JOIN users u ON u.id = t.teacher_id
      ORDER BY t.created_at DESC
    `).all()
    res.json(tasks)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.get('/api/tasks/count', requireAuth, (req, res) => {
  try {
    const r = db.prepare('SELECT COUNT(*) as count FROM tasks').get()
    res.json(r.count)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.get('/api/tasks/teacher', requireAuth, (req, res) => {
  try {
    res.json(db.prepare('SELECT * FROM tasks WHERE teacher_id = ? ORDER BY created_at DESC').all(req.user.id))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.post('/api/tasks', requireAuth, (req, res) => {
  try {
    const { title, description, due_date } = req.body
    const id = genId()
    db.prepare('INSERT INTO tasks (id, teacher_id, title, description, due_date, created_at) VALUES (?,?,?,?,?,?)')
      .run(id, req.user.id, title, description, due_date, new Date().toISOString())
    res.json(db.prepare('SELECT * FROM tasks WHERE id = ?').get(id))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.put('/api/tasks/:id', requireAuth, (req, res) => {
  try {
    const { title, description, due_date } = req.body
    db.prepare('UPDATE tasks SET title = ?, description = ?, due_date = ? WHERE id = ? AND teacher_id = ?')
      .run(title, description, due_date, req.params.id, req.user.id)
    res.json(db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.delete('/api/tasks/:id', requireAuth, (req, res) => {
  try {
    db.prepare('DELETE FROM tasks WHERE id = ? AND teacher_id = ?').run(req.params.id, req.user.id)
    res.json({ ok: true })
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

// --- MEETINGS ---
app.get('/api/meetings', requireAuth, (req, res) => {
  try {
    res.json(db.prepare(`
      SELECT m.*, u.name as teacher_name FROM meetings m
      LEFT JOIN users u ON u.id = m.teacher_id
      ORDER BY m.date ASC
    `).all())
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.get('/api/meetings/count', requireAuth, (req, res) => {
  try {
    res.json(db.prepare('SELECT COUNT(*) as count FROM meetings').get().count)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.get('/api/meetings/teacher', requireAuth, (req, res) => {
  try {
    res.json(db.prepare('SELECT * FROM meetings WHERE teacher_id = ? ORDER BY date ASC').all(req.user.id))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.get('/api/meetings/next', requireAuth, (req, res) => {
  try {
    const now = new Date().toISOString()
    const m = db.prepare("SELECT * FROM meetings WHERE date > ? ORDER BY date ASC LIMIT 1").get(now)
    res.json(m || null)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.post('/api/meetings', requireAuth, (req, res) => {
  try {
    const { title, date, time, link, isLiveClass, platform } = req.body
    const id = genId()
    db.prepare('INSERT INTO meetings (id, teacher_id, title, date, time, link, is_live_class, platform, created_at) VALUES (?,?,?,?,?,?,?,?,?)')
      .run(id, req.user.id, title, date, time, link, isLiveClass ? 1 : 0, platform || null, new Date().toISOString())
    res.json(db.prepare('SELECT * FROM meetings WHERE id = ?').get(id))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.put('/api/meetings/:id', requireAuth, (req, res) => {
  try {
    const { title, date, time, link } = req.body
    db.prepare('UPDATE meetings SET title = ?, date = ?, time = ?, link = ? WHERE id = ? AND teacher_id = ?')
      .run(title, date, time, link, req.params.id, req.user.id)
    res.json(db.prepare('SELECT * FROM meetings WHERE id = ?').get(req.params.id))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.delete('/api/meetings/:id', requireAuth, (req, res) => {
  try {
    db.prepare('DELETE FROM meetings WHERE id = ? AND teacher_id = ?').run(req.params.id, req.user.id)
    res.json({ ok: true })
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

// --- ANNOUNCEMENTS ---
app.get('/api/announcements', requireAuth, (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 0
    let q = db.prepare(`
      SELECT a.*, u.name as teacher_name FROM announcements a
      LEFT JOIN users u ON u.id = a.teacher_id
      ORDER BY a.created_at DESC
    `).all()
    if (limit > 0) q = q.slice(0, limit)
    res.json(q)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.get('/api/announcements/teacher', requireAuth, (req, res) => {
  try {
    res.json(db.prepare('SELECT * FROM announcements WHERE teacher_id = ? ORDER BY created_at DESC').all(req.user.id))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.post('/api/announcements', requireAuth, (req, res) => {
  try {
    const { content } = req.body
    const id = genId()
    db.prepare('INSERT INTO announcements (id, teacher_id, content, created_at) VALUES (?,?,?,?)')
      .run(id, req.user.id, content, new Date().toISOString())
    res.json(db.prepare('SELECT * FROM announcements WHERE id = ?').get(id))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.delete('/api/announcements/:id', requireAuth, (req, res) => {
  try {
    db.prepare('DELETE FROM announcements WHERE id = ? AND teacher_id = ?').run(req.params.id, req.user.id)
    res.json({ ok: true })
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

// --- SUBMISSIONS ---
app.get('/api/submissions/task/:taskId', requireAuth, (req, res) => {
  try {
    res.json(db.prepare(`
      SELECT s.*, u.name as student_name FROM submissions s
      LEFT JOIN users u ON u.id = s.student_id
      WHERE s.task_id = ?
    `).all(req.params.taskId))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.get('/api/submissions/student/:studentId', requireAuth, (req, res) => {
  try {
    res.json(db.prepare('SELECT * FROM submissions WHERE student_id = ?').all(req.params.studentId))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.get('/api/submissions/summary', requireAuth, (req, res) => {
  try {
    res.json(db.prepare('SELECT id, task_id, grade FROM submissions').all())
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.post('/api/submissions', requireAuth, (req, res) => {
  try {
    const { task_id, content } = req.body
    const existing = db.prepare('SELECT id FROM submissions WHERE task_id = ? AND student_id = ?').get(task_id, req.user.id)
    const now = new Date().toISOString()
    if (existing) {
      db.prepare('UPDATE submissions SET content = ?, submitted_at = ? WHERE id = ?').run(content, now, existing.id)
      return res.json(db.prepare('SELECT * FROM submissions WHERE id = ?').get(existing.id))
    }
    const id = genId()
    db.prepare('INSERT INTO submissions (id, task_id, student_id, content, submitted_at) VALUES (?,?,?,?,?)')
      .run(id, task_id, req.user.id, content, now)
    res.json(db.prepare('SELECT * FROM submissions WHERE id = ?').get(id))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.put('/api/submissions/:id/grade', requireAuth, (req, res) => {
  try {
    const { grade } = req.body
    db.prepare('UPDATE submissions SET grade = ? WHERE id = ?').run(grade, req.params.id)
    res.json(db.prepare('SELECT * FROM submissions WHERE id = ?').get(req.params.id))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

// --- COURSES ---
app.get('/api/courses', requireAuth, (req, res) => {
  try {
    const courses = db.prepare(`
      SELECT c.*, u.name as teacher_name FROM courses c
      LEFT JOIN users u ON u.id = c.teacher_id
      ORDER BY c.created_at DESC
    `).all()
    // Attach lessons, meetings, enrollments to each course
    for (const c of courses) {
      c.lessons = db.prepare('SELECT * FROM course_lessons WHERE course_id = ? ORDER BY order_index').all(c.id)
      c.meetings = db.prepare('SELECT * FROM course_meetings WHERE course_id = ?').all(c.id)
      c.students = db.prepare(`
        SELECT e.*, u.name as student_name FROM enrollments e
        LEFT JOIN users u ON u.id = e.student_id
        WHERE e.course_id = ?
      `).all(c.id)
    }
    res.json(courses)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.get('/api/courses/teacher', requireAuth, (req, res) => {
  try {
    const courses = db.prepare('SELECT * FROM courses WHERE teacher_id = ? ORDER BY created_at DESC').all(req.user.id)
    for (const c of courses) {
      c.lessons = db.prepare('SELECT * FROM course_lessons WHERE course_id = ? ORDER BY order_index').all(c.id)
      c.meetings = db.prepare('SELECT * FROM course_meetings WHERE course_id = ?').all(c.id)
      c.students = db.prepare('SELECT * FROM enrollments WHERE course_id = ?').all(c.id)
    }
    res.json(courses)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.get('/api/courses/student/:studentId', requireAuth, (req, res) => {
  try {
    const enrollments = db.prepare('SELECT course_id FROM enrollments WHERE student_id = ?').all(req.params.studentId)
    const courseIds = enrollments.map(e => e.course_id)
    if (courseIds.length === 0) return res.json([])
    const placeholders = courseIds.map(() => '?').join(',')
    const courses = db.prepare(`SELECT * FROM courses WHERE id IN (${placeholders})`).all(...courseIds)
    for (const c of courses) {
      c.lessons = db.prepare('SELECT * FROM course_lessons WHERE course_id = ? ORDER BY order_index').all(c.id)
      c.meetings = db.prepare('SELECT * FROM course_meetings WHERE course_id = ?').all(c.id)
      c.students = db.prepare('SELECT * FROM enrollments WHERE course_id = ?').all(c.id)
    }
    res.json(courses)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.get('/api/courses/:id', requireAuth, (req, res) => {
  try {
    const c = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.id)
    if (!c) return res.status(404).json({ error: 'Curso no encontrado' })
    c.lessons = db.prepare('SELECT * FROM course_lessons WHERE course_id = ? ORDER BY order_index').all(c.id)
    c.meetings = db.prepare('SELECT * FROM course_meetings WHERE course_id = ?').all(c.id)
    c.students = db.prepare('SELECT * FROM enrollments WHERE course_id = ?').all(c.id)
    res.json(c)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.post('/api/courses', requireAuth, (req, res) => {
  try {
    const { title, description, image_url } = req.body
    const id = genId()
    db.prepare('INSERT INTO courses (id, teacher_id, title, description, image_url, created_at) VALUES (?,?,?,?,?,?)')
      .run(id, req.user.id, title, description, image_url, new Date().toISOString())
    res.json(db.prepare('SELECT * FROM courses WHERE id = ?').get(id))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.put('/api/courses/:id', requireAuth, (req, res) => {
  try {
    const { title, description, image_url } = req.body
    db.prepare('UPDATE courses SET title = COALESCE(?, title), description = COALESCE(?, description), image_url = COALESCE(?, image_url) WHERE id = ? AND teacher_id = ?')
      .run(title || null, description || null, image_url || null, req.params.id, req.user.id)
    res.json(db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.id))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.delete('/api/courses/:id', requireAuth, (req, res) => {
  try {
    db.prepare('DELETE FROM courses WHERE id = ? AND teacher_id = ?').run(req.params.id, req.user.id)
    db.prepare('DELETE FROM course_lessons WHERE course_id = ?').run(req.params.id)
    db.prepare('DELETE FROM course_meetings WHERE course_id = ?').run(req.params.id)
    db.prepare('DELETE FROM enrollments WHERE course_id = ?').run(req.params.id)
    db.prepare('DELETE FROM course_progress WHERE course_id = ?').run(req.params.id)
    res.json({ ok: true })
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

// --- COURSE LESSONS ---
app.post('/api/courses/:courseId/lessons', requireAuth, (req, res) => {
  try {
    const { title, content, video_url } = req.body
    const id = genId()
    const maxOrder = db.prepare('SELECT COALESCE(MAX(order_index), 0) + 1 as next FROM course_lessons WHERE course_id = ?').get(req.params.courseId)
    db.prepare('INSERT INTO course_lessons (id, course_id, title, content, video_url, order_index, created_at) VALUES (?,?,?,?,?,?,?)')
      .run(id, req.params.courseId, title, content, video_url, maxOrder.next, new Date().toISOString())
    res.json(db.prepare('SELECT * FROM course_lessons WHERE id = ?').get(id))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.put('/api/courses/:courseId/lessons/:lessonId', requireAuth, (req, res) => {
  try {
    const { title, content, video_url } = req.body
    db.prepare('UPDATE course_lessons SET title = COALESCE(?, title), content = COALESCE(?, content), video_url = COALESCE(?, video_url) WHERE id = ?')
      .run(title || null, content || null, video_url || null, req.params.lessonId)
    res.json(db.prepare('SELECT * FROM course_lessons WHERE id = ?').get(req.params.lessonId))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.delete('/api/courses/:courseId/lessons/:lessonId', requireAuth, (req, res) => {
  try {
    db.prepare('DELETE FROM course_lessons WHERE id = ?').run(req.params.lessonId)
    db.prepare('DELETE FROM course_progress WHERE lesson_id = ?').run(req.params.lessonId)
    res.json({ ok: true })
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

// --- COURSE MEETINGS ---
app.post('/api/courses/:courseId/meetings', requireAuth, (req, res) => {
  try {
    const { title, date, time, platform, link } = req.body
    const id = genId()
    db.prepare('INSERT INTO course_meetings (id, course_id, title, date, time, platform, link, created_at) VALUES (?,?,?,?,?,?,?,?)')
      .run(id, req.params.courseId, title, date, time, platform, link, new Date().toISOString())
    res.json(db.prepare('SELECT * FROM course_meetings WHERE id = ?').get(id))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.delete('/api/courses/:courseId/meetings/:meetingId', requireAuth, (req, res) => {
  try {
    db.prepare('DELETE FROM course_meetings WHERE id = ?').run(req.params.meetingId)
    res.json({ ok: true })
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

// --- ENROLLMENTS ---
app.post('/api/courses/:courseId/enroll', requireAuth, (req, res) => {
  try {
    const c = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.courseId)
    if (!c) return res.status(404).json({ error: 'Curso no encontrado' })
    const existing = db.prepare('SELECT * FROM enrollments WHERE course_id = ? AND student_id = ?').get(req.params.courseId, req.user.id)
    if (existing) return res.status(400).json({ error: 'Ya estás inscrito en este curso' })
    db.prepare('INSERT INTO enrollments (course_id, student_id, student_name, student_email, blocked, enrolled_at) VALUES (?,?,?,?,?,?)')
      .run(req.params.courseId, req.user.id, req.user.name, req.user.email, 0, new Date().toISOString())
    res.json({ ok: true })
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.post('/api/courses/:courseId/toggle-block/:studentId', requireAuth, (req, res) => {
  try {
    const e = db.prepare('SELECT * FROM enrollments WHERE course_id = ? AND student_id = ?').get(req.params.courseId, req.params.studentId)
    if (!e) return res.status(404).json({ error: 'Inscripción no encontrada' })
    db.prepare('UPDATE enrollments SET blocked = ? WHERE course_id = ? AND student_id = ?')
      .run(e.blocked ? 0 : 1, req.params.courseId, req.params.studentId)
    res.json({ ok: true })
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

// --- PROGRESS ---
app.put('/api/progress/:courseId/:lessonId', requireAuth, (req, res) => {
  try {
    const { completed } = req.body
    const existing = db.prepare('SELECT id FROM course_progress WHERE student_id = ? AND course_id = ? AND lesson_id = ?')
      .get(req.user.id, req.params.courseId, req.params.lessonId)
    const now = new Date().toISOString()
    if (existing) {
      db.prepare('UPDATE course_progress SET completed = ?, completed_at = ? WHERE id = ?').run(completed ? 1 : 0, now, existing.id)
    } else {
      const id = genId()
      db.prepare('INSERT INTO course_progress (id, student_id, course_id, lesson_id, completed, completed_at) VALUES (?,?,?,?,?,?)')
        .run(id, req.user.id, req.params.courseId, req.params.lessonId, completed ? 1 : 0, now)
    }
    res.json(db.prepare('SELECT * FROM course_progress WHERE student_id = ? AND course_id = ?').all(req.user.id, req.params.courseId))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.get('/api/progress/:courseId', requireAuth, (req, res) => {
  try {
    res.json(db.prepare('SELECT * FROM course_progress WHERE student_id = ? AND course_id = ?').all(req.user.id, req.params.courseId))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

// --- NOTIFICATIONS ---
app.get('/api/notifications', requireAuth, (req, res) => {
  try {
    const notifs = db.prepare('SELECT * FROM notifications WHERE user_id = ? OR user_id = ? ORDER BY created_at DESC').all(req.user.id, 'all')
    res.json(notifs)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.get('/api/notifications/unread-count', requireAuth, (req, res) => {
  try {
    const r = db.prepare("SELECT COUNT(*) as count FROM notifications WHERE (user_id = ? OR user_id = 'all') AND read = 0").get(req.user.id)
    res.json(r.count)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.put('/api/notifications/:id/read', requireAuth, (req, res) => {
  try {
    db.prepare('UPDATE notifications SET read = 1 WHERE id = ?').run(req.params.id)
    res.json({ ok: true })
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.put('/api/notifications/read-all', requireAuth, (req, res) => {
  try {
    db.prepare("UPDATE notifications SET read = 1 WHERE user_id = ? OR user_id = 'all'").run(req.user.id)
    res.json({ ok: true })
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

// --- DB VIEWER ---
app.get('/api/db/tables', requireAuth, (req, res) => {
  try {
    const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name").all()
    res.json(tables.map(t => t.name))
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.get('/api/db/table/:name', requireAuth, (req, res) => {
  try {
    const allowed = ['users', 'lessons', 'tasks', 'meetings', 'announcements', 'submissions', 'courses', 'course_lessons', 'course_meetings', 'enrollments', 'course_progress', 'notifications', 'sessions']
    if (!allowed.includes(req.params.name)) return res.status(400).json({ error: 'Tabla no permitida' })
    const rows = db.prepare(`SELECT * FROM ${req.params.name} LIMIT 200`).all()
    res.json(rows)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

app.post('/api/db/query', requireAuth, (req, res) => {
  try {
    const { sql } = req.body
    if (!sql || !/^SELECT\s/i.test(sql.trim())) return res.status(400).json({ error: 'Solo consultas SELECT permitidas' })
    const rows = db.prepare(sql).all()
    res.json(rows)
  } catch (err) { console.error(err); res.status(500).json({ error: err.message }) }
})

// --- START ---
app.listen(PORT, () => {
  console.log(`\n  🔧 Backend corriendo en http://localhost:${PORT}`)
  console.log(`  📁 Base de datos: src/data/apptrading.db`)
  console.log(`  🌐 API: http://localhost:${PORT}/api\n`)
})
