/**
 * health-card.js — Digital Health Card with QR Code
 */
const HealthCardPage = () => {
    const user = Auth.getUser();
    const records = DB.getRecords(user.id);
    const prescriptions = DB.getPrescriptions(user.id);

    renderLayout('patient', 'card', `
    <div class="page-header">
      <div class="page-title">🪪 Digital Health Card</div>
      <div class="page-subtitle">Your personal health identity card with QR code</div>
    </div>

    <div class="grid-2" style="align-items:start;gap:var(--sp-lg);">
      <div>
        <div class="qr-card" style="margin-bottom:var(--sp-lg);">
          <h2>🏥 ${user.name}</h2>
          <p>Rural AI Healthcare — Digital Health ID</p>
          <div id="qrcode"></div>
          <div class="qr-info">
            Scan to view full health record<br>
            ID: ${user.id} · ${user.village}
          </div>
        </div>
        <div class="card">
          <div class="card-body" style="display:flex;gap:var(--sp-sm);flex-wrap:wrap;justify-content:center;">
            <button class="btn btn-primary btn-sm" onclick="window.print()">🖨️ Print Card</button>
            <button class="btn btn-ghost btn-sm" onclick="speak('Health card for ${user.name.replace(/'/g, '')}. Blood group ${user.bloodGroup}. Village ${user.village}.')">🔊 Read Card</button>
          </div>
        </div>
      </div>

      <div>
        <div class="card" style="margin-bottom:var(--sp-md);">
          <div class="card-header"><div class="card-title">👤 Personal Details</div></div>
          <div class="card-body">
            <div class="summary-grid">
              <div class="summary-item">
                <div class="summary-item-label">Full Name</div>
                <div class="summary-item-value">${user.name}</div>
              </div>
              <div class="summary-item">
                <div class="summary-item-label">Age</div>
                <div class="summary-item-value">${user.age} years</div>
              </div>
              <div class="summary-item">
                <div class="summary-item-label">Blood Group</div>
                <div class="summary-item-value" style="color:var(--danger);">🩸 ${user.bloodGroup || 'Unknown'}</div>
              </div>
              <div class="summary-item">
                <div class="summary-item-label">Village</div>
                <div class="summary-item-value">📍 ${user.village}</div>
              </div>
              <div class="summary-item">
                <div class="summary-item-label">Phone</div>
                <div class="summary-item-value">📱 ${user.phone || 'Not set'}</div>
              </div>
              <div class="summary-item">
                <div class="summary-item-label">Patient ID</div>
                <div class="summary-item-value" style="font-size:0.8rem;color:var(--text-muted);">${user.id}</div>
              </div>
            </div>
          </div>
        </div>

        ${(user.history || []).length > 0 ? `
        <div class="card" style="margin-bottom:var(--sp-md);">
          <div class="card-header"><div class="card-title">🏥 Medical History</div></div>
          <div class="card-body">
            <div class="chip-group">
              ${(user.history || []).map(h => `<span class="chip selected" style="pointer-events:none;">${h}</span>`).join('')}
            </div>
          </div>
        </div>
        ` : ''}

        <div class="card">
          <div class="card-header">
            <div class="card-title">📋 Records Summary</div>
          </div>
          <div class="card-body">
            <div class="summary-grid">
              <div class="summary-item">
                <div class="summary-item-label">Total Visits</div>
                <div class="summary-item-value">${records.length}</div>
              </div>
              <div class="summary-item">
                <div class="summary-item-label">Prescriptions</div>
                <div class="summary-item-value">${prescriptions.length}</div>
              </div>
              <div class="summary-item">
                <div class="summary-item-label">Last Visit</div>
                <div class="summary-item-value" style="font-size:0.85rem;">${records.length ? records[records.length - 1].date : 'None'}</div>
              </div>
              <div class="summary-item">
                <div class="summary-item-label">Status</div>
                <div class="summary-item-value"><span class="badge badge-low">Active</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `);

    // Generate QR code
    setTimeout(() => {
        const qrEl = document.getElementById('qrcode');
        if (qrEl && typeof QRCode !== 'undefined') {
            const payload = JSON.stringify({
                id: user.id, name: user.name, age: user.age,
                blood: user.bloodGroup, village: user.village,
                records: records.length, prescriptions: prescriptions.length,
            });
            new QRCode(qrEl, { text: payload, width: 160, height: 160, colorDark: '#0d7c66', colorLight: '#ffffff' });
        } else if (qrEl) {
            qrEl.innerHTML = `<div style="width:160px;height:160px;background:white;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-direction:column;color:#0d7c66;font-size:0.75rem;text-align:center;padding:16px;">
        <div style="font-size:2rem;margin-bottom:8px;">📱</div>
        <div>QR Code<br>${user.id}</div>
      </div>`;
        }
    }, 200);
};
