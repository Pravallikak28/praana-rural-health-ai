/**
 * app.js — Main Application Orchestrator
 * Registers all routes, provides renderLayout(), and boots the app.
 */

// ============================================================
// Theme Manager — Dark / Light mode
// ============================================================
const Theme = (() => {
  const KEY = 'rh_theme';
  let current = localStorage.getItem(KEY) || 'light';

  const apply = (theme) => {
    current = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(KEY, theme);
    // Update all toggle buttons already in the DOM
    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
      btn.textContent = theme === 'dark' ? '☀️' : '🌙';
      btn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    });
    // Logo text colour is handled entirely by CSS [data-theme] selectors
    // — no inline style override needed.
  };

  const toggle = () => apply(current === 'dark' ? 'light' : 'dark');
  const get = () => current;

  // Apply immediately to prevent FOUC (flash of unstyled content)
  apply(current);

  return { apply, toggle, get };
})();


// ============================================================
// renderLayout() — Shared shell for all authenticated pages
// ============================================================
const NAV_ITEMS = {
  patient: [
    { path: 'patient/home', icon: '🏠', label: 'Home' },
    { path: 'patient/voice', icon: '🎤', label: 'Voice AI' },
    { path: 'patient/prescription', icon: '💊', label: 'Prescriptions' },
    { path: 'patient/risk', icon: '🔬', label: 'Risk Check' },
    { path: 'patient/card', icon: '🪪', label: 'Health Card' },
    { path: 'patient/doctors', icon: '👩‍⚕️', label: 'Doctors' },
    { path: 'patient/education', icon: '📚', label: 'Health Tips' },
    { path: 'patient/emergency', icon: '🚨', label: 'Emergency' },
  ],
  asha: [
    { path: 'asha/home', icon: '🏠', label: 'Dashboard' },
    { path: 'asha/form', icon: '➕', label: 'Add Patient' },
    { path: 'asha/patients', icon: '📋', label: 'Patients' },
  ],
  admin: [
    { path: 'admin/home', icon: '📊', label: 'Overview' },
    { path: 'admin/map', icon: '🗺️', label: 'Risk Map' },
    { path: 'admin/analytics', icon: '📈', label: 'Analytics' },
  ],
};

const BOTTOM_NAV_ITEMS = {
  patient: [
    { path: 'patient/home', icon: '🏠', label: 'Home' },
    { path: 'patient/voice', icon: '🎤', label: 'Voice AI' },
    { path: 'patient/risk', icon: '🔬', label: 'Risk' },
    { path: 'patient/card', icon: '🪪', label: 'Card' },
    { path: 'patient/emergency', icon: '🚨', label: 'SOS' },
  ],
  asha: [
    { path: 'asha/home', icon: '🏠', label: 'Home' },
    { path: 'asha/form', icon: '➕', label: 'Add' },
    { path: 'asha/patients', icon: '📋', label: 'Patients' },
  ],
  admin: [
    { path: 'admin/home', icon: '📊', label: 'Overview' },
    { path: 'admin/map', icon: '🗺️', label: 'Map' },
    { path: 'admin/analytics', icon: '📈', label: 'Charts' },
  ],
};

