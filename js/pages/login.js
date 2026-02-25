/**
 * login.js — Login page with full PRAANA hero logo
 */
const LoginPage = () => {
  const app = $('#app');
  app.innerHTML = `
    <div class="auth-page praana-auth-dark">

      <!-- ── Full PRAANA Hero Logo ─────────────── -->
      <div class="praana-hero">

        <!-- Animated Icon -->
        <div class="praana-hero-icon-wrap praana-a1">
          <div class="praana-ripple-1" style="position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(45,212,191,0.5);pointer-events:none;"></div>
          <div class="praana-ripple-2" style="position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(45,212,191,0.3);pointer-events:none;"></div>
          <div class="praana-breath praana-hero-breath"></div>

          <!-- Outer rotating tick ring -->
          <svg class="praana-ring-out" style="position:absolute;inset:-10px;" width="140" height="140" viewBox="0 0 140 140">
            ${Array.from({ length: 36 }).map((_, i) => {
    const a = i * 10 * Math.PI / 180;
    const maj = i % 3 === 0;
    const r1 = 66, r2 = maj ? 61 : 63;
    return `<line x1="${70 + r1 * Math.cos(a)}" y1="${70 + r1 * Math.sin(a)}"
                           x2="${70 + r2 * Math.cos(a)}" y2="${70 + r2 * Math.sin(a)}"
                           stroke="rgba(45,212,191,0.3)" stroke-width="${maj ? 1.5 : 0.8}"/>`;
  }).join('')}
          </svg>

          <!-- Inner rotating dashed ring -->
          <svg class="praana-ring-in" style="position:absolute;inset:10px;" width="100" height="100" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(45,212,191,0.12)" stroke-width="1" stroke-dasharray="3 6"/>
          </svg>

          <!-- Core icon -->
          <div class="praana-icon-dark praana-hero-core">
            <svg width="46" height="36" viewBox="0 0 64 36" fill="none">
              <line x1="0" y1="18" x2="64" y2="18" stroke="rgba(45,212,191,0.15)" stroke-width="1"/>
              <path class="praana-ecg"
                d="M0 18 L10 18 L14 6 L19 30 L23 12 L27 22 L32 18 L54 18"
                stroke="#2dd4bf" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
              <circle class="praana-dot" cx="32" cy="18" r="2.5" fill="#2dd4bf" opacity="0.7"/>
            </svg>
          </div>
        </div>

        <!-- Wordmark -->
        <div class="praana-a2" style="display:flex;flex-direction:column;align-items:center;gap:10px;">
          <div class="praana-hero-wordmark">PRAANA</div>
          <div class="praana-hero-divider">
            <div style="flex:1;height:1px;background:linear-gradient(90deg,transparent,rgba(45,212,191,0.4));"></div>
            <div style="width:5px;height:5px;border-radius:50%;background:#2dd4bf;opacity:0.6;"></div>
            <div style="flex:1;height:1px;background:linear-gradient(90deg,rgba(45,212,191,0.4),transparent);"></div>
          </div>
          <div class="praana-hero-tagline">Every breath. Every village. Every life.</div>
          <div class="praana-hero-caption">Rural Health Care India</div>
        </div>
      </div>

      <!-- ── Login Card ─────────────────────────── -->
      <div class="auth-card praana-a3">
        <div class="auth-tabs">
          <div class="auth-tab active" id="tab-login">Login</div>
          <div class="auth-tab" id="tab-register">Register</div>
        </div>
        <form id="login-form">
          <div class="form-group">
            <label class="form-label">📱 Mobile Number</label>
            <div style="position:relative;">
              <span style="position:absolute;left:12px;top:50%;transform:translateY(-50%);
                           color:var(--text-secondary);font-size:0.9rem;pointer-events:none;">+91</span>
              <input class="form-control" type="tel" id="login-phone"
                     placeholder="10-digit mobile number" required
                     pattern="[6-9][0-9]{9}"
                     maxlength="10"
                     style="padding-left:44px;"
                     value="9876543210" />
            </div>
            <div style="font-size:0.75rem;color:var(--text-muted);margin-top:4px;">
              Enter the 10-digit number registered with PRAANA
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">🔒 Password / PIN</label>
            <input class="form-control" type="password" id="login-password"
                   placeholder="Enter password or 4-digit PIN" required value="demo123" />
          </div>
          <div id="login-error" style="color:var(--danger);font-size:0.85rem;margin-bottom:8px;display:none;"></div>
          <button class="btn btn-primary btn-block" type="submit" id="login-btn">🔐 Login</button>
        </form>

        <!-- SMS quick contact -->
        <div style="margin-top:12px;padding:10px 12px;background:var(--primary-bg);border-radius:var(--r-md);
                    border:1px solid var(--primary);display:flex;align-items:center;gap:10px;font-size:0.82rem;">
          <span style="font-size:1.2rem;">💬</span>
          <div style="flex:1;color:var(--text-secondary);">
            Can't login? Contact your <strong>ASHA Worker</strong> for help
          </div>
          <a href="sms:9876543212?body=Help%20me%20login%20to%20PRAANA%20Rural%20Health%20App"
             class="btn btn-ghost btn-sm" style="white-space:nowrap;">📲 SMS ASHA</a>
        </div>

        <div class="divider">Demo Accounts</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <button class="btn btn-ghost btn-sm" onclick="LoginPage.fillDemo('9876543210','demo123')">
            👤 Patient — 📱 98765 43210
          </button>
          <button class="btn btn-ghost btn-sm" onclick="LoginPage.fillDemo('9876543212','demo123')">
            🩺 ASHA Worker — 📱 98765 43212
          </button>
          <button class="btn btn-ghost btn-sm" onclick="LoginPage.fillDemo('9876543213','demo123')">
            📊 Admin — 📱 98765 43213
          </button>
        </div>
      </div>

    </div>
  `;

  $('#tab-login').onclick = () => { Router.navigate('login'); };
  $('#tab-register').onclick = () => { Router.navigate('register'); };

  $('#login-form').onsubmit = (e) => {
    e.preventDefault();
    const phone = $('#login-phone').value.trim();
    const password = $('#login-password').value.trim();
    const user = Auth.login(phone, password);
    if (!user) {
      const err = $('#login-error');
      err.textContent = '❌ Mobile number or password is incorrect. Try the demo accounts below.';
      err.style.display = 'block';
      return;
    }
    showToast(`Welcome, ${user.name}! 👋`, 'success');
    Router.redirectByRole(user.role);
  };
};

LoginPage.fillDemo = (phone, pw) => {
  $('#login-phone').value = phone;
  $('#login-password').value = pw;
  const err = $('#login-error');
  if (err) err.style.display = 'none';
};

