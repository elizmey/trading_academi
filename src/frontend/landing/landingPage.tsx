// @ts-nocheck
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
          <a href="#how-it-works">Cómo Funciona</a>
          <a href="#live-trading">Operativas</a>
          <a href="#features">Características</a>
          <a href="#learning-path">Aprendizaje</a>
          <a href="#pricing">Planes</a>
          <a href="#testimonials">Testimonios</a>
        </div>
        <div class="landing-nav-actions">
          <a class="btn-nav" href="/login">Iniciar Sesión</a>
          <a class="btn-nav-primary" href="/register">Comenzar Gratis</a>
        </div>
      </div>
    </nav>

    <!-- URGENCY BANNER -->
    <div class="urgency-banner">
      <span class="urgency-text">${iStar} Oferta Especial: 7 Días Gratis en el Plan Pro — Sin Compromiso</span>
      <a href="/register" class="urgency-link">Reclamar Oferta →</a>
    </div>

    <!-- HERO -->
    <section class="landing-hero">
      <div class="hero-bg-grid"></div>
      <div class="hero-chart-bg">${chartBg}</div>
      <div class="hero-content">
        <div class="hero-badge">🏆 Plataforma Educativa #1 en Hispanoamérica</div>
        <h1>Domina los <span class="gold">Mercados Financieros</span><br>y Construye tu <span class="gold">Libertad Económica</span></h1>
        <p class="hero-sub">Aprende trading con profesionales activos en los mercados. Accede a lecciones estructuradas, sesiones en vivo, mentoría personalizada y una comunidad exclusiva de traders élite.</p>
        <div class="hero-cta">
          <a class="btn btn-gold-premium btn-lg" href="/register">
            ${iRocket} Empieza Gratis — 7 Días de Prueba
          </a>
          <a class="btn btn-outline btn-lg" href="#features">${iPlay} Ver Demo</a>
        </div>
        <div class="hero-stats">
          <div class="hero-stat"><span class="hero-stat-value">+2,500</span><span class="hero-stat-label">Estudiantes Activos</span></div>
          <div class="hero-stat"><span class="hero-stat-value">+180</span><span class="hero-stat-label">Lecciones Premium</span></div>
          <div class="hero-stat"><span class="hero-stat-value">4.9/5</span><span class="hero-stat-label">Calificación</span></div>
          <div class="hero-stat"><span class="hero-stat-value">97%</span><span class="hero-stat-label">Empleabilidad</span></div>
        </div>
      </div>
    </section>

    <!-- TRUST BADGES -->
    <section class="trust-section">
      <div class="trust-label">Utilizado por traders de las mejores empresas</div>
      <div class="trust-logos">
        <span class="trust-logo">${iLogo1}</span>
        <span class="trust-logo">${iLogo2}</span>
        <span class="trust-logo">${iLogo3}</span>
        <span class="trust-logo">${iLogo4}</span>
        <span class="trust-logo">${iLogo5}</span>
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section class="landing-section" id="how-it-works">
      <div class="landing-section-label">CÓMO FUNCIONA</div>
      <h2 class="landing-section-title">Comienza tu viaje en <span class="gold">3 pasos</span></h2>
      <p class="landing-section-desc">No necesitas experiencia previa. Nuestro método probado te lleva de principiante a trader profesional.</p>
      <div class="steps-grid">
        <div class="step-card">
          <div class="step-number">1</div>
          <div class="step-icon">${iUserPlus}</div>
          <h3>Crea tu Cuenta</h3>
          <p>Regístrate gratis y elige el rol que mejor se adapte a ti: Estudiante, Profesor o Admin. Acceso inmediato.</p>
        </div>
        <div class="step-arrow">${iArrow}</div>
        <div class="step-card">
          <div class="step-number">2</div>
          <div class="step-icon">${iBookOpen}</div>
          <h3>Aprende y Practica</h3>
          <p>Accede a lecciones por niveles, completa tareas con retroalimentación y asiste a sesiones en vivo semanales.</p>
        </div>
        <div class="step-arrow">${iArrow}</div>
        <div class="step-card">
          <div class="step-number">3</div>
          <div class="step-icon">${iTrendingUp}</div>
          <h3>Opera con Confianza</h3>
          <p>Aplica lo aprendido con estrategias reales. Obtén certificación y únete a nuestra comunidad de traders exitosos.</p>
        </div>
      </div>
    </section>

    <!-- FEATURES EXTENDED -->
    <section class="landing-section" id="features">
      <div class="landing-section-label">CARACTERÍSTICAS</div>
      <h2 class="landing-section-title">Todo lo que necesitas en un solo <span class="gold">lugar</span></h2>
      <p class="landing-section-desc">Una plataforma todo-en-uno diseñada para transformar tu conocimiento en resultados reales.</p>
      <div class="features-grid">
        <div class="feature-card card-glow">
          <div class="feature-card-icon">${iBook}</div>
          <h3>Biblioteca de Lecciones</h3>
          <p>Más de 180 lecciones en video y texto organizadas por niveles: Básico, Intermedio, Avanzado y Pro. Actualizadas semanalmente con análisis de mercado real.</p>
        </div>
        <div class="feature-card card-glow">
          <div class="feature-card-icon">${iLive}</div>
          <h3>Sesiones en Vivo Ilimitadas</h3>
          <p>Conéctate a sesiones semanales con traders profesionales. Análisis de mercado en tiempo real, preguntas y respuestas, y casos prácticos.</p>
        </div>
        <div class="feature-card card-glow">
          <div class="feature-card-icon">${iTask}</div>
          <h3>Tareas con Corrección</h3>
          <p>Ejercicios prácticos diseñados para reforzar cada lección. Cada tarea es revisada personalmente con retroalimentación detallada y sugerencias.</p>
        </div>
        <div class="feature-card card-glow">
          <div class="feature-card-icon">${iChart}</div>
          <h3>Análisis Técnico Profesional</h3>
          <p>Aprende patrones de velas, indicadores técnicos (RSI, MACD, Bollinger), soportes, resistencias y estrategias avanzadas de entrada y salida.</p>
        </div>
        <div class="feature-card card-glow">
          <div class="feature-card-icon">${iShield}</div>
          <h3>Gestión de Riesgo</h3>
          <p>Domina el arte de proteger tu capital. Aprende position sizing, stop loss, relación riesgo/beneficio y psicología del trading.</p>
        </div>
        <div class="feature-card card-glow">
          <div class="feature-card-icon">${iUsers}</div>
          <h3>Comunidad Exclusiva</h3>
          <p>Grupo privado de traders donde compartir análisis, señales y estrategias. Networking con estudiantes y profesionales del sector.</p>
        </div>
        <div class="feature-card card-glow">
          <div class="feature-card-icon">${iCert}</div>
          <h3>Certificación por Niveles</h3>
          <p>Obtén certificados oficiales al completar cada nivel. Respaldados por más de 15 años de experiencia en mercados financieros globales.</p>
        </div>
        <div class="feature-card card-glow">
          <div class="feature-card-icon">${iMobile}</div>
          <h3>Acceso Multiplataforma</h3>
          <p>Estudia desde cualquier dispositivo: desktop, tablet o móvil. Tu progreso se sincroniza automáticamente en todas tus sesiones.</p>
        </div>
        <div class="feature-card card-glow">
          <div class="feature-card-icon">${iHeadphones}</div>
          <h3>Soporte Prioritario 24/7</h3>
          <p>Atención personalizada vía chat y email. Los planes Pro y Elite tienen soporte prioritario con respuesta en menos de 2 horas.</p>
        </div>
      </div>
    </section>

    <!-- LEARNING PATH -->
    <section class="landing-section" id="learning-path">
      <div class="landing-section-label">RUTA DE APRENDIZAJE</div>
      <h2 class="landing-section-title">De principiante a <span class="gold">trader profesional</span></h2>
      <p class="landing-section-desc">Un camino estructurado en 4 niveles que te llevará desde los fundamentos hasta estrategias profesionales.</p>
      <div class="path-grid">
        <div class="path-card">
          <div class="path-level" style="background:rgba(52,152,219,0.1);color:var(--color-info)">NIVEL 1</div>
          <h3>Principiante</h3>
          <p>Fundamentos del trading, tipos de mercado, vocabulario financiero, psicología básica y primeros pasos en plataformas de trading.</p>
          <div class="path-meta">12 lecciones · 2 sesiones en vivo</div>
        </div>
        <div class="path-card">
          <div class="path-level" style="background:rgba(46,204,113,0.1);color:var(--color-success)">NIVEL 2</div>
          <h3>Intermedio</h3>
          <p>Análisis técnico, patrones de velas, indicadores, soportes y resistencias, tendencias, y desarrollo de tu primer plan de trading.</p>
          <div class="path-meta">24 lecciones · 4 sesiones en vivo</div>
        </div>
        <div class="path-card">
          <div class="path-level" style="background:rgba(197,160,55,0.1);color:var(--gold-primary)">NIVEL 3</div>
          <h3>Avanzado</h3>
          <p>Estrategias multiplataforma, gestión de riesgo profesional, derivados, opciones, futuros y psicología del trading avanzada.</p>
          <div class="path-meta">36 lecciones · 8 sesiones en vivo</div>
        </div>
        <div class="path-card path-card-featured">
          <div class="path-level" style="background:rgba(231,76,60,0.1);color:var(--color-error)">NIVEL 4</div>
          <h3>Pro <span style="font-size:10px;color:var(--gold-primary)">★ RECOMENDADO</span></h3>
          <p>Mentoría 1:1, señales en vivo, análisis de mercado semanal, construcción de cartera, y preparación para trading profesional.</p>
          <div class="path-meta">48 lecciones · 12 sesiones en vivo</div>
        </div>
      </div>
    </section>

    <!-- STATS -->
    <section class="landing-stats-section">
      <div class="stats-grid">
        <div class="stat-block">
          <span class="stat-block-value">+2,500</span>
          <span class="stat-block-label">Estudiantes Activos</span>
        </div>
        <div class="stat-block">
          <span class="stat-block-value">+180</span>
          <span class="stat-block-label">Lecciones Premium</span>
        </div>
        <div class="stat-block">
          <span class="stat-block-value">15+</span>
          <span class="stat-block-label">Años de Experiencia</span>
        </div>
        <div class="stat-block">
          <span class="stat-block-value">97%</span>
          <span class="stat-block-label">Tasas de Éxito</span>
        </div>
        <div class="stat-block">
          <span class="stat-block-value">24/7</span>
          <span class="stat-block-label">Acceso Ilimitado</span>
        </div>
        <div class="stat-block">
          <span class="stat-block-value">4.9★</span>
          <span class="stat-block-label">Calificación Promedio</span>
        </div>
      </div>
    </section>

    <!-- LIVE TRADING -->
    <section class="landing-section" id="live-trading" style="background:var(--bg-secondary);border-top:1px solid var(--border-color);border-bottom:1px solid var(--border-color)">
      <div class="landing-section-label">OPERATIVAS EN VIVO</div>
      <h2 class="landing-section-title">Mercados en <span class="gold">tiempo real</span></h2>
      <p class="landing-section-desc">Observa datos de mercado simulados en vivo. Los estudiantes de TradingAcademy practican en entornos reales antes de operar con capital propio.</p>
      <div class="live-trading-dashboard">
        <div class="live-trading-header">
          <div class="live-indicator"><span class="live-dot"></span> TRANSMITIENDO EN VIVO</div>
          <div class="live-viewers">${iUsers} 342 espectadores</div>
        </div>
        <div class="live-markets-grid">
          <div class="live-market-card" data-pair="EUR/USD" data-price="1.0942" data-change="+0.0028">
            <div class="live-market-pair">EUR/USD</div>
            <div class="live-market-price">1.0942</div>
            <div class="live-market-change positive">+0.0028 (0.26%)</div>
          </div>
          <div class="live-market-card" data-pair="BTC/USD" data-price="67,432" data-change="+1,245">
            <div class="live-market-pair">BTC/USD</div>
            <div class="live-market-price">67,432</div>
            <div class="live-market-change positive">+1,245 (1.88%)</div>
          </div>
          <div class="live-market-card" data-pair="S&P 500" data-price="5,432" data-change="-18">
            <div class="live-market-pair">S&P 500</div>
            <div class="live-market-price">5,432</div>
            <div class="live-market-change negative">-18 (0.33%)</div>
          </div>
          <div class="live-market-card" data-pair="XAU/USD" data-price="2,341" data-change="+12">
            <div class="live-market-pair">XAU/USD (Oro)</div>
            <div class="live-market-price">2,341</div>
            <div class="live-market-change positive">+12 (0.52%)</div>
          </div>
        </div>
        <div class="live-chart-area">
          <div class="live-chart-header">
            <span class="live-chart-title">EUR/USD — Gráfico en Vivo</span>
            <div class="live-chart-tf">
              <button class="tf-btn active">1M</button>
              <button class="tf-btn">5M</button>
              <button class="tf-btn">15M</button>
              <button class="tf-btn">1H</button>
            </div>
          </div>
          <div class="live-chart-body">${chartBg}</div>
        </div>
        <div class="live-trading-controls">
          <button class="btn-trade btn-trade-buy" id="mockBuyBtn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>
            COMPRAR
          </button>
          <div class="trade-amount-display">
            <span class="trade-label">Volumen</span>
            <span class="trade-value">0.10 LOTES</span>
          </div>
          <button class="btn-trade btn-trade-sell" id="mockSellBtn">
            VENDER
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
        </div>
        <div class="live-trading-footer">
          <div class="live-positions">
            <span class="live-pos-label">POSICIONES ABIERTAS EN LA SALA:</span>
            <span class="live-pos-buy">▲ 3 Compra</span>
            <span class="live-pos-sell">▼ 2 Venta</span>
          </div>
          <a href="/register" class="btn btn-gold-premium btn-sm">${iLogin} Abrir Cuenta Demo</a>
        </div>
      </div>
    </section>

    <!-- INSTRUCTORS -->
    <section class="landing-section" id="instructors">
      <div class="landing-section-label">INSTRUCTORES</div>
      <h2 class="landing-section-title">Aprende de <span class="gold">profesionales</span> en activo</h2>
      <p class="landing-section-desc">Nuestro equipo de instructores opera en los mercados diariamente y comparte su experiencia en vivo.</p>
      <div class="instructors-grid">
        <div class="instructor-card">
          <div class="instructor-avatar" style="background:linear-gradient(135deg,#C5A037,#E5C269);color:#0c0e14">CT</div>
          <h3>Carlos Trader</h3>
          <span class="instructor-role">Trader Profesional · 12 años</span>
          <p>Especialista en análisis técnico y gestión de riesgo. Ha operado en Forex, índices y criptomonedas con resultados consistentes.</p>
          <div class="instructor-stats">
            <span>${iCheck} 2,500+ estudiantes</span>
            <span>${iStar} 4.9 calificación</span>
          </div>
        </div>
        <div class="instructor-card">
          <div class="instructor-avatar" style="background:linear-gradient(135deg,#3498db,#2980b9);color:white">MG</div>
          <h3>María González</h3>
          <span class="instructor-role">Analista Financiera · 8 años</span>
          <p>Experta en mercados de renta variable y derivados. Análisis fundamental y técnico con enfoque en value investing.</p>
          <div class="instructor-stats">
            <span>${iCheck} 1,800+ estudiantes</span>
            <span>${iStar} 4.8 calificación</span>
          </div>
        </div>
        <div class="instructor-card">
          <div class="instructor-avatar" style="background:linear-gradient(135deg,#2ecc71,#27ae60);color:white">AR</div>
          <h3>Alejandro Ruiz</h3>
          <span class="instructor-role">Trader Algorítmico · 6 años</span>
          <p>Especialista en trading algorítmico y cuantitativo. Python, Machine Learning aplicado a mercados financieros.</p>
          <div class="instructor-stats">
            <span>${iCheck} 1,200+ estudiantes</span>
            <span>${iStar} 4.7 calificación</span>
          </div>
        </div>
      </div>
    </section>

    <!-- COMPARISON TABLE -->
    <section class="landing-section" id="comparison">
      <div class="landing-section-label">COMPARATIVA</div>
      <h2 class="landing-section-title">¿Por qué <span class="gold">TradingAcademy</span>?</h2>
      <p class="landing-section-desc">Compruébalo tú mismo. Somos la plataforma más completa para formación profesional en trading.</p>
      <div class="comparison-table">
        <div class="comp-row comp-header">
          <div class="comp-feature">Característica</div>
          <div class="comp-us"><strong>TradingAcademy</strong></div>
          <div class="comp-other">Otras Plataformas</div>
        </div>
        <div class="comp-row">
          <div class="comp-feature">Lecciones en video HD</div>
          <div class="comp-us">${iCheckGreen} Ilimitadas</div>
          <div class="comp-other">${iCross} Limitadas</div>
        </div>
        <div class="comp-row">
          <div class="comp-feature">Sesiones en vivo semanales</div>
          <div class="comp-us">${iCheckGreen} Incluidas</div>
          <div class="comp-other">${iCross} No incluyen</div>
        </div>
        <div class="comp-row">
          <div class="comp-feature">Corrección personalizada de tareas</div>
          <div class="comp-us">${iCheckGreen} Sí</div>
          <div class="comp-other">${iCross} Automatizada</div>
        </div>
        <div class="comp-row">
          <div class="comp-feature">Mentoría 1:1</div>
          <div class="comp-us">${iCheckGreen} En plan Elite</div>
          <div class="comp-other">${iCross} No disponible</div>
        </div>
        <div class="comp-row">
          <div class="comp-feature">Certificación profesional</div>
          <div class="comp-us">${iCheckGreen} 4 niveles</div>
          <div class="comp-other">${iCross} 1 nivel</div>
        </div>
        <div class="comp-row">
          <div class="comp-feature">Comunidad exclusiva</div>
          <div class="comp-us">${iCheckGreen} VIP incluida</div>
          <div class="comp-other">${iCross} Sin comunidad</div>
        </div>
        <div class="comp-row">
          <div class="comp-feature">Soporte 24/7</div>
          <div class="comp-us">${iCheckGreen} Prioritario</div>
          <div class="comp-other">${iCross} Limitado</div>
        </div>
        <div class="comp-row">
          <div class="comp-feature">Garantía de devolución</div>
          <div class="comp-us">${iCheckGreen} 30 días</div>
          <div class="comp-other">${iCross} No ofrecen</div>
        </div>
      </div>
    </section>

    <!-- PRICING -->
    <section class="landing-section" id="pricing">
      <div class="landing-section-label">PLANES</div>
      <h2 class="landing-section-title">Inversión en tu <span class="gold">futuro financiero</span></h2>
      <p class="landing-section-desc">Elige el plan perfecto para tu nivel. Todos incluyen 7 días de prueba gratuita.</p>
      <div class="pricing-billing">
        <span class="billing-option active">Mensual</span>
        <span class="billing-option">Anual <span class="billing-save">Ahorra 40%</span></span>
      </div>
      <div class="pricing-grid">
        <div class="pricing-card">
          <div class="pricing-name">Starter</div>
          <div class="pricing-price"><span class="pricing-currency">$</span>0</div>
          <div class="pricing-period">Gratis · Siempre</div>
          <ul class="pricing-features">
            <li>${iCheckGreen} 10 lecciones básicas</li>
            <li>${iCheckGreen} 1 sesión en vivo/mes</li>
            <li>${iCheckGreen} Tareas automatizadas</li>
            <li>${iCheckGreen} Perfil de estudiante</li>
            <li class="pricing-na">${iCrossRed} Mentoría personalizada</li>
            <li class="pricing-na">${iCrossRed} Certificación avanzada</li>
            <li class="pricing-na">${iCrossRed} Comunidad VIP</li>
          </ul>
          <a class="btn btn-outline" href="/register" style="width:100%;justify-content:center">Empezar Gratis</a>
        </div>
        <div class="pricing-card pricing-card-featured">
          <div class="pricing-badge">MÁS POPULAR</div>
          <div class="pricing-save">Ahorra $120/año</div>
          <div class="pricing-name">Pro</div>
          <div class="pricing-price"><span class="pricing-currency">$</span>29</div>
          <div class="pricing-period">/mes · Facturado mensual</div>
          <ul class="pricing-features">
            <li>${iCheckGreen} Todas las lecciones (180+)</li>
            <li>${iCheckGreen} Sesiones en vivo ilimitadas</li>
            <li>${iCheckGreen} Corrección personalizada</li>
            <li>${iCheckGreen} Mentoría grupal semanal</li>
            <li>${iCheckGreen} Certificación niveles 1-3</li>
            <li>${iCheckGreen} Soporte prioritario</li>
            <li class="pricing-na">${iCrossRed} Mentoría 1:1</li>
          </ul>
          <a class="btn btn-gold-premium" href="/register" style="width:100%;justify-content:center">${iRocket} Probar 7 Días Gratis</a>
        </div>
        <div class="pricing-card">
          <div class="pricing-name">Elite</div>
          <div class="pricing-price"><span class="pricing-currency">$</span>79</div>
          <div class="pricing-period">/mes · Facturado mensual</div>
          <ul class="pricing-features">
            <li>${iCheckGreen} Todo lo de Pro</li>
            <li>${iCheckGreen} Mentoría 1:1 semanal</li>
            <li>${iCheckGreen} Señales en vivo</li>
            <li>${iCheckGreen} Certificación nivel 4</li>
            <li>${iCheckGreen} Comunidad VIP exclusiva</li>
            <li>${iCheckGreen} Análisis de cartera</li>
            <li>${iCheckGreen} Soporte premium 24/7</li>
          </ul>
          <a class="btn btn-outline" href="/register" style="width:100%;justify-content:center">${iStar} Elegir Elite</a>
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="landing-section" id="testimonials">
      <div class="landing-section-label">TESTIMONIOS</div>
      <h2 class="landing-section-title">Lo que dicen nuestros <span class="gold">estudiantes</span></h2>
      <p class="landing-section-desc">Más de 2,500 estudiantes ya transformaron su futuro financiero con nosotros.</p>
      <div class="testimonials-grid">
        <div class="testimonial-card">
          <div class="testimonial-rating">★★★★★ <span class="rating-num">5.0</span></div>
          <p>"Pasé de perder dinero consistentemente a tener una estrategia sólida y rentable. La academia cambió mi forma de ver el mercado por completo."</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar">CM</div>
            <div>
              <div class="testimonial-name">Carlos Mendoza</div>
              <div class="testimonial-role">Estudiante Pro · 6 meses</div>
            </div>
          </div>
        </div>
        <div class="testimonial-card">
          <div class="testimonial-rating">★★★★★ <span class="rating-num">5.0</span></div>
          <p>"Las sesiones en vivo son increíbles. Poder preguntar en tiempo real y ver el análisis del mercado mientras ocurre no tiene precio. Recomendado 100%."</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar" style="background:linear-gradient(135deg,#C5A037,#E5C269);color:#0c0e14">MF</div>
            <div>
              <div class="testimonial-name">María Fernanda L.</div>
              <div class="testimonial-role">Estudiante Elite · 1 año</div>
            </div>
          </div>
        </div>
        <div class="testimonial-card">
          <div class="testimonial-rating">★★★★★ <span class="rating-num">5.0</span></div>
          <p>"La mentoría personalizada marcó la diferencia. En 3 meses estaba viendo resultados que no había logrado en años de trading autodidacta. Transformador."</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar" style="background:linear-gradient(135deg,#2ecc71,#27ae60);color:white">AR</div>
            <div>
              <div class="testimonial-name">Andrés Rivera</div>
              <div class="testimonial-role">Estudiante Elite · 3 meses</div>
            </div>
          </div>
        </div>
        <div class="testimonial-card">
          <div class="testimonial-rating">★★★★★ <span class="rating-num">5.0</span></div>
          <p>"Empecé sin saber nada de trading y ahora gestiono mi propia cartera. El método paso a paso y el acompañamiento de los instructores es excepcional."</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar" style="background:linear-gradient(135deg,#3498db,#2980b9);color:white">LP</div>
            <div>
              <div class="testimonial-name">Laura Pérez</div>
              <div class="testimonial-role">Estudiante Pro · 4 meses</div>
            </div>
          </div>
        </div>
        <div class="testimonial-card">
          <div class="testimonial-rating">★★★★★ <span class="rating-num">5.0</span></div>
          <p>"La sección de gestión de riesgo salvó mi capital. Ahora entiendo que el trading no es solo ganar, sino saber proteger lo que tienes. Lección invaluable."</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar" style="background:linear-gradient(135deg,#e74c3c,#c0392b);color:white">DM</div>
            <div>
              <div class="testimonial-name">Diego Martínez</div>
              <div class="testimonial-role">Estudiante Pro · 8 meses</div>
            </div>
          </div>
        </div>
        <div class="testimonial-card">
          <div class="testimonial-rating">★★★★★ <span class="rating-num">5.0</span></div>
          <p>"La comunidad VIP es un game changer. Compartir análisis y señales con otros traders mientras los instructores guían la discusión acelera el aprendizaje."</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar" style="background:linear-gradient(135deg,#9b59b6,#8e44ad);color:white">SC</div>
            <div>
              <div class="testimonial-name">Sofía Castillo</div>
              <div class="testimonial-role">Estudiante Elite · 5 meses</div>
            </div>
          </div>
        </div>
      </div>
      <div class="testimonials-cta">
        <a href="/register" class="btn btn-gold-premium">${iUsers} Únete a +2,500 Estudiantes</a>
      </div>
    </section>

    <!-- FAQ -->
    <section class="landing-section" id="faq">
      <div class="landing-section-label">FAQ</div>
      <h2 class="landing-section-title">Preguntas <span class="gold">frecuentes</span></h2>
      <p class="landing-section-desc">Resolvemos tus dudas antes de que empieces.</p>
      <div class="faq-list">
        <div class="faq-item">
          <button class="faq-question">¿Necesito experiencia previa en trading? <span class="faq-chevron">${iChevronDown}</span></button>
          <div class="faq-answer"><p>No, absolutamente no. Nuestra plataforma está diseñada para llevarte desde cero hasta nivel profesional. Comenzamos con los fundamentos básicos y avanzamos progresivamente. Cada nivel prepara el terreno para el siguiente.</p></div>
        </div>
        <div class="faq-item">
          <button class="faq-question">¿Cómo funcionan las sesiones en vivo? <span class="faq-chevron">${iChevronDown}</span></button>
          <div class="faq-answer"><p>Las sesiones en vivo se realizan semanalmente por Zoom o Google Meet. Durante la sesión, nuestros instructores analizan el mercado en tiempo real, responden preguntas y resuelven casos prácticos. Quedan grabadas para que puedas verlas después.</p></div>
        </div>
        <div class="faq-item">
          <button class="faq-question">¿Puedo cancelar mi suscripción en cualquier momento? <span class="faq-chevron">${iChevronDown}</span></button>
          <div class="faq-answer"><p>Sí, puedes cancelar cuando quieras sin penalización. Si cancelas dentro de los primeros 7 días, te reembolsamos el 100%. Si cancelas después, seguirás teniendo acceso hasta el final del período facturado.</p></div>
        </div>
        <div class="faq-item">
          <button class="faq-question">¿Qué incluye la certificación? <span class="faq-chevron">${iChevronDown}</span></button>
          <div class="faq-answer"><p>Al completar cada nivel obtienes un certificado digital verificable. El nivel 4 (Pro) incluye una certificación avanzada que acredita competencias profesionales en trading, reconocida por nuestras empresas partner.</p></div>
        </div>
        <div class="faq-item">
          <button class="faq-question">¿Hay límite de tiempo para completar los cursos? <span class="faq-chevron">${iChevronDown}</span></button>
          <div class="faq-answer"><p>No, no hay límite de tiempo. Accedes a todo el contenido de tu plan de forma ilimitada mientras tengas la suscripción activa. Puedes avanzar a tu propio ritmo, repasar lecciones y volver a ver las sesiones grabadas.</p></div>
        </div>
        <div class="faq-item">
          <button class="faq-question">¿Ofrecen descuentos para grupos o empresas? <span class="faq-chevron">${iChevronDown}</span></button>
          <div class="faq-answer"><p>Sí, ofrecemos planes corporativos y descuentos para grupos a partir de 5 estudiantes. Contáctanos para recibir una cotización personalizada con precios especiales y características adaptadas a tu organización.</p></div>
        </div>
      </div>
    </section>

    <!-- LIVE RESULTS -->
    <section class="landing-section" id="results">
      <div class="landing-section-label">RESULTADOS</div>
      <h2 class="landing-section-title">Resultados <span class="gold">reales</span> de nuestros estudiantes</h2>
      <p class="landing-section-desc">Métricas promedio de nuestros estudiantes después de completar el programa.</p>
      <div class="results-grid">
        <div class="result-card">
          <div class="result-icon">${iTrendingUp}</div>
          <div class="result-value">+34%</div>
          <div class="result-label">Rendimiento promedio anual</div>
          <div class="result-sub">Basado en carteras de estudiantes Pro y Elite</div>
        </div>
        <div class="result-card">
          <div class="result-icon">${iShield}</div>
          <div class="result-value">-72%</div>
          <div class="result-label">Reducción de pérdidas</div>
          <div class="result-sub">Después de aplicar gestión de riesgo profesional</div>
        </div>
        <div class="result-card">
          <div class="result-icon">${iCert}</div>
          <div class="result-value">87%</div>
          <div class="result-label">Tasa de aprobación</div>
          <div class="result-sub">Estudiantes que completan el nivel 4 de certificación</div>
        </div>
        <div class="result-card">
          <div class="result-icon">${iBriefcase}</div>
          <div class="result-value">3.2</div>
          <div class="result-label">Meses para ser rentable</div>
          <div class="result-sub">Tiempo promedio de estudiantes dedicados</div>
        </div>
      </div>
    </section>

    <!-- NEWSLETTER -->
    <section class="newsletter-section">
      <div class="newsletter-content">
        <h2>${iMail} Recibe análisis de mercado <span class="gold">gratis</span></h2>
        <p>Suscríbete a nuestro newsletter semanal y recibe análisis técnico, señales y contenido exclusivo directamente en tu correo.</p>
        <form class="newsletter-form" id="newsletterForm">
          <input type="email" placeholder="Tu mejor correo electrónico" required>
          <button type="submit" class="btn btn-gold-premium">Suscribirme Gratis</button>
        </form>
        <p class="newsletter-disclaimer">Sin spam. Solo contenido de valor. Puedes darte de baja en cualquier momento.</p>
      </div>
    </section>

    <!-- FINAL CTA WITH GUARANTEE -->
    <section class="landing-cta-section">
      <div class="cta-content">
        <div class="guarantee-badge">${iShieldGold} Garantía de Devolución de 30 Días</div>
        <h2>¿Listo para transformar tu <span class="gold">futuro financiero</span>?</h2>
        <p>Únete a +2,500 estudiantes que ya dominan los mercados. Prueba 7 días gratis, sin compromiso.</p>
        <div class="cta-buttons">
          <a class="btn btn-gold-premium btn-lg" href="/register">${iRocket} Crear Cuenta Gratis</a>
          <a class="btn btn-outline btn-lg" href="/login">${iLogin} Iniciar Sesión</a>
        </div>
        <div class="cta-trust">
          <span>${iLock} Pago 100% seguro</span>
          <span>${iCheckCircle} Sin compromiso</span>
          <span>${iClock} Cancelas cuando quieras</span>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="landing-footer">
      <div class="footer-inner">
        <div class="footer-col footer-col-brand">
          <div class="footer-logo">
            <svg width="20" height="20" viewBox="0 0 40 40" fill="none">
              <polyline points="4,28 14,16 22,22 36,8" stroke="#C5A037" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="36" cy="8" r="3" fill="#C5A037"/>
            </svg>
            <span>TradingAcademy</span>
          </div>
          <p class="footer-desc">Plataforma educativa premium para formación profesional en trading y mercados financieros. +15 años de experiencia formando traders exitosos.</p>
          <div class="footer-social">
            <a href="#" aria-label="YouTube">${iYoutube}</a>
            <a href="#" aria-label="Twitter">${iTwitter}</a>
            <a href="#" aria-label="Instagram">${iInstagram}</a>
            <a href="#" aria-label="LinkedIn">${iLinkedin}</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Plataforma</h4>
          <a href="#features">Características</a>
          <a href="#how-it-works">Cómo Funciona</a>
          <a href="#pricing">Planes</a>
          <a href="#testimonials">Testimonios</a>
          <a href="/login">Iniciar Sesión</a>
        </div>
        <div class="footer-col">
          <h4>Recursos</h4>
          <a href="#">Blog de Trading</a>
          <a href="#">Guías y Tutoriales</a>
          <a href="#">Calculadora de Riesgo</a>
          <a href="#">Glosario Financiero</a>
          <a href="#">FAQ</a>
        </div>
        <div class="footer-col">
          <h4>Empresa</h4>
          <a href="#">Sobre Nosotros</a>
          <a href="#">Instructores</a>
          <a href="#">Afiliados</a>
          <a href="#">Para Empresas</a>
        </div>
        <div class="footer-col">
          <h4>Legal</h4>
          <a href="#">Términos del Servicio</a>
          <a href="#">Política de Privacidad</a>
          <a href="#">Política de Cookies</a>
          <a href="#">Aviso Legal</a>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="footer-bottom-inner">
          <span>© ${new Date().getFullYear()} TradingAcademy. Todos los derechos reservados.</span>
          <span class="footer-risk">Advertencia: El trading conlleva riesgo de pérdida. Solo invierte capital que puedas permitirte perder.</span>
        </div>
      </div>
    </footer>
  `

  document.body.appendChild(container)

  // FAQ accordion
  container.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item')
      const isOpen = item.classList.contains('open')
      container.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'))
      if (!isOpen) item.classList.add('open')
    })
  })

  // Newsletter form
  const nf = document.getElementById('newsletterForm')
  if (nf) {
    nf.addEventListener('submit', e => {
      e.preventDefault()
      const input = nf.querySelector('input')
      if (input.value.trim()) {
        const btn = nf.querySelector('button')
        btn.textContent = '✓ ¡Suscrito!'
        btn.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)'
        input.value = ''
        setTimeout(() => { btn.textContent = 'Suscribirme Gratis'; btn.style.background = '' }, 3000)
      }
    })
  }

  // Mock Buy/Sell buttons
  const buyBtn = document.getElementById('mockBuyBtn')
  const sellBtn = document.getElementById('mockSellBtn')
  if (buyBtn) {
    buyBtn.addEventListener('click', () => {
      buyBtn.textContent = '✓ Orden de Compra Enviada'
      buyBtn.style.background = 'linear-gradient(135deg,#27ae60,#1e8449)'
      setTimeout(() => { buyBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg> COMPRAR'; buyBtn.style.background = '' }, 2500)
    })
  }
  if (sellBtn) {
    sellBtn.addEventListener('click', () => {
      sellBtn.textContent = '✓ Orden de Venta Enviada'
      sellBtn.style.background = 'linear-gradient(135deg,#c0392b,#a93226)'
      setTimeout(() => { sellBtn.innerHTML = 'VENDER <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>'; sellBtn.style.background = '' }, 2500)
    })
  }
}

/* ===== ICONS & SVG ASSETS ===== */
const iStar = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12,2 15,9 22,9 16,14 18,21 12,16 6,21 8,14 2,9 9,9"/></svg>'
const iRocket = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 3.424m5.96 10.947a6 6 0 00-5.84-7.38m-.76 8.072A6 6 0 0012 6.5m.764 5.966A6 6 0 0012 6.5"/></svg>'
const iPlay = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>'
const iLogo1 = '<svg width="80" height="24" viewBox="0 0 80 24"><rect x="0" y="2" width="18" height="18" rx="3" fill="currentColor" opacity="0.2"/><rect x="22" y="4" width="10" height="2" rx="1" fill="currentColor" opacity="0.3"/><rect x="22" y="9" width="14" height="2" rx="1" fill="currentColor" opacity="0.3"/><rect x="22" y="14" width="8" height="2" rx="1" fill="currentColor" opacity="0.3"/></svg>'
const iLogo2 = '<svg width="80" height="24" viewBox="0 0 80 24"><circle cx="9" cy="12" r="7" fill="currentColor" opacity="0.15"/><rect x="20" y="4" width="12" height="2" rx="1" fill="currentColor" opacity="0.3"/><rect x="20" y="9" width="16" height="2" rx="1" fill="currentColor" opacity="0.3"/><rect x="20" y="14" width="10" height="2" rx="1" fill="currentColor" opacity="0.3"/></svg>'
const iLogo3 = '<svg width="80" height="24" viewBox="0 0 80 24"><polygon points="9,4 18,20 0,20" fill="currentColor" opacity="0.15"/><rect x="22" y="4" width="14" height="2" rx="1" fill="currentColor" opacity="0.3"/><rect x="22" y="9" width="10" height="2" rx="1" fill="currentColor" opacity="0.3"/><rect x="22" y="14" width="12" height="2" rx="1" fill="currentColor" opacity="0.3"/></svg>'
const iLogo4 = '<svg width="80" height="24" viewBox="0 0 80 24"><rect x="2" y="2" width="14" height="20" rx="2" fill="currentColor" opacity="0.15"/><rect x="20" y="4" width="12" height="2" rx="1" fill="currentColor" opacity="0.3"/><rect x="20" y="9" width="15" height="2" rx="1" fill="currentColor" opacity="0.3"/><rect x="20" y="14" width="11" height="2" rx="1" fill="currentColor" opacity="0.3"/></svg>'
const iLogo5 = '<svg width="80" height="24" viewBox="0 0 80 24"><path d="M4,12 L8,4 L12,12 L8,20 Z" fill="currentColor" opacity="0.15"/><rect x="16" y="4" width="13" height="2" rx="1" fill="currentColor" opacity="0.3"/><rect x="16" y="9" width="9" height="2" rx="1" fill="currentColor" opacity="0.3"/><rect x="16" y="14" width="14" height="2" rx="1" fill="currentColor" opacity="0.3"/></svg>'
const iUserPlus = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M19 21v-2a4 4 0 00-4-4H9a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/><line x1="17" y1="8" x2="21" y2="8"/><line x1="19" y1="6" x2="19" y2="10"/></svg>'
const iBookOpen = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"/></svg>'
const iTrendingUp = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>'
const iArrow = '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" stroke-width="1.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'
const iBook = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19.5v-15A2.5 2.5 0 016.5 2H20v20H6.5a2.5 2.5 0 010-5H20"/></svg>'
const iLive = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>'
const iTask = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/><polyline points="9 14 11 16 15 12"/></svg>'
const iChart = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"/></svg>'
const iShield = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
const iUsers = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>'
const iCert = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>'
const iMobile = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>'
const iHeadphones = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 18v-6a9 9 0 0118 0v6"/><path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z"/></svg>'
const iCheck = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
const iCheckGreen = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2ecc71" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
const iCross = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
const iCrossRed = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e74c3c" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
const iChevronDown = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>'
const iMail = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>'
const iShieldGold = '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#C5A037" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10" stroke="#C5A037"/></svg>'
const iLock = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>'
const iCheckCircle = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
const iClock = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
const iLogin = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>'
const iBriefcase = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>'
const iYoutube = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>'
const iTwitter = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
const iInstagram = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>'
const iLinkedin = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>'

const chartBg = '<svg width="600" height="200" viewBox="0 0 600 200" fill="none" opacity="0.06"><path d="M0 180 Q50 160 100 170 Q150 180 200 150 Q250 120 300 130 Q350 140 400 90 Q450 40 500 60 Q550 80 600 20" stroke="#C5A037" stroke-width="2" fill="none"/><path d="M0 190 Q50 175 100 180 Q150 185 200 165 Q250 145 300 150 Q350 155 400 115 Q450 75 500 90 Q550 105 600 55" stroke="#C5A037" stroke-width="1.5" fill="none" opacity="0.5"/><path d="M0 195 Q50 185 100 188 Q150 191 200 175 Q250 159 300 165 Q350 171 400 135 Q450 99 500 110 Q550 121 600 75" stroke="#C5A037" stroke-width="1" fill="none" opacity="0.3"/></svg>'
