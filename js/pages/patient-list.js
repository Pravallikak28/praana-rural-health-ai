/**
 * patient-list.js — ASHA Patient List View
 */
const PatientListPage = () => {
    const patients = DB.getPatients();

    renderLayout('asha', 'patients', `
    <div class="page-header">
      <div class="page-header-row">
        <div>
          <div class="page-title">📋 All Patients</div>
          <div class="page-subtitle">${patients.length} registered patients</div>
        </div>
        <div style="display:flex;gap:var(--sp-sm);">
          <select class="form-control" id="risk-filter-list" style="min-height:44px;width:160px;">
            <option value="all">All Risk Levels</option>
            <option value="high">High Risk</option>
            <option value="medium">Moderate</option>
            <option value="low">Low Risk</option>
          </select>
          <button class="btn btn-primary btn-sm" onclick="Router.navigate('asha/form')">➕ Add Patient</button>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-body" style="padding:0;">
        <div class="table-wrap">
          <table id="patient-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Age</th>
                <th>Village</th>
                <th>Conditions</th>
                <th>Risk Level</th>
                <th>Last Visit</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="patient-tbody"></tbody>
          </table>
        </div>
      </div>
    </div>
  `);

    const renderRows = (filter = 'all') => {
        const filtered = filter === 'all' ? patients : patients.filter(p => p.riskLevel === filter);
        const badgeClass = { high: 'badge-critical', medium: 'badge-medium', low: 'badge-low' };
        const badgeLabel = { high: '🔴 High', medium: '🟡 Moderate', low: '🟢 Low' };

        $('#patient-tbody').innerHTML = filtered.map((p, i) => `
      <tr>
        <td style="color:var(--text-muted);">${i + 1}</td>
        <td style="font-weight:600;">${p.name}</td>
        <td>${p.age}</td>
        <td>📍 ${p.village}</td>
        <td style="max-width:180px;"><div style="display:flex;gap:4px;flex-wrap:wrap;">${(p.conditions || []).map(c => `<span class="badge badge-info" style="font-size:0.7rem;">${c}</span>`).join('')}</div></td>
        <td><span class="badge ${badgeClass[p.riskLevel]}">${badgeLabel[p.riskLevel]}</span></td>
        <td>${p.lastVisit || 'N/A'}</td>
        <td>
          <button class="btn btn-ghost btn-sm" onclick="speak('Patient ${p.name.replace(/'/g, '')}. Age ${p.age}. ${p.village}. Risk: ${p.riskLevel}.')">🔊</button>
        </td>
      </tr>
    `).join('');
    };

    renderRows();
    $('#risk-filter-list').onchange = (e) => renderRows(e.target.value);
};
