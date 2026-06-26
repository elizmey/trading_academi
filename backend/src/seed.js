import db, { genId, hashPassword } from './db.js'

export default function seedData() {
  const existing = db.prepare('SELECT COUNT(*) as count FROM users').get()
  if (existing.count > 0) return

  const now = new Date().toISOString()
  const teacherId = 'demo-teacher'
  const studentId = 'demo-student'

  // Demo users
  db.prepare(`INSERT INTO users (id, name, username, email, password_hash, role, created_at) VALUES (?,?,?,?,?,?,?)`).run(
    'demo-admin', 'Director General', 'director', 'admin@tradingacademy.com', hashPassword('admin123'), 'admin', now
  )
  db.prepare(`INSERT INTO users (id, name, username, email, password_hash, role, created_at) VALUES (?,?,?,?,?,?,?)`).run(
    teacherId, 'Prof. Carlos Trader', 'carlos', 'teacher@tradingacademy.com', hashPassword('teacher123'), 'teacher', now
  )
  db.prepare(`INSERT INTO users (id, name, username, email, password_hash, role, created_at) VALUES (?,?,?,?,?,?,?)`).run(
    studentId, 'Ana Estudiante', 'ana', 'student@tradingacademy.com', hashPassword('student123'), 'student', now
  )

  // Lessons
  const lessons = [
    { title: 'Introducción al Análisis Técnico', content: 'En esta lección aprenderemos los fundamentos del análisis técnico, incluyendo soportes, resistencias y tendencias de mercado.' },
    { title: 'Indicadores Técnicos Esenciales', content: 'Estudio detallado de los principales indicadores: RSI, MACD, Bollinger Bands y medias móviles.' },
    { title: 'Patrones de Velas Japonesas', content: 'Domina los patrones de velas más importantes: doji, martillo, engulfing, estrella fugaz.' }
  ]
  const insLesson = db.prepare(`INSERT INTO lessons (id, teacher_id, title, content, date, created_at) VALUES (?,?,?,?,?,?)`)
  lessons.forEach((l, i) => {
    insLesson.run(genId(), teacherId, l.title, l.content, new Date(Date.now() + i * 86400000 * 2).toISOString(), now)
  })

  // Tasks
  const tasks = [
    { title: 'Identificar Soportes y Resistencias', desc: 'Analiza el gráfico de BTC/USD de las últimas 48 horas. Identifica al menos 3 niveles de soporte y 3 de resistencia.' },
    { title: 'Calcular Risk/Reward', desc: 'Toma 5 setups de trading reales y calcula entrada, stop loss, take profit y relación riesgo/recompensa.' }
  ]
  const insTask = db.prepare(`INSERT INTO tasks (id, teacher_id, title, description, due_date, created_at) VALUES (?,?,?,?,?,?)`)
  tasks.forEach(t => {
    insTask.run(genId(), teacherId, t.title, t.desc, new Date(Date.now() + 86400000 * 7).toISOString(), now)
  })

  // Meetings
  const insMeeting = db.prepare(`INSERT INTO meetings (id, teacher_id, title, date, time, link, created_at) VALUES (?,?,?,?,?,?,?)`)
  insMeeting.run(genId(), teacherId, 'Sesión de Análisis Semanal', new Date(Date.now() + 86400000 * 3).toISOString(), '18:00', 'https://zoom.us/j/9876543210', now)
  insMeeting.run(genId(), teacherId, 'Revisión de Tareas - Grupo A', new Date(Date.now() + 86400000 * 5).toISOString(), '16:30', 'https://meet.google.com/abc-defg-hij', now)

  // Announcements
  const insAnn = db.prepare(`INSERT INTO announcements (id, teacher_id, content, created_at) VALUES (?,?,?,?)`)
  insAnn.run(genId(), teacherId, 'Bienvenidos al nuevo período. Esta semana empezamos con análisis técnico avanzado.', now)
  insAnn.run(genId(), teacherId, 'Recordatorio: La próxima semana no habrá sesión en vivo por feriado.', now)

  // Courses (demo data similar to courseService)
  const courseId1 = genId()
  const courseId2 = genId()

  const insCourse = db.prepare(`INSERT INTO courses (id, teacher_id, title, description, image_url, created_at) VALUES (?,?,?,?,?,?)`)
  insCourse.run(courseId1, teacherId, 'Análisis Técnico Avanzado', 'Curso completo de análisis técnico para traders intermedios', null, now)
  insCourse.run(courseId2, teacherId, 'Trading con Indicadores', 'Domina los indicadores técnicos más importantes del mercado', null, now)

  const insCL = db.prepare(`INSERT INTO course_lessons (id, course_id, title, content, video_url, order_index, created_at) VALUES (?,?,?,?,?,?,?)`)
  insCL.run(genId(), courseId1, 'Introducción al Análisis Técnico', 'Fundamentos del análisis técnico.', null, 1, now)
  insCL.run(genId(), courseId1, 'Soportes y Resistencias', 'Identificación de niveles clave.', null, 2, now)
  insCL.run(genId(), courseId1, 'Tendencias y Canales', 'Tipos de tendencias y cómo operarlas.', null, 3, now)
  insCL.run(genId(), courseId2, 'medias Móviles', 'Uso de medias móviles en trading.', null, 1, now)
  insCL.run(genId(), courseId2, 'RSI y MACD', 'Indicadores de momentum y su interpretación.', null, 2, now)
  insCL.run(genId(), courseId2, 'Bollinger Bands', 'Volatilidad y Bandas de Bollinger.', null, 3, now)

  // Enroll student in course 1
  db.prepare(`INSERT INTO enrollments (course_id, student_id, student_name, student_email, blocked, enrolled_at) VALUES (?,?,?,?,?,?)`)
    .run(courseId1, studentId, 'Ana Estudiante', 'student@tradingacademy.com', 0, now)

  // Progress: first lesson completed
  const firstLesson = db.prepare(`SELECT id FROM course_lessons WHERE course_id = ? ORDER BY order_index LIMIT 1`).get(courseId1)
  if (firstLesson) {
    db.prepare(`INSERT INTO course_progress (id, student_id, course_id, lesson_id, completed, completed_at) VALUES (?,?,?,?,?,?)`)
      .run(genId(), studentId, courseId1, firstLesson.id, 1, now)
  }

  // Notifications
  const insNotif = db.prepare(`INSERT INTO notifications (id, user_id, type, title, message, course_id, read, created_at) VALUES (?,?,?,?,?,?,?,?)`)
  insNotif.run(genId(), studentId, 'info', 'Bienvenido', 'Te has inscrito en Análisis Técnico Avanzado', courseId1, 0, now)
}
