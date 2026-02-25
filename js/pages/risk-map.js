/**
 * risk-map.js — Live Health Risk Map (Leaflet)
 */
const RiskMapPage = () => {
    renderLayout('admin', 'map', `
    <div class="page-header">
      <div class="page-header-row">
        <div>
          <div class="page-title">🗺️ Live Health Risk Map</div>
          <div class="page-subtitle">Krishna District disease hotspots — real-time risk visualization</div>
        </div>
        <div style="display:flex;gap:var(--sp-sm);align-items:center;">
          <span class="badge badge-low">🟢 Low</span>
          <span class="badge badge-medium">🟡 Medium</span>
          <span class="badge badge-critical">🔴 High</span>
        </div>
      </div>
    </div>

    <div id="map" style="margin-bottom:var(--sp-lg);"></div>

    <div class="grid-3" style="gap:var(--sp-md);">
      ${DB.villages.filter(v => v.risk === 'high').map(v => `
        <div class="risk-card high">
          <div class="risk-icon">🔴</div>
          <div class="risk-body">
            <h4>${v.name}</h4>
            <p>${v.diseases.join(', ')} · ${v.cases} cases</p>
          </div>
        </div>
      `).join('')}
    </div>
  `);

    // Initialize Leaflet map
    setTimeout(() => {
        if (typeof L === 'undefined') {
            $('#map').innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;background:var(--surface-2);color:var(--text-muted);font-size:1rem;">
        🗺️ Map loading... (requires internet connection for Leaflet tiles)
      </div>`;
            return;
        }

        const map = L.map('map').setView([16.25, 81.0], 9);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 16,
        }).addTo(map);

        const riskColors = { low: '#2ecc71', medium: '#f39c12', high: '#e74c3c' };

        DB.villages.forEach(v => {
            const color = riskColors[v.risk];
            const circle = L.circleMarker([v.lat, v.lng], {
                radius: Math.min(10 + v.cases / 5, 30),
                fillColor: color,
                color: color,
                weight: 2,
                opacity: 0.9,
                fillOpacity: 0.65,
            }).addTo(map);

            circle.bindPopup(`
        <div style="min-width:200px;font-family:Inter,sans-serif;">
          <div style="font-weight:700;font-size:1rem;margin-bottom:6px;">${v.name}</div>
          <div style="margin-bottom:4px;"><span style="color:${color};font-weight:700;">● ${v.risk.toUpperCase()} RISK</span></div>
          <div style="font-size:0.85rem;color:#555;">
            🏘️ Population: ${v.population.toLocaleString()}<br>
            🦠 Active Cases: <strong>${v.cases}</strong><br>
            💊 Diseases: ${v.diseases.join(', ')}
          </div>
          <div style="margin-top:8px;">
            <button onclick="speak('${v.name}. ${v.risk} risk. ${v.cases} cases. ${v.diseases.join(', ')}')" style="padding:4px 10px;border-radius:4px;border:1px solid #ccc;cursor:pointer;background:white;font-size:0.8rem;">🔊 Read</button>
          </div>
        </div>
      `);
        });
    }, 200);
};
