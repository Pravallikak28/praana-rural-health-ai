/**
 * risk-prediction.js — Disease Risk Prediction
 */
const RiskPredictionPage = () => {
    renderLayout('patient', 'risk', `
    <div class="page-header">
      <div class="page-title">🔬 Disease Risk Prediction</div>
      <div class="page-subtitle">AI-powered risk analysis based on your profile and location</div>
    </div>

    <div class="grid-2" style="align-items:start;gap:var(--sp-lg);">
      <div class="card">
        <div class="card-header"><div class="card-title">📝 Your Health Profile</div></div>
        <div class="card-body">
          <form id="risk-form">
            <div class="form-group">
              <label class="form-label">Age</label>
              <input class="form-control" type="number" id="risk-age" placeholder="Your age" value="${Auth.getUser().age || ''}" min="1" max="120" required />
            </div>
            <div class="form-group">
              <label class="form-label">Village / Location</label>
              <select class="form-control" id="risk-village">
                ${['Nandivada', 'Gudivada', 'Pedana', 'Machilipatnam', 'Avanigadda', 'Gannavaram', 'Pedaganjam', 'Bantumilli'].map(v =>
        `<option value="${v}" ${Auth.getUser().village === v ? 'selected' : ''}>${v}</option>`
    ).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Medical History (select all that apply)</label>
              <div class="checkbox-grid">
                ${[['anemia', '🩸 Anemia'], ['malaria', '🦟 Malaria'], ['diabetes', '💉 Diabetes'], ['hypertension', '❤️ High BP'], ['tb', '🫁 Tuberculosis'], ['obesity', '⚖️ Obesity'], ['cough', '😷 Persistent Cough'], ['fatigue', '😴 Chronic Fatigue']].map(([val, lbl]) => `
                  <div class="checkbox-item">
                    <input type="checkbox" id="h-${val}" value="${val}" ${(Auth.getUser().history || []).includes(val) ? 'checked' : ''} />
                    <label for="h-${val}">${lbl}</label>
                  </div>
                `).join('')}
              </div>
            </div>
            <button class="btn btn-primary btn-block" type="submit">🔍 Predict My Risks</button>
          </form>
        </div>
      </div>

      <div id="risk-results">
        <div class="card">
          <div class="card-header"><div class="card-title">📊 Risk Analysis</div></div>
          <div class="card-body" style="text-align:center;padding:var(--sp-2xl);color:var(--text-muted);">
            <div style="font-size:3rem;margin-bottom:var(--sp-md);">🔬</div>
            <div>Fill the form and click Predict to see your personalized disease risk analysis.</div>
          </div>
        </div>
      </div>
    </div>
  `);

    $('#risk-form').onsubmit = (e) => {
        e.preventDefault();
        const age = $('#risk-age').value;
        const village = $('#risk-village').value;
        const history = $$('#risk-form input[type=checkbox]:checked').map(c => c.value);

        const results = Prediction.predict({ age, history, village });

        const levelColor = { high: 'var(--danger)', medium: 'var(--warning)', low: 'var(--success)' };
        const levelLabel = { high: 'HIGH RISK', medium: 'MODERATE', low: 'LOW RISK' };

        $('#risk-results').innerHTML = `
      <div class="card">
        <div class="card-header">
          <div class="card-title">🧬 Your Risk Profile</div>
          <span class="badge badge-${results[0].level === 'high' ? 'critical' : results[0].level === 'medium' ? 'medium' : 'low'}">
            ${results.filter(r => r.level === 'high').length} high risk factors
          </span>
        </div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:var(--sp-md);">
          ${results.map(r => `
            <div class="risk-card ${r.level}">
              <div class="risk-icon">${r.icon}</div>
              <div class="risk-body">
                <h4 style="color:${levelColor[r.level]};">${r.disease}</h4>
                <span style="font-size:0.75rem;font-weight:700;color:${levelColor[r.level]};">● ${levelLabel[r.level]}</span>
                <p style="margin-top:4px;">${r.desc}</p>
                <div style="margin-top:8px;padding:8px 12px;background:rgba(255,255,255,0.6);border-radius:var(--r-sm);font-size:0.82rem;">
                  📋 <strong>Action:</strong> ${r.action}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="card" style="margin-top:var(--sp-md);">
        <div class="card-body" style="display:flex;gap:var(--sp-sm);flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="Router.navigate('patient/doctors')">👩‍⚕️ Find Nearest Doctor</button>
          <button class="btn btn-ghost" onclick="Router.navigate('patient/education')">📚 Learn Prevention Tips</button>
        </div>
      </div>
    `;

        const highRisks = results.filter(r => r.level === 'high').map(r => r.disease).join(', ');
        if (highRisks) speak('Warning. High risk detected for ' + highRisks + '. Please consult a doctor soon.');
        else speak('Risk analysis complete. Follow the recommended actions to stay healthy.');
    };
};
