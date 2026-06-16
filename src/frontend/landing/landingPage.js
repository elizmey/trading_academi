export function renderLandingPage() {
  const app = document.getElementById('app')
  app.classList.remove('active')

  const existing = document.getElementById('landingContainer')
  if (existing) {
    existing.style.display = 'block'
    document.getElementById('loginPage').style.display = 'none'
    document.getElementById('registerPage').style.display = 'none'
    return
  }

  const loginPage = document.getElementById('loginPage')
  const registerPage = document.getElementById('registerPage')
  loginPage.style.display = 'none'
  registerPage.style.display = 'none'

  const container = document.createElement('div')
  container.id = 'landingContainer'
  container.innerHTML = `

    <!-- TOP NAVBAR -->
    <nav class="landing-nav" id="landingNav">
      <div class="landing-nav-inner">
        <a class="landing-logo" href="/">
          <svg width="22" height="22" viewBox="0 0 40 40" fill="none">
            <polyline points="4,28 14,16 22,22 36,8" stroke="#C5A037" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="36" cy="8" r="3" fill="#C5A037"/>
          </svg>
          <span>Trading<span class="gold">Academy</span></span>
        </a>
        <div class="landing-nav-links">
          <a href="#features">Características</a>
          <a href="#pricing">Planes</a>
          <a href="#testimonials">Testimonios</a>
          <a href="#contact">Contacto</a>
        </div>
        <div class="landing-nav-actions">
          <a class="btn-nav" href="/login">Iniciar Sesión</a>
          <a class="btn-nav-primary" href="/register">Comenzar Gratis</a>
        </div>
      </div>
    </nav>

    <!-- HERO -->
    <section class="landing-hero">
      <div class="hero-bg-grid"></div>
      <div class="hero-content">
        <div class="hero-badge">Plataforma Educativa Premium</div>
        <h1>Domina el <span class="gold">Mercado</span><br>Desde Cero hasta <span class="gold">Profesional</span></h1>
        <p class="hero-sub">La academia de trading más completa. Aprende con profesionales, accede a lecciones estructuradas, sesiones en vivo y una comunidad exclusiva de traders.</p>
        <div class="hero-cta">
          <a class="btn btn-gold-premium" href="/register">Empieza Gratis Hoy</a>
          <a class="btn btn-outline" href="#features">Conocer Más</a>
        </div>
        <div class="hero-stats">
          <div class="hero-stat"><span class="hero-stat-value">+2,500</span><span class="hero-stat-label">Estudiantes</span></div>
          <div class="hero-stat"><span class="hero-stat-value">+150</span><span class="hero-stat-label">Lecciones</span></div>
          <div class="hero-stat"><span class="hero-stat-value">98%</span><span class="hero-stat-label">Satisfacción</span></div>
        </div>
      </div>
    </section>

    <!-- FEATURES -->
    <section class="landing-section" id="features">
      <div class="landing-section-label">CARACTERÍSTICAS</div>
      <h2 class="landing-section-title">Todo lo que necesitas para <span class="gold">triunfar</span></h2>
      <p class="landing-section-desc">Una plataforma completa diseñada para transformar tu conocimiento del mercado en habilidades profesionales.</p>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-card-icon">${featureIcon1}</div>
          <h3>Lecciones Estructuradas</h3>
          <p>Contenido organizado por niveles desde principiante hasta avanzado. Actualizado constantemente con análisis del mercado real.</p>
        </div>
        <div class="feature-card">
          <div class="feature-card-icon">${featureIcon2}</div>
          <h3>Sesiones en Vivo</h3>
          <p>Reuniones semanales con análisis de mercado en tiempo real. Conéctate por Zoom o Google Meet sin límite de horario.</p>
        </div>
        <div class="feature-card">
          <div class="feature-card-icon">${featureIcon3}</div>
          <h3>Tareas y Evaluaciones</h3>
          <p>Ejercicios prácticos con corrección personalizada. Cada tarea incluye retroalimentación detallada de tu profesor.</p>
        </div>
        <div class="feature-card">
          <div class="feature-card-icon">${featureIcon4}</div>
          <h3>Seguimiento de Progreso</h3>
          <p>Visualiza tu avance con métricas claras. Estadísticas de rendimiento, lecciones completadas y calificaciones.</p>
        </div>
        <div class="feature-card">
          <div class="feature-card-icon">${featureIcon5}</div>
          <h3>Comunidad Exclusiva</h3>
          <p>Accede a un grupo selecto de traders. Comparte análisis, estrategias y experiencias con otros estudiantes.</p>
        </div>
        <div class="feature-card">
          <div class="feature-card-icon">${featureIcon6}</div>
          <h3>Certificación Profesional</h3>
          <p>Obtén certificados al completar cada nivel. Respaldados por años de experiencia en los mercados financieros.</p>
        </div>
      </div>
    </section>

    <!-- STATS -->
    <section class="landing-stats-section">
      <div class="stats-grid">
        <div class="stat-block">
          <span class="stat-block-value">4.9/5</span>
          <span class="stat-block-label">Calificación Promedio</span>
        </div>
        <div class="stat-block">
          <span class="stat-block-value">+15</span>
          <span class="stat-block-label">Años de Experiencia</span>
        </div>
        <div class="stat-block">
          <span class="stat-block-value">3</span>
          <span class="stat-block-label">Roles Especializados</span>
        </div>
        <div class="stat-block">
          <span class="stat-block-value">24/7</span>
          <span class="stat-block-label">Acceso Ilimitado</span>
        </div>
      </div>
    </section>

    <!-- PRICING -->
    <section class="landing-section" id="pricing">
      <div class="landing-section-label">PLANES</div>
      <h2 class="landing-section-title">Inversión en tu <span class="gold">futuro</span></h2>
      <p class="landing-section-desc">Elige el plan que mejor se adapte a tus objetivos de aprendizaje.</p>
      <div class="pricing-grid">
        <div class="pricing-card">
          <div class="pricing-name">Starter</div>
          <div class="pricing-price"><span class="pricing-currency">$</span>0</div>
          <div class="pricing-period">Gratis</div>
          <ul class="pricing-features">
            <li>${checkIcon} Acceso a lecciones básicas</li>
            <li>${checkIcon} 1 sesión en vivo al mes</li>
            <li>${checkIcon} Tareas básicas</li>
            <li class="pricing-na">${crossIcon} Mentoría personalizada</li>
            <li class="pricing-na">${crossIcon} Certificación avanzada</li>
          </ul>
          <a class="btn btn-outline" href="/register" style="width:100%;justify-content:center">Comenzar</a>
        </div>
        <div class="pricing-card pricing-card-featured">
          <div class="pricing-badge">MÁS POPULAR</div>
          <div class="pricing-name">Pro</div>
          <div class="pricing-price"><span class="pricing-currency">$</span>29</div>
          <div class="pricing-period">/mes</div>
          <ul class="pricing-features">
            <li>${checkIcon} Todas las lecciones</li>
            <li>${checkIcon} Sesiones en vivo ilimitadas</li>
            <li>${checkIcon} Tareas con corrección</li>
            <li>${checkIcon} Mentoría grupal</li>
            <li class="pricing-na">${crossIcon} Certificación avanzada</li>
          </ul>
          <a class="btn btn-gold-premium" href="/register" style="width:100%;justify-content:center">Elegir Pro</a>
        </div>
        <div class="pricing-card">
          <div class="pricing-name">Elite</div>
          <div class="pricing-price"><span class="pricing-currency">$</span>79</div>
          <div class="pricing-period">/mes</div>
          <ul class="pricing-features">
            <li>${checkIcon} Todo lo de Pro</li>
            <li>${checkIcon} Mentoría 1:1 semanal</li>
            <li>${checkIcon} Señales en vivo</li>
            <li>${checkIcon} Certificación avanzada</li>
            <li>${checkIcon} Acceso a comunidad VIP</li>
          </ul>
          <a class="btn btn-outline" href="/register" style="width:100%;justify-content:center">Elegir Elite</a>
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="landing-section" id="testimonials">
      <div class="landing-section-label">TESTIMONIOS</div>
      <h2 class="landing-section-title">Lo que dicen nuestros <span class="gold">estudiantes</span></h2>
      <div class="testimonials-grid">
        <div class="testimonial-card">
          <div class="testimonial-stars">★★★★★</div>
          <p>"Pasé de perder dinero consistentemente a tener una estrategia sólida y rentable. La academia cambió mi forma de ver el mercado."</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar">C</div>
            <div>
              <div class="testimonial-name">Carlos Mendoza</div>
              <div class="testimonial-role">Estudiante Pro · 6 meses</div>
            </div>
          </div>
        </div>
        <div class="testimonial-card">
          <div class="testimonial-stars">★★★★★</div>
          <p>"Las sesiones en vivo son increíbles. Poder preguntar en tiempo real y ver el análisis del mercado mientras ocurre no tiene precio."</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar" style="background:linear-gradient(135deg,#C5A037,#E5C269);color:#0c0e14">M</div>
            <div>
              <div class="testimonial-name">María Fernanda</div>
              <div class="testimonial-role">Estudiante Elite · 1 año</div>
            </div>
          </div>
        </div>
        <div class="testimonial-card">
          <div class="testimonial-stars">★★★★★</div>
          <p>"La mentoría personalizada marcó la diferencia. En 3 meses estaba viendo resultados que no había logrado en años de trading autodidacta."</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar" style="background:linear-gradient(135deg,#2ecc71,#27ae60)">A</div>
            <div>
              <div class="testimonial-name">Andrés Rivera</div>
              <div class="testimonial-role">Estudiante Elite · 3 meses</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA SECTION -->
    <section class="landing-cta-section">
      <div class="cta-content">
        <h2>¿Listo para transformar tu <span class="gold">futuro financiero</span>?</h2>
        <p>Únete a miles de traders que ya están dominando los mercados con nuestra plataforma.</p>
        <a class="btn btn-gold-premium" href="/register" style="font-size:13px;padding:18px 36px">Crear Cuenta Gratis</a>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="landing-footer">
      <div class="footer-inner">
        <div class="footer-col">
          <div class="footer-logo">
            <svg width="18" height="18" viewBox="0 0 40 40" fill="none">
              <polyline points="4,28 14,16 22,22 36,8" stroke="#C5A037" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="36" cy="8" r="3" fill="#C5A037"/>
            </svg>
            <span>TradingAcademy</span>
          </div>
          <p class="footer-desc">Plataforma educativa premium para formación profesional en trading y mercados financieros.</p>
        </div>
        <div class="footer-col">
          <h4>Plataforma</h4>
          <a href="#features">Características</a>
          <a href="#pricing">Planes</a>
          <a href="/login">Iniciar Sesión</a>
        </div>
        <div class="footer-col">
          <h4>Recursos</h4>
          <a href="#">Blog</a>
          <a href="#">Tutoriales</a>
          <a href="#">FAQ</a>
        </div>
        <div class="footer-col">
          <h4>Legal</h4>
          <a href="#">Términos</a>
          <a href="#">Privacidad</a>
          <a href="#">Cookies</a>
        </div>
      </div>
      <div class="footer-bottom">
        © ${new Date().getFullYear()} TradingAcademy. Todos los derechos reservados.
      </div>
    </footer>
  `

  document.body.appendChild(container)
}

const featureIcon1 = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"/></svg>'
const featureIcon2 = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"/></svg>'
const featureIcon3 = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
const featureIcon4 = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"/></svg>'
const featureIcon5 = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"/></svg>'
const featureIcon6 = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"/></svg>'

const checkIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
const crossIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
