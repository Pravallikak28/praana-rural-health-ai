/**
 * patient-form.js — ASHA Patient Registration Form
 */
const PatientFormPage = () => {
    renderLayout('asha', 'form', `
    <div class="page-header">
      <div class="page-header-row">
        <div>
          <div class="page-title">➕ Register Patient</div>
          <div class="page-subtitle">Enter patient data to get AI health summary</div>
        </div>
        <button class="btn btn-ghost btn-sm" onclick="Router.navigate('asha/home')">← Back</button>
      </div>
    </div>

    <div class="grid-2" style="align-items:start;gap:var(--sp-lg);">
      <div class="card big-form">
        <div class="card-header"><div class="card-title">📝 Patient Details</div></div>
        <div class="card-body">
          <form id="patient-form">
            <div class="form-group">
              <label class="form-label">Full Name *</label>
              <input class="form-control" type="text" id="pf-name" placeholder="Patient full name" required />
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Age *</label>
                <input class="form-control" type="number" id="pf-age" placeholder="Age" required min="0" max="120" />
              </div>
              <div class="form-group">
                <label class="form-label">Gender</label>
                <select class="form-control" id="pf-gender">
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Village *</label>
              <select class="form-control" id="pf-village">
                ${['Nandivada', 'Gudivada', 'Pedana', 'Machilipatnam', 'Avanigadda', 'Gannavaram', 'Pedaganjam', 'Bantumilli'].map(v => `<option>${v}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Chief Complaint / Symptoms</label>
              <textarea class="form-control" id="pf-symptoms" placeholder="Describe main symptoms e.g. fever for 3 days, headache, fatigue"></textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Medical History (select all)</label>
              <div class="checkbox-grid">
                ${[['anemia', '🩸 Anemia'], ['malaria', '🦟 Malaria'], ['diabetes', '💉 Diabetes'], ['hypertension', '❤️ High BP'], ['tb', '🫁 TB'], ['pregnancy', '🤰 Pregnant']].map(([val, lbl]) => `
                  <div class="checkbox-item">
                    <input type="checkbox" id="ph-${val}" value="${val}" />
                    <label for="ph-${val}">${lbl}</label>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Phone Number</label>
              <input class="form-control" type="tel" id="pf-phone" placeholder="10-digit number" />
            </div>
            <button class="btn btn-primary btn-block" type="submit">🤖 Save & Generate AI Summary</button>
          </form>
        </div>
      </div>

      <div id="patient-summary-wrap">
        <div class="card">
          <div class="card-body" style="text-align:center;padding:var(--sp-2xl);color:var(--text-muted);">
            <div style="font-size:3rem;margin-bottom:var(--sp-md);">🤖</div>
            <div>Fill in patient data and click Save to generate an AI health summary with risk assessment.</div>
          </div>
        </div>
      </div>
    </div>
  `);

    $('#patient-form').onsubmit = (e) => {
        e.preventDefault();
        const name = $('#pf-name').value.trim();
        const age = parseInt($('#pf-age').value);
        const gender = $('#pf-gender').value;
        const village = $('#pf-village').value;
        const symptoms = $('#pf-symptoms').value.trim();
        const history = $$('#patient-form input[type=checkbox]:checked').map(c => c.value);
        const phone = $('#pf-phone').value.trim();

        // AI Analysis
        const triage = symptoms ? Triage.analyze(symptoms) : null;
        const risks = Prediction.predict({ age, history, village });
        const riskLevel = triage ? triage.severity : (risks[0].level === 'high' ? 'critical' : risks[0].level === 'medium' ? 'medium' : 'low');

        // Save patient
        const patient = { id: uid(), name, age, gender, village, phone, conditions: history.concat(triage ? triage.diseases : []), riskLevel: risks[0].level, lastVisit: new Date().toISOString().split('T')[0] };
        DB.addPatient(patient);

        const icons = { critical: '🚨', medium: '⚠️', low: '✅' };
        const labels = { critical: 'CRITICAL', medium: 'MODERATE', low: 'LOW RISK' };
        const colors = { critical: 'var(--danger)', medium: '#c47a05', low: 'var(--success)' };

        $('#patient-summary-wrap').innerHTML = `
      <div class="summary-card" style="margin-bottom:var(--sp-md);">
        <div class="summary-header">
          <div class="summary-avatar">👤</div>
          <div>
            <div class="summary-name">${name}</div>
            <div class="summary-meta">${age} years · ${gender} · ${village}</div>
          </div>
          <span class="badge badge-${riskLevel}" style="margin-left:auto;">${icons[riskLevel]} ${labels[riskLevel]}</span>
        </div>
        ${triage ? `
        <div style="background:white;border-radius:var(--r-md);padding:12px;margin-top:var(--sp-md);">
          <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;margin-bottom:4px;">Symptom Triage</div>
          <div style="font-weight:600;color:${colors[triage.severity]};">${icons[triage.severity]} ${triage.diseases.join(', ')}</div>
          <div style="font-size:0.85rem;margin-top:4px;color:var(--text-secondary);">${triage.action}</div>
        </div>` : ''}
        <div style="margin-top:var(--sp-md);">
          <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;margin-bottom:8px;">Risk Factors</div>
          ${risks.slice(0, 3).map(r => `
            <div style="display:flex;align-items:start;gap:8px;margin-bottom:8px;font-size:0.85rem;">
              <span>${r.icon}</span>
              <div><strong>${r.disease}</strong><br><span style="color:var(--text-muted);">${r.action}</span></div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="card">
        <div class="card-body" style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" onclick="Router.navigate('asha/patients')">📋 View All Patients</button>
          <button class="btn btn-ghost btn-sm" onclick="PatientFormPage()">➕ Add Another</button>
        </div>
      </div>
    `;

        showToast(`Patient ${name} registered! AI summary generated. ✅`, 'success');
        speak(`Patient ${name} registered. Risk level: ${labels[riskLevel]}.`);
    };
};
