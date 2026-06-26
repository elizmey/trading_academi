// @ts-nocheck
import { icons } from '../../components/icons.js'
import { showToast } from '../../components/toast.js'

export function renderAdminSubscriptions(mainContent) {
  const plans = [
    { id: 'free', name: 'Free', price: 0, period: 'mes', students: 10, courses: 5, storage: '1GB', features: ['Lecciones básicas', 'Foro comunitario', 'Soporte email'] },
    { id: 'pro', name: 'Pro', price: 29, period: 'mes', students: 100, courses: 50, storage: '50GB', features: ['Todo Free', 'Clases en vivo', 'Mentoría grupal', 'Certificados', 'Soporte prioritario'], popular: true },
    { id: 'enterprise', name: 'Enterprise', price: 99, period: 'mes', students: 'Ilimitado', courses: 'Ilimitado', storage: '500GB', features: ['Todo Pro', 'API acceso', 'White label', 'Onboarding dedicado', 'SLA 99.9%', 'Soporte 24/7'] }
  ]

  mainContent.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
      <div class="section-title" style="margin-bottom:0">${icons.settings} <span class="gold">Suscripciones y Pagos</span></div>
    </div>

    <div class="card card-gold" style="margin-bottom:24px">
      <div style="display:flex;align-items:flex-start;gap:16px">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f1c40f" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        <div>
          <h3 style="font-size:16px;font-weight:600;margin-bottom:4px">Configuración de Pagos</h3>
          <p style="font-size:13px;color:var(--text-muted);line-height:1.6">Los cobros y suscripciones se procesarán a través de Stripe. Esta sección está preparada para la integración. <strong style="color:var(--gold-primary)">Próximamente disponible.</strong></p>
        </div>
      </div>
    </div>

    <div class="grid grid-3" style="margin-bottom:32px">
      <div class="stat-card">
        <div class="stat-icon">${icons.users}</div>
        <div class="stat-value">0</div>
        <div class="stat-label">Suscriptores Activos</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">${icons.grade}</div>
        <div class="stat-value">$0</div>
        <div class="stat-label">Ingresos este Mes</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">${icons.calendar}</div>
        <div class="stat-value">—</div>
        <div class="stat-label">Próximo Pago</div>
      </div>
    </div>

    <h3 style="font-size:16px;font-weight:600;margin-bottom:16px">${icons.grade} Planes Disponibles</h3>
    <div class="pricing-grid" style="grid-template-columns:repeat(3,1fr);gap:20px">
      ${plans.map(p => `
        <div class="pricing-card ${p.popular ? 'pricing-card-featured' : ''}" style="background:var(--bg-card);border:1px solid ${p.popular ? 'var(--border-gold)' : 'var(--border-color)'};border-radius:var(--radius-lg);overflow:hidden;transition:var(--transition)">
          ${p.popular ? '<div style="background:var(--gold-gradient);color:#0c0e14;text-align:center;padding:6px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1px">MÁS POPULAR</div>' : ''}
          <div style="padding:24px">
            <h4 style="font-size:14px;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:1px;margin-bottom:12px">${p.name}</h4>
            <div style="margin-bottom:20px">
              <span style="font-size:36px;font-weight:700;color:var(--text-primary)">$${p.price}</span>
              <span style="font-size:13px;color:var(--text-muted)">/${p.period}</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:20px;font-size:12px;color:var(--text-secondary)">
              <span>👥 Hasta ${p.students} estudiantes</span>
              <span>📚 Hasta ${p.courses} cursos</span>
              <span>💾 ${p.storage} almacenamiento</span>
            </div>
            <ul style="list-style:none;padding:0;margin:0 0 20px;display:flex;flex-direction:column;gap:8px">
              ${p.features.map(f => `
                <li style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text-secondary)">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2ecc71" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  ${f}
                </li>
              `).join('')}
            </ul>
            <button class="btn ${p.popular ? 'btn-gold-premium' : 'btn-outline'}" style="width:100%;justify-content:center" disabled>
              ${p.price === 0 ? 'Gratis' : 'Configurar Stripe'}
            </button>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="card card-gold" style="margin-top:32px">
      <h3 style="font-size:16px;font-weight:600;margin-bottom:16px">${icons.settings} Configuración de Stripe</h3>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div class="form-group-custom">
          <input type="password" id="stripeSecretKey" placeholder=" " value="••••••••••••••••">
          <label>Stripe Secret Key</label>
        </div>
        <div class="form-group-custom">
          <input type="text" id="stripePublishableKey" placeholder=" " value="pk_test_••••••••••••••">
          <label>Stripe Publishable Key</label>
        </div>
        <div class="form-group-custom">
          <select id="stripeCurrency" style="width:100%;padding:14px 16px;background:var(--bg-input);border:1px solid var(--border-color);border-radius:8px;color:var(--text-primary);font-size:14px">
            <option value="usd">USD - Dólar Americano</option>
            <option value="eur">EUR - Euro</option>
            <option value="mxn">MXN - Peso Mexicano</option>
            <option value="cop">COP - Peso Colombiano</option>
            <option value="pen">PEN - Sol Peruano</option>
          </select>
          <label>Moneda por Defecto</label>
        </div>
        <div class="form-group-custom">
          <input type="number" id="stripeTrialDays" placeholder=" " value="7">
          <label>Días de Prueba Gratis</label>
        </div>
      </div>
      <div style="display:flex;gap:12px;margin-top:20px">
        <button class="btn btn-gold-premium" id="saveStripeConfig" disabled>${icons.check} Guardar Configuración</button>
        <button class="btn btn-outline" id="testStripeBtn" disabled>${icons.link} Probar Conexión</button>
      </div>
      <p style="font-size:11px;color:var(--text-muted);margin-top:12px">${icons.lock} La integración con Stripe estará disponible en una próxima actualización. Los campos son solo de referencia.</p>
    </div>
  `

  document.getElementById('saveStripeConfig').addEventListener('click', () => {
    showToast('Configuración guardada (modo demo)', 'success')
  })

  document.getElementById('testStripeBtn').addEventListener('click', () => {
    showToast('Prueba de conexión: Stripe no está configurado aún', 'info')
  })
}