function renderLayout(role, activeKey, content) {
  const user = Auth.getUser();
  const navItems = NAV_ITEMS[role] || [];
  const bottomItems = BOTTOM_NAV_ITEMS[role] || [];
  const currentPath = Router.getCurrent();

  document.getElementById('app').innerHTML = `
    <!-- Navbar -->
    <nav class="navbar">
      <div class="praana-navbar-logo" onclick="Router.navigate('${role}/${role === 'patient' ? 'home' : role === 'asha' ? 'home' : 'home'}')" style="cursor:pointer;">
        <div class="praana-navbar-icon">
          <svg width="20" height="16" viewBox="0 0 64 36" fill="none">
            <path class="praana-ecg"
              d="M0 18 L10 18 L14 6 L19 30 L23 12 L27 22 L32 18 L54 18"
              stroke="#2dd4bf" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          </svg>
        </div>
        <div>
          <div class="praana-navbar-text-main">PRAANA</div>
          <div class="praana-navbar-text-sub">Rural Health Care India</div>
        </div>
      </div>
      <div class="navbar-user">
        <button class="theme-toggle-btn" onclick="Theme.toggle()" id="theme-toggle-btn"
          title="${Theme.get() === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}">
          ${Theme.get() === 'dark' ? '☀️' : '🌙'}
        </button>
        <span class="role-badge">${role === 'asha' ? '🩺 ASHA' : role === 'admin' ? '📊 Admin' : '👤 Patient'}</span>
        <span style="font-size:0.82rem;color:var(--text-secondary);margin-right:4px;" class="show-md">${user ? user.name.split(' ')[0] : ''}</span>
        <button class="btn-logout" onclick="Auth.logout()">Logout</button>
      </div>
    </nav>

    <!-- Main -->
    <div class="main-content">
      <div class="layout-with-sidebar">
        <!-- Sidebar -->
        <aside class="sidebar">
          <div style="padding:12px var(--sp-md);border-bottom:1px solid var(--border);">
            <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;">Navigation</div>
          </div>
          ${navItems.map(item => `
            <div class="sidebar-item ${currentPath === item.path || currentPath.startsWith(item.path) ? 'active' : ''}"
                 onclick="Router.navigate('${item.path}')">
              <span class="si-icon">${item.icon}</span>
              <span>${item.label}</span>
            </div>
          `).join('')}
        </aside>

        <!-- Page Content -->
        <div class="content-area">${content}</div>
      </div>
    </div>

    <!-- Mobile Bottom Nav -->
    <nav class="bottom-nav">
      <ul class="bottom-nav-list">
        ${bottomItems.map(item => `
          <li class="bottom-nav-item ${currentPath === item.path || (currentPath.startsWith(item.path) && item.path !== role + '/home') ? 'active' : ''}"
              onclick="Router.navigate('${item.path}')">
            <span class="bn-icon">${item.icon}</span>
            <span>${item.label}</span>
          </li>
        `).join('')}
      </ul>
    </nav>

    <!-- PRAANA Watermark -->
    <div class="praana-watermark">
      <div class="praana-watermark-icon">
        <svg width="12" height="10" viewBox="0 0 64 36" fill="none">
          <path d="M0 18 L10 18 L14 6 L19 30 L23 12 L27 22 L32 18 L54 18"
            stroke="#2dd4bf" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        </svg>
      </div>
      <span class="praana-watermark-text">PRAANA</span>
    </div>

    <!-- ── Floating SOS Button ─────────────── -->
    <button class="sos-fab" id="sos-fab-btn" onclick="triggerSOS()" title="Emergency SOS — Click to Alert ASHA & Family">
      <span class="sos-fab-icon">🆘</span>
      <span class="sos-fab-label">SOS</span>
    </button>

    <!-- ── Doctor Contact Modal ──────────────── -->
    <div class="contact-modal-overlay" id="contact-modal" style="display:none;" onclick="if(event.target===this)closeContactModal()">
      <div class="contact-modal-card">
        <div class="contact-modal-header">
          <div>
            <div class="contact-modal-doctorname" id="modal-doctor-name">Dr. —</div>
            <div class="contact-modal-spec" id="modal-doctor-spec">Specialist · PHC</div>
          </div>
          <button class="contact-modal-close" onclick="closeContactModal()">✕</button>
        </div>
        <div class="contact-modal-body">
          <a id="modal-call-btn" href="#" class="btn btn-primary" style="display:flex;align-items:center;gap:8px;justify-content:center;">
            📞 Call Now
          </a>
          <a id="modal-sms-btn" href="#" class="btn btn-ghost" style="display:flex;align-items:center;gap:8px;justify-content:center;">
            💬 Send Message / SMS
          </a>
          <div class="contact-modal-chat-wrap">
            <div class="contact-modal-chat-label">📝 Type a message to send via SMS</div>
            <textarea class="form-control" id="modal-chat-input" rows="3" placeholder="Hi Doctor, I have been experiencing...  (will open your SMS app with this text)"></textarea>
            <button class="btn btn-primary btn-sm" style="margin-top:8px;width:100%;" onclick="sendDoctorSMS()">
              📤 Open in SMS App
            </button>
          </div>
          <div style="font-size:0.78rem;color:var(--text-muted);text-align:center;margin-top:8px;">
            📱 Opens your phone's dialler / SMS app
          </div>
        </div>
      </div>
    </div>
  `;

  // Attach SOS click handler (needs to be in scope after innerHTML)
  window.triggerSOS = () => {
    const user = Auth.getUser();
    const alert = {
      id: 'a' + Date.now(),
      userId: user ? user.id : 'unknown',
      patient: user ? user.name : 'Unknown',
      village: user ? user.village : '',
      type: 'SOS',
      severity: 'critical',
      timestamp: new Date().toISOString(),
      message: 'SOS activated by patient.',
    };
    DB.addAlert(alert);
    // Web Audio API beep
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 150, 300].forEach(delay => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.frequency.value = 880;
        osc.type = 'square';
        gain.gain.setValueAtTime(0.3, ctx.currentTime + delay / 1000);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay / 1000 + 0.2);
        osc.start(ctx.currentTime + delay / 1000);
        osc.stop(ctx.currentTime + delay / 1000 + 0.25);
      });
    } catch (e) { }
    showToast('🚨 SOS Alert Sent! ASHA Worker & family notified.', 'error');
    Router.navigate('patient/emergency');
  };

  // Doctor contact modal helpers
  window.openContactModal = (id) => {
    const d = DB.doctors.find(x => x.id === id);
    if (!d) return;
    document.getElementById('modal-doctor-name').textContent = d.name;
    document.getElementById('modal-doctor-spec').textContent = `${d.spec} · ${d.phc}`;
    document.getElementById('modal-call-btn').href = `tel:${d.phone}`;
    document.getElementById('modal-sms-btn').href = `sms:${d.phone}?body=Hello%20${encodeURIComponent(d.name)}%2C%20I%20am%20a%20patient%20from%20PRAANA%20Rural%20Health%20App.%20I%20would%20like%20to%20discuss%20my%20health%20issue%20with%20you.`;
    document.getElementById('modal-chat-input').value = '';
    document.getElementById('contact-modal')._doctorPhone = d.phone;
    document.getElementById('contact-modal')._doctorName = d.name;
    document.getElementById('contact-modal').style.display = 'flex';
  };

  window.closeContactModal = () => {
    document.getElementById('contact-modal').style.display = 'none';
  };

  window.sendDoctorSMS = () => {
    const msg = document.getElementById('modal-chat-input').value.trim();
    const phone = document.getElementById('contact-modal')._doctorPhone;
    const name = document.getElementById('contact-modal')._doctorName;
    if (!msg) { showToast('Please type a message first.', 'error'); return; }
    const url = `sms:${phone}?body=${encodeURIComponent(`Hi ${name}, ${msg} — Sent via PRAANA Rural Health App`)}`;
    window.open(url, '_self');
    showToast('📱 Opening SMS app...', 'success');
  };
}


