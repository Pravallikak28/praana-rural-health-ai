/**
 * asha-home.js — ASHA Worker Home Dashboard
 */
const AshaHomePage = () => {
    const user = Auth.getUser();
    const patients = DB.getPatients();
    const alerts = DB.getAlerts();

    const highRisk = patients.filter(p => p.riskLevel === 'high').length;
    const medRisk = patients.filter(p => p.riskLevel === 'medium').length;

    renderLayout('asha', 'home', `
    <div class="page-header">
      <div class="page-title">🩺 ASHA Worker Dashboard</div>
      <div class="page-subtitle">Welcome, ${user.name} · ${user.village}</div>
    </div>

    <div class="grid-4" style="margin-bottom:var(--sp-xl);">
      <div class="stat-card" style="border-top:3px solid var(--primary);">
        <span class="stat-icon">👥</span>
        <span class="stat-value">${patients.length}</span>
        <span class="stat-label">Total Patients</span>
      </div>
      <div class="stat-card" style="border-top:3px solid var(--danger);">
        <span class="stat-icon">🚨</span>
        <span class="stat-value">${highRisk}</span>
        <span class="stat-label">High Risk</span>
      </div>
      <div class="stat-card" style="border-top:3px solid var(--warning);">
        <span class="stat-icon">⚠️</span>
        <span class="stat-value">${medRisk}</span>
        <span class="stat-label">Moderate Risk</span>
      </div>
      <div class="stat-card" style="border-top:3px solid var(--danger);">
        <span class="stat-icon">🆘</span>
        <span class="stat-value">${alerts.length}</span>
        <span class="stat-label">Active Alerts</span>
      </div>
    </div>

    <div class="grid-2" style="gap:var(--sp-lg);">
      <div>
        <div class="card" style="margin-bottom:var(--sp-md);">
          <div class="card-header">
            <div class="card-title">⚡ Quick Actions</div>
          </div>
          <div class="card-body" style="display:flex;flex-direction:column;gap:var(--sp-sm);">
            <button class="btn btn-primary btn-block" onclick="Router.navigate('asha/form')">➕ Register New Patient</button>
            <button class="btn btn-secondary btn-block" onclick="Router.navigate('asha/patients')">📋 View All Patients</button>
          </div>
        </div>

        ${alerts.length > 0 ? `
        <div class="card">
          <div class="card-header">
            <div class="card-title">🚨 Emergency Alerts</div>
            <span class="badge badge-critical">${alerts.length} new</span>
          </div>
          <div class="card-body">
            ${alerts.slice(0, 3).map(a => `
              <div style="padding:12px;background:var(--danger-bg);border-radius:var(--r-md);border:1px solid var(--danger);margin-bottom:8px;">
                <div style="font-weight:700;color:var(--danger);">${a.userName}</div>
                <div style="font-size:0.82rem;color:var(--text-secondary);">${a.village} · ${a.timestamp}</div>
                <div style="font-size:0.85rem;margin-top:4px;">${a.message}</div>
              </div>
            `).join('')}
          </div>
        </div>
        ` : ''}
      </div>

      <div>
        <div class="card">
          <div class="card-header"><div class="card-title">🔴 High Risk Patients</div></div>
          <div class="card-body" style="${highRisk === 0 ? '' : 'padding:0;'}">
            ${highRisk === 0 ? `<div style="text-align:center;color:var(--text-muted);padding:var(--sp-lg);">No high risk patients — great work! ✅</div>` :
            `<div class="table-wrap"><table>
                <thead><tr><th>Name</th><th>Village</th><th>Conditions</th><th>Action</th></tr></thead>
                <tbody>
                  ${patients.filter(p => p.riskLevel === 'high').map(p => `
                    <tr>
                      <td style="font-weight:600;">${p.name}</td>
                      <td>${p.village}</td>
                      <td>${p.conditions.join(', ')}</td>
                      <td><span class="badge badge-critical">Visit Required</span></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table></div>`
        }
          </div>
        </div>
      </div>
    </div>
  `);
};
