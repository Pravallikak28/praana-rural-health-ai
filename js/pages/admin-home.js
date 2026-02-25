/**
 * admin-home.js — Admin Dashboard Overview
 */
const AdminHomePage = () => {
    const patients = DB.getPatients();
    const alerts = DB.getAlerts();
    const villages = DB.villages;
    const highRisk = villages.filter(v => v.risk === 'high').length;
    const totalCases = villages.reduce((s, v) => s + v.cases, 0);

    renderLayout('admin', 'home', `
    <div class="page-header">
      <div class="page-title">📊 Admin Dashboard</div>
      <div class="page-subtitle">Government & District Health Analytics — Krishna District, Andhra Pradesh</div>
    </div>

    <div class="grid-4" style="margin-bottom:var(--sp-xl);">
      <div class="stat-card" style="border-top:3px solid var(--primary);">
        <span class="stat-icon">👥</span>
        <span class="stat-value">${patients.length}</span>
        <span class="stat-label">Registered Patients</span>
      </div>
      <div class="stat-card" style="border-top:3px solid var(--danger);">
        <span class="stat-icon">🔴</span>
        <span class="stat-value">${highRisk}</span>
        <span class="stat-label">High Risk Villages</span>
      </div>
      <div class="stat-card" style="border-top:3px solid var(--warning);">
        <span class="stat-icon">📈</span>
        <span class="stat-value">${totalCases}</span>
        <span class="stat-label">Total Active Cases</span>
      </div>
      <div class="stat-card" style="border-top:3px solid var(--danger);">
        <span class="stat-icon">🚨</span>
        <span class="stat-value">${alerts.length}</span>
        <span class="stat-label">Emergency Alerts</span>
      </div>
    </div>

    <div class="grid-2" style="gap:var(--sp-lg);margin-bottom:var(--sp-lg);">
      <div class="card">
        <div class="card-header"><div class="card-title">📊 Village Risk Summary</div></div>
        <div class="card-body" style="padding:0;">
          <div class="table-wrap">
            <table>
              <thead><tr><th>Village</th><th>Population</th><th>Cases</th><th>Risk Level</th></tr></thead>
              <tbody>
                ${villages.map(v => `
                  <tr>
                    <td style="font-weight:600;">${v.name}</td>
                    <td>${v.population.toLocaleString()}</td>
                    <td style="font-weight:600;color:${v.risk === 'high' ? 'var(--danger)' : v.risk === 'medium' ? 'var(--warning)' : 'var(--success)'};">${v.cases}</td>
                    <td><span class="badge badge-${v.risk === 'high' ? 'critical' : v.risk === 'medium' ? 'medium' : 'low'}">${v.risk === 'high' ? '🔴 High' : v.risk === 'medium' ? '🟡 Medium' : '🟢 Low'}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><div class="card-title">🦠 Top Disease Clusters</div></div>
        <div class="card-body">
          <div style="display:flex;flex-direction:column;gap:var(--sp-md);">
            ${[['Dengue', 4, 'high'], ['Malaria', 3, 'medium'], ['Anemia', 5, 'medium'], ['Typhoid', 2, 'medium'], ['Cholera Risk', 2, 'high']].map(([d, c, level]) => `
              <div style="display:flex;align-items:center;gap:var(--sp-md);">
                <span class="badge badge-${level === 'high' ? 'critical' : 'medium'}" style="min-width:70px;justify-content:center;">${d}</span>
                <div style="flex:1;background:var(--border);border-radius:var(--r-full);height:10px;overflow:hidden;">
                  <div style="height:100%;width:${c * 20}%;background:${level === 'high' ? 'var(--danger)' : 'var(--warning)'};border-radius:var(--r-full);transition:width 0.8s ease;"></div>
                </div>
                <span style="font-size:0.85rem;font-weight:600;color:var(--text-secondary);">${c} Villages</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>

    <div class="grid-2" style="gap:var(--sp-lg);">
      <div class="card">
        <div class="card-header">
          <div class="card-title">📈 Quick Actions</div>
        </div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:var(--sp-sm);">
          <button class="btn btn-primary btn-block" onclick="Router.navigate('admin/map')">🗺️ View Live Risk Map</button>
          <button class="btn btn-secondary btn-block" onclick="Router.navigate('admin/analytics')">📊 Village Analytics & Charts</button>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title">📋 Recent Emergency Alerts</div></div>
        <div class="card-body" style="${alerts.length ? 'padding:0;' : ''}">
          ${alerts.length === 0 ? `<div style="text-align:center;padding:var(--sp-lg);color:var(--text-muted);">No alerts</div>` :
            `<div class="table-wrap"><table><thead><tr><th>Patient</th><th>Village</th><th>Time</th></tr></thead><tbody>
            ${alerts.slice(0, 4).map(a => `<tr><td style="font-weight:600;">${a.userName}</td><td>${a.village}</td><td style="font-size:0.8rem;color:var(--text-muted);">${a.timestamp}</td></tr>`).join('')}
            </tbody></table></div>`
        }
        </div>
      </div>
    </div>
  `);
};