// ============================================================
// Route Registration
// ============================================================
function registerRoutes() {
  // Auth
  Router.register('login', LoginPage);
  Router.register('register', RegisterPage);

  // Patient routes
  Router.register('patient/home', PatientHomePage);
  Router.register('patient/voice', VoiceAssistantPage);
  Router.register('patient/prescription', PrescriptionPage);
  Router.register('patient/risk', RiskPredictionPage);
  Router.register('patient/card', HealthCardPage);
  Router.register('patient/doctors', DoctorMatchPage);
  Router.register('patient/emergency', EmergencyPage);
  Router.register('patient/education', HealthEducationPage);

  // ASHA routes
  Router.register('asha/home', AshaHomePage);
  Router.register('asha/form', PatientFormPage);
  Router.register('asha/patients', PatientListPage);

  // Admin routes
  Router.register('admin/home', AdminHomePage);
  Router.register('admin/map', RiskMapPage);
  Router.register('admin/analytics', AnalyticsPage);
}

// ============================================================
// Boot
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  registerRoutes();

  // If no hash, check if user is logged in and redirect accordingly
  if (!window.location.hash || window.location.hash === '#/' || window.location.hash === '#') {
    const user = Auth.getUser();
    if (user) {
      Router.redirectByRole(user.role);
    } else {
      Router.navigate('login');
    }
  } else {
    Router.handle();
  }
});
