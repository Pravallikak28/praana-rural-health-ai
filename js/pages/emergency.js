/**
 * emergency.js — Emergency Alert System
 */
const EmergencyPage = () => {
    const user = Auth.getUser();

    renderLayout('patient', 'emergency', `
    <div class="page-header">
      <div class="page-title">🚨 Emergency Alert</div>
      <div class="page-subtitle">Instantly notify family and health workers in a medical emergency</div>
    </div>

    <div class="emergency-banner" style="margin-bottom:var(--sp-xl);" id="emergency-banner">
      <span class="emergency-icon">🚨</span>
      <h2>MEDICAL EMERGENCY</h2>
      <p style="margin-bottom:var(--sp-lg);opacity:0.9;">Tap the button below to immediately alert your family and nearest ASHA worker</p>
      <button class="btn btn-lg" id="alert-btn" style="background:white;color:var(--danger);font-size:1.2rem;font-weight:900;" onclick="triggerAlert()">
        🆘 SEND EMERGENCY ALERT NOW
      </button>
    </div>

    <div class="grid-2" style="gap:var(--sp-lg);margin-bottom:var(--sp-lg);">
      <div class="card">
        <div class="card-header"><div class="card-title">📞 Emergency Contacts</div></div>
        <div class="card-body">
          <div style="display:flex;flex-direction:column;gap:var(--sp-md);">
            <div style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:var(--danger-bg);border-radius:var(--r-md);border:1px solid var(--danger);">
              <div>
                <div style="font-weight:700;">🚑 Ambulance</div>
                <div style="font-size:0.85rem;color:var(--text-muted);">Available 24/7</div>
              </div>
              <a href="tel:108" class="btn btn-danger btn-sm">📞 108</a>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:var(--primary-bg);border-radius:var(--r-md);border:1px solid var(--primary);">
              <div>
                <div style="font-weight:700;">🩺 ASHA Lakshmi</div>
                <div style="font-size:0.85rem;color:var(--text-muted);">${user.village} Health Worker</div>
              </div>
              <a href="tel:9876543212" class="btn btn-primary btn-sm">📞 Call</a>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:var(--surface-2);border-radius:var(--r-md);border:1px solid var(--border);">
              <div>
                <div style="font-weight:700;">👨‍👩‍👧 Family Contact</div>
                <div style="font-size:0.85rem;color:var(--text-muted);">Primary contact</div>
              </div>
              <a href="tel:${user.phone || '9999999999'}" class="btn btn-ghost btn-sm">📞 Call</a>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><div class="card-title">⚡ Quick Symptom Check</div></div>
        <div class="card-body">
          <div style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:var(--sp-md);">Select what is happening:</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${[['🫀 Chest Pain / Heart', 'critical'], ['😵 Unconscious / Fainting', 'critical'], ['🩸 Severe Bleeding', 'critical'],
        ['😤 Breathing Difficulty', 'critical'], ['🤰 Pregnancy Emergency', 'critical'], ['🤒 High Fever > 3 Days', 'medium'],
        ['💀 Seizures / Convulsions', 'critical'], ['🧠 Stroke Symptoms', 'critical']].map(([sym, level]) => `
              <label style="display:flex;align-items:center;gap:10px;padding:10px;border:1.5px solid var(--border);border-radius:var(--r-md);cursor:pointer;transition:all 0.2s;" onmouseover="this.style.borderColor='var(--danger)'" onmouseout="this.style.borderColor='var(--border)'">
                <input type="checkbox" style="accent-color:var(--danger);width:18px;height:18px;" />
                <span>${sym}</span>
                <span class="badge badge-${level}" style="margin-left:auto;">${level.toUpperCase()}</span>
              </label>
            `).join('')}
          </div>
        </div>
      </div>
    </div>

    <div class="card" id="alert-log">
      <div class="card-header"><div class="card-title">📋 Recent Alerts</div></div>
      <div class="card-body" id="alert-log-body"></div>
    </div>
  `);

    const loadAlerts = () => {
        const alerts = DB.getAlerts().filter(a => a.userId === user.id);
        const body = $('#alert-log-body');
        if (!alerts.length) {
            body.innerHTML = `<div style="text-align:center;padding:var(--sp-lg);color:var(--text-muted);">No alerts sent yet.</div>`;
            return;
        }
        body.innerHTML = alerts.slice(0, 5).map(a => `
      <div style="display:flex;align-items:center;gap:var(--sp-md);padding:12px 0;border-bottom:1px solid var(--border);">
        <span class="badge badge-critical">🚨 Alert</span>
        <div style="flex:1;">
          <div style="font-size:0.9rem;font-weight:600;">${a.message}</div>
          <div style="font-size:0.78rem;color:var(--text-muted);">${a.timestamp}</div>
        </div>
        <span class="badge badge-low">Sent</span>
      </div>
    `).join('');
    };

    loadAlerts();

    window.triggerAlert = () => {
        const btn = $('#alert-btn');
        btn.textContent = '📡 Sending Alert...';
        btn.disabled = true;

        setTimeout(() => {
            const alert = {
                id: uid(), userId: user.id, userName: user.name,
                village: user.village, message: `Emergency alert from ${user.name} in ${user.village}`,
                timestamp: new Date().toLocaleString('en-IN'),
                contacts: ['Family', 'ASHA Lakshmi', 'PHC Dr. Srinivas'],
            };
            DB.addAlert(alert);

            btn.textContent = '✅ ALERT SENT!';
            btn.style.background = '#2ecc71';
            btn.style.color = 'white';

            showToast('🚨 Emergency alert sent to family and ASHA worker!', 'danger');
            speak('Emergency alert sent. Help is on the way. Call 108 for ambulance if needed.');
            loadAlerts();

            setTimeout(() => {
                btn.textContent = '🆘 SEND EMERGENCY ALERT NOW';
                btn.style.background = 'white';
                btn.style.color = 'var(--danger)';
                btn.disabled = false;
            }, 5000);
        }, 1500);
    };
};
