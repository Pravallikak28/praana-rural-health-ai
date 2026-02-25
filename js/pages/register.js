/**
 * register.js — Phone-first registration page
 */
const RegisterPage = () => {
  const app = $('#app');
  app.innerHTML = `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-logo">
          <div class="logo-big">🏥</div>
          <h1>Create Account</h1>
          <p>Join PRAANA Rural Health Care</p>
        </div>
        <div class="auth-tabs">
          <div class="auth-tab" id="tab-login">Login</div>
          <div class="auth-tab active" id="tab-register">Register</div>
        </div>
        <form id="register-form">
          <div class="form-group">
            <label class="form-label">Full Name *</label>
            <input class="form-control" type="text" id="reg-name" placeholder="Your full name" required />
          </div>
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Age *</label>
              <input class="form-control" type="number" id="reg-age" placeholder="Age" required min="1" max="120" />
            </div>
            <div class="form-group">
              <label class="form-label">Role *</label>
              <select class="form-control" id="reg-role">
                <option value="patient">Patient / Family</option>
                <option value="asha">ASHA Worker</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Village *</label>
            <select class="form-control" id="reg-village">
              <option value="Nandivada">Nandivada</option>
              <option value="Gudivada">Gudivada</option>
              <option value="Pedana">Pedana</option>
              <option value="Machilipatnam">Machilipatnam</option>
              <option value="Avanigadda">Avanigadda</option>
              <option value="Gannavaram">Gannavaram</option>
              <option value="Pedaganjam">Pedaganjam</option>
              <option value="Bantumilli">Bantumilli</option>
            </select>
          </div>

          <!-- Phone — PRIMARY login credential -->
          <div class="form-group">
            <label class="form-label">📱 Mobile Number * <span style="font-size:0.75rem;color:var(--primary);">(used to login)</span></label>
            <div style="position:relative;">
              <span style="position:absolute;left:12px;top:50%;transform:translateY(-50%);
                           color:var(--text-secondary);font-size:0.9rem;pointer-events:none;">+91</span>
              <input class="form-control" type="tel" id="reg-phone"
                     placeholder="10-digit mobile number" required
                     pattern="[6-9][0-9]{9}" maxlength="10"
                     style="padding-left:44px;" />
            </div>
          </div>

          <!-- Email — OPTIONAL -->
          <div class="form-group">
            <label class="form-label">📧 Email Address <span style="font-size:0.75rem;color:var(--text-muted);">(optional)</span></label>
            <input class="form-control" type="email" id="reg-email" placeholder="your@email.com (optional)" />
          </div>

          <div class="form-group">
            <label class="form-label">🔒 Password / PIN *</label>
            <input class="form-control" type="password" id="reg-password"
                   placeholder="Min 6 characters or 4-digit PIN" required minlength="4" />
          </div>
          <div id="reg-error" style="color:var(--danger);font-size:0.85rem;margin-bottom:8px;display:none;"></div>
          <button class="btn btn-primary btn-block" type="submit">✅ Create Account</button>
        </form>
        <p style="text-align:center;margin-top:16px;font-size:0.85rem;color:var(--text-muted)">
          Already have an account? <a href="#/login">Login with mobile number</a>
        </p>
      </div>
    </div>
  `;

  $('#tab-login').onclick = () => Router.navigate('login');
  $('#tab-register').onclick = () => Router.navigate('register');

  $('#register-form').onsubmit = (e) => {
    e.preventDefault();
    const phone = $('#reg-phone').value.trim();
    const name = $('#reg-name').value.trim();

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      const err = $('#reg-error');
      err.textContent = '❌ Please enter a valid 10-digit Indian mobile number.';
      err.style.display = 'block';
      return;
    }

    const data = {
      name,
      age: parseInt($('#reg-age').value),
      role: $('#reg-role').value,
      village: $('#reg-village').value,
      phone,
      email: $('#reg-email').value.trim() || `${phone}@praana.local`,
      password: $('#reg-password').value,
      bloodGroup: 'Unknown',
    };

    const result = Auth.register(data);
    if (result.error) {
      const err = $('#reg-error');
      err.textContent = result.error;
      err.style.display = 'block';
      return;
    }

    // Offer SMS welcome confirmation
    const smsUrl = `sms:${phone}?body=Welcome%20to%20PRAANA%20Rural%20Health%20App%2C%20${encodeURIComponent(name)}!%20Your%20account%20has%20been%20created.%20Login%20with%20your%20mobile%20number%3A%20${phone}`;
    showToast(`Account created! Welcome, ${name} 🎉`, 'success');

    // Ask to send SMS welcome
    setTimeout(() => {
      if (confirm(`✅ Account created!\n\nSend an SMS welcome message to ${phone}?`)) {
        window.open(smsUrl, '_self');
      }
    }, 500);

    Router.redirectByRole(result.user.role);
  };
};
