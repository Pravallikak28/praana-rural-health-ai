/**
 * doctor-match.js — Smart Doctor Matching with Call & Message
 */
const DoctorMatchPage = () => {
  renderLayout('patient', 'doctors', `
    <div class="page-header">
      <div class="page-header-row">
        <div>
          <div class="page-title">👩‍⚕️ Find Nearest Doctor</div>
          <div class="page-subtitle">Nearest PHCs and doctors sorted by distance · Call or message directly</div>
        </div>
        <div>
          <select class="form-control" id="doctor-filter" style="min-height:44px;width:180px;">
            <option value="all">All Doctors</option>
            <option value="available">Available Now</option>
            <option value="urgent">For Critical/Urgent</option>
          </select>
        </div>
      </div>
    </div>

    <!-- How-to tip -->
    <div class="card" style="margin-bottom:var(--sp-md);background:var(--primary-bg);border:1.5px solid var(--primary);">
      <div class="card-body" style="display:flex;align-items:center;gap:var(--sp-md);">
        <span style="font-size:1.6rem;">💡</span>
        <div>
          <div style="font-weight:700;color:var(--primary);">How to contact a doctor</div>
          <div style="font-size:0.85rem;color:var(--text-secondary);">Click <strong>📞 Call</strong> to dial directly, or <strong>💬 Message</strong> to send a custom SMS explaining your symptoms. Tap <strong>🆘 SOS</strong> at the bottom-left for emergencies.</div>
        </div>
      </div>
    </div>

    <div id="doctor-list" style="display:flex;flex-direction:column;gap:var(--sp-md);"></div>

    <!-- Emergency Numbers -->
    <div class="card" style="margin-top:var(--sp-lg);">
      <div class="card-header"><div class="card-title">🆘 Emergency Numbers</div></div>
      <div class="card-body">
        <div class="grid-3" style="gap:var(--sp-md);">
          <a href="tel:108" class="doctor-emergency-tile" style="background:var(--danger-bg);border-color:var(--danger);">
            <div style="font-size:2rem;">🚑</div>
            <div style="font-weight:800;font-size:1.4rem;color:var(--danger);">108</div>
            <div style="font-size:0.82rem;color:var(--text-muted);">Ambulance (Free)</div>
          </a>
          <a href="tel:112" class="doctor-emergency-tile" style="background:var(--info-bg);border-color:var(--info);">
            <div style="font-size:2rem;">👮</div>
            <div style="font-weight:800;font-size:1.4rem;color:var(--info);">112</div>
            <div style="font-size:0.82rem;color:var(--text-muted);">Emergency Services</div>
          </a>
          <a href="tel:18001801104" class="doctor-emergency-tile" style="background:var(--primary-bg);border-color:var(--primary);">
            <div style="font-size:2rem;">👶</div>
            <div style="font-weight:800;font-size:1rem;color:var(--primary);">1800-180-1104</div>
            <div style="font-size:0.82rem;color:var(--text-muted);">Mother &amp; Child (Free)</div>
          </a>
        </div>
      </div>
    </div>
  `);

  const renderDoctors = (filter = 'all') => {
    let doctors = [...DB.doctors];
    if (filter === 'available') doctors = doctors.filter(d => d.available);
    if (filter === 'urgent') doctors = doctors.filter(d => d.available);
    doctors.sort((a, b) => a.distance - b.distance);

    $('#doctor-list').innerHTML = doctors.map(d => `
      <div class="doctor-card">
        <div class="doctor-avatar">${d.spec.includes('Gynaec') ? '👩‍⚕️' : d.spec.includes('Paed') ? '👶' : d.spec.includes('Surgeon') ? '🔬' : '🩺'}</div>
        <div class="doctor-info">
          <div class="doctor-name">${d.name}</div>
          <div class="doctor-spec">${d.spec} · ${d.phc}</div>
          <div class="doctor-meta">
            <span class="doctor-dist">📍 ${d.distance} km away</span>
            <span class="badge ${d.available ? 'badge-low' : 'badge-medium'}">${d.available ? '✅ Available' : '⏱️ Busy'}</span>
          </div>
        </div>
        <div class="doctor-actions">
          <a href="tel:${d.phone}" class="btn btn-primary btn-sm doctor-action-btn">
            📞 Call
          </a>
          <button class="btn btn-ghost btn-sm doctor-action-btn" onclick="openContactModal('${d.id}')">
            💬 Message
          </button>
          <button class="btn btn-ghost btn-sm doctor-action-btn" onclick="speak('${d.name} at ${d.phc}, ${d.distance} kilometers away. ${d.available ? 'Available now.' : 'Currently busy.'}')" title="Read aloud">
            🔊
          </button>
        </div>
      </div>
    `).join('');
  };

  renderDoctors();
  $('#doctor-filter').onchange = (e) => renderDoctors(e.target.value);
};
