/**
 * analytics.js — Admin Village Analytics & Charts (Chart.js)
 */
const AnalyticsPage = () => {
  renderLayout('admin', 'analytics', `
    <div class="page-header">
      <div class="page-title">📊 Village Analytics & Reports</div>
      <div class="page-subtitle">Disease trends, case distribution, and health worker performance</div>
    </div>

    <div class="grid-2" style="gap:var(--sp-lg);margin-bottom:var(--sp-lg);">
      <div class="card">
        <div class="card-header"><div class="card-title">🦠 Cases by Village</div></div>
        <div class="card-body">
          <div class="chart-wrap"><canvas id="chart-village"></canvas></div>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title">📈 Monthly Disease Trend</div></div>
        <div class="card-body">
          <div class="chart-wrap"><canvas id="chart-trend"></canvas></div>
        </div>
      </div>
    </div>

    <div class="grid-2" style="gap:var(--sp-lg);margin-bottom:var(--sp-lg);">
      <div class="card">
        <div class="card-header"><div class="card-title">🏥 Disease Distribution</div></div>
        <div class="card-body" style="display:flex;justify-content:center;">
          <div style="width:260px;height:260px;"><canvas id="chart-diseases"></canvas></div>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title">👥 Risk Level Distribution</div></div>
        <div class="card-body" style="display:flex;justify-content:center;">
          <div style="width:260px;height:260px;"><canvas id="chart-risk"></canvas></div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div class="card-title">📋 Detailed Village Report</div>
        <button class="btn btn-ghost btn-sm" id="export-btn">⬇️ Export CSV</button>
      </div>
      <div class="card-body" style="padding:0;">
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Village</th><th>Population</th><th>Cases</th><th>Case Rate</th><th>Diseases</th><th>Risk</th><th>Status</th></tr>
            </thead>
            <tbody>
              ${DB.villages.map(v => {
    const rate = ((v.cases / v.population) * 1000).toFixed(1);
    return `<tr>
                  <td style="font-weight:600;">${v.name}</td>
                  <td>${v.population.toLocaleString()}</td>
                  <td style="font-weight:700;color:${v.risk === 'high' ? 'var(--danger)' : v.risk === 'medium' ? 'var(--warning)' : 'var(--success)'};">${v.cases}</td>
                  <td>${rate}/1000</td>
                  <td style="font-size:0.82rem;">${v.diseases.join(', ')}</td>
                  <td><span class="badge badge-${v.risk === 'high' ? 'critical' : v.risk === 'medium' ? 'medium' : 'low'}">${v.risk}</span></td>
                  <td>${v.risk === 'high' ? '⚠️ Attention Required' : v.risk === 'medium' ? '👁️ Monitor' : '✅ Stable'}</td>
                </tr>`;
  }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `);

  // Render charts after DOM is ready
  setTimeout(() => {
    if (typeof Chart === 'undefined') return;

    const villages = DB.villages;
    const chartDefaults = {
      font: { family: 'Inter, sans-serif' },
    };

    // Village Cases Bar Chart
    new Chart($('#chart-village'), {
      type: 'bar',
      data: {
        labels: villages.map(v => v.name),
        datasets: [{
          label: 'Active Cases',
          data: villages.map(v => v.cases),
          backgroundColor: villages.map(v => v.risk === 'high' ? '#e74c3c' : v.risk === 'medium' ? '#f39c12' : '#2ecc71'),
          borderRadius: 6,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, ...chartDefaults },
        scales: {
          y: { beginAtZero: true, grid: { color: '#e0e9e7' } },
          x: { ticks: { maxRotation: 30 } },
        }
      }
    });

    // Monthly trend line
    new Chart($('#chart-trend'), {
      type: 'line',
      data: {
        labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
        datasets: [
          { label: 'Dengue', data: [12, 18, 25, 35, 55, 78], borderColor: '#e74c3c', backgroundColor: 'rgba(231,76,60,0.1)', fill: true, tension: 0.4 },
          { label: 'Malaria', data: [25, 30, 22, 18, 15, 20], borderColor: '#f39c12', backgroundColor: 'rgba(243,156,18,0.1)', fill: true, tension: 0.4 },
          { label: 'Anemia', data: [40, 42, 45, 48, 50, 55], borderColor: '#9b59b6', backgroundColor: 'rgba(155,89,182,0.1)', fill: true, tension: 0.4 },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' }, ...chartDefaults },
        scales: { y: { beginAtZero: true } }
      }
    });

    // Disease Distribution Pie
    new Chart($('#chart-diseases'), {
      type: 'doughnut',
      data: {
        labels: ['Dengue', 'Malaria', 'Anemia', 'Typhoid', 'Cholera', 'Other'],
        datasets: [{
          data: [35, 25, 20, 10, 5, 5],
          backgroundColor: ['#e74c3c', '#f39c12', '#9b59b6', '#3498db', '#1abc9c', '#95a5a6'],
          borderWidth: 2, borderColor: '#fff',
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } }
      }
    });

    // Risk Distribution Pie
    const patients = DB.getPatients();
    new Chart($('#chart-risk'), {
      type: 'doughnut',
      data: {
        labels: ['High Risk', 'Moderate Risk', 'Low Risk'],
        datasets: [{
          data: [
            patients.filter(p => p.riskLevel === 'high').length,
            patients.filter(p => p.riskLevel === 'medium').length,
            patients.filter(p => p.riskLevel === 'low').length,
          ],
          backgroundColor: ['#e74c3c', '#f39c12', '#2ecc71'],
          borderWidth: 2, borderColor: '#fff',
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } }
      }
    });
  }, 200);
  // Export CSV — attached after renderLayout so the element exists in DOM
  const exportBtn = document.getElementById('export-btn');
  if (exportBtn) {
    exportBtn.onclick = () => {
      const rows = [['Village', 'Population', 'Cases', 'Diseases', 'Risk']];
      DB.villages.forEach(v => rows.push([v.name, v.population, v.cases, v.diseases.join('; '), v.risk]));
      const csv = rows.map(r => r.join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'village-health-report.csv';
      a.click();
      showToast('Report downloaded as CSV ✅', 'success');
    };
  }
};
