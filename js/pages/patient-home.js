/**
 * patient-home.js — Patient Dashboard / Home
 */
const PatientHomePage = () => {
    const user = Auth.getUser();
    const records = DB.getRecords(user.id);
    const prescriptions = DB.getPrescriptions(user.id);
    const lastVisit = records.length ? records[records.length - 1].date : 'No visit yet';

    renderLayout('patient', 'home', `
    <div class="page-header">
      <div class="page-header-row">
        <div>
          <div class="page-title">Welcome, ${user.name.split(' ')[0]}! 🙏</div>
          <div class="page-subtitle">${user.village} · ${user.role === 'patient' ? 'Patient' : 'User'}</div>
        </div>
        <div class="badge badge-primary" style="font-size:0.9rem;padding:8px 16px;">🩺 Blood: ${user.bloodGroup || 'Unknown'}</div>
      </div>
    </div>

    <!-- Stats Row -->
    <div class="grid-4" style="margin-bottom:var(--sp-xl);">
      <div class="stat-card">
        <span class="stat-icon">📋</span>
        <span class="stat-value">${records.length}</span>
        <span class="stat-label">Health Records</span>
      </div>
      <div class="stat-card">
        <span class="stat-icon">💊</span>
        <span class="stat-value">${prescriptions.reduce((s, p) => s + p.medicines.length, 0)}</span>
        <span class="stat-label">Active Medicines</span>
      </div>
      <div class="stat-card">
        <span class="stat-icon">📅</span>
        <span class="stat-value" style="font-size:1rem;">${lastVisit}</span>
        <span class="stat-label">Last Visit</span>
      </div>
      <div class="stat-card">
        <span class="stat-icon">📍</span>
        <span class="stat-value" style="font-size:1rem;">${user.village}</span>
        <span class="stat-label">Location</span>
      </div>
    </div>

    <!-- Feature Grid -->
    <div class="card" style="margin-bottom:var(--sp-lg);">
      <div class="card-header"><div class="card-title">🌟 Health Services</div></div>
      <div class="card-body">
        <div class="feature-grid">
          <div class="feature-card" onclick="Router.navigate('patient/voice')">
            <span class="feat-icon">🎤</span>
            <span class="feat-label">Voice Assistant</span>
            <span class="feat-desc">AI symptom check</span>
          </div>
          <div class="feature-card" onclick="Router.navigate('patient/prescription')">
            <span class="feat-icon">💊</span>
            <span class="feat-label">Prescription</span>
            <span class="feat-desc">Upload & reminders</span>
          </div>
          <div class="feature-card" onclick="Router.navigate('patient/risk')">
            <span class="feat-icon">🔬</span>
            <span class="feat-label">Risk Prediction</span>
            <span class="feat-desc">AI disease risk</span>
          </div>
          <div class="feature-card" onclick="Router.navigate('patient/card')">
            <span class="feat-icon">🪪</span>
            <span class="feat-label">Health Card</span>
            <span class="feat-desc">QR digital card</span>
          </div>
          <div class="feature-card" onclick="Router.navigate('patient/doctors')">
            <span class="feat-icon">👩‍⚕️</span>
            <span class="feat-label">Find Doctor</span>
            <span class="feat-desc">Nearest PHC</span>
          </div>
          <div class="feature-card" onclick="Router.navigate('patient/education')">
            <span class="feat-icon">📚</span>
            <span class="feat-label">Health Tips</span>
            <span class="feat-desc">Chat & learn</span>
          </div>
          <div class="feature-card emergency-feat" onclick="Router.navigate('patient/emergency')">
            <span class="feat-icon">🚨</span>
            <span class="feat-label">Emergency</span>
            <span class="feat-desc">Alert family & ASHA</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Records -->
    ${records.length > 0 ? `
    <div class="card">
      <div class="card-header"><div class="card-title">📋 Recent Health Records</div></div>
      <div class="card-body" style="padding:0;">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Date</th><th>Type</th><th>Doctor</th><th>Notes</th></tr></thead>
            <tbody>
              ${records.slice(-3).reverse().map(r => `
                <tr>
                  <td>${r.date}</td>
                  <td><span class="badge badge-info">${r.type}</span></td>
                  <td>${r.doctor}</td>
                  <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${r.notes}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    ` : ''}
  `);
};
