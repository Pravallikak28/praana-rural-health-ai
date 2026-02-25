/**
 * prescription.js — Redesigned Prescription Upload + Medicine Reminders
 * Features: drag-and-drop, step indicator, OCR processing animation,
 *           color-coded medicine cards, timeline reminders, history panel
 */
const PrescriptionPage = () => {
  const user = Auth.getUser();
  const existingPrescriptions = DB.getPrescriptions(user.id);

  renderLayout('patient', 'prescription', `
    <div class="page-header">
      <div class="page-header-row">
        <div>
          <div class="page-title">💊 Prescription Manager</div>
          <div class="page-subtitle">Upload prescriptions · AI extracts medicines · Auto-sets reminders</div>
        </div>
        <div style="display:flex;gap:var(--sp-sm);align-items:center;">
          <span class="badge badge-primary">📋 ${existingPrescriptions.length} saved</span>
        </div>
      </div>
    </div>

    <!-- Step Indicator -->
    <div class="step-indicator" id="step-indicator" style="margin-bottom:var(--sp-xl);">
      <div class="step active" id="step-1">
        <div class="step-dot">1</div>
        <div class="step-label">Upload</div>
      </div>
      <div class="step" id="step-2">
        <div class="step-dot">2</div>
        <div class="step-label">Processing</div>
      </div>
      <div class="step" id="step-3">
        <div class="step-dot">3</div>
        <div class="step-label">Review</div>
      </div>
      <div class="step" id="step-4">
        <div class="step-dot">4</div>
        <div class="step-label">Reminders Set</div>
      </div>
    </div>

    <div class="rx-layout">
      <!-- LEFT: Upload Panel -->
      <div class="rx-upload-col">

        <!-- Drag and Drop Zone -->
        <div class="card" id="upload-card" style="margin-bottom:var(--sp-md);">
          <div class="card-header">
            <div class="card-title">📷 Upload Prescription</div>
            <div style="display:flex;gap:var(--sp-sm);">
              <span class="badge badge-info">JPG</span>
              <span class="badge badge-info">PNG</span>
              <span class="badge badge-info">PDF</span>
            </div>
          </div>
          <div class="card-body">
            <!-- Drop Zone -->
            <div class="drop-zone" id="drop-zone">
              <input type="file" id="prescription-file" accept="image/*,.pdf" />
              <div class="drop-zone-content" id="drop-content">
                <div class="drop-icon-wrap">
                  <span class="drop-btn-icon">📋</span>
                </div>
                <div class="drop-title">Drag & Drop prescription here</div>
                <div class="drop-sub">or tap to browse from your phone / gallery</div>
                <button class="btn btn-secondary" style="margin-top:var(--sp-md);pointer-events:none;">
                  📂 Choose File
                </button>
              </div>
              <!-- Preview shown after file picked -->
              <div class="drop-preview" id="drop-preview" style="display:none;">
                <div class="preview-toolbar">
                  <span class="preview-filename" id="preview-filename">prescription.jpg</span>
                  <button class="btn btn-ghost btn-sm" id="remove-file-btn">✕ Remove</button>
                </div>
                <img id="img-preview" alt="Prescription preview" />
                <div class="preview-ok-badge">✅ Ready to analyze</div>
              </div>
            </div>

            <!-- Camera shortcut (mobile hint) -->
            <div class="camera-hint">
              📱 On mobile? Use your camera to capture the prescription directly
            </div>
          </div>
        </div>

        <!-- Manual Entry Section -->
        <div class="card" id="manual-card">
          <div class="card-header">
            <div class="card-title" style="display:flex;align-items:center;gap:8px;">
              <span>✏️ Or Enter Manually</span>
            </div>
            <button class="btn btn-ghost btn-sm" id="toggle-manual">Show ▼</button>
          </div>
          <div id="manual-section" style="display:none;">
            <div class="card-body" style="padding-top:0;padding-bottom:var(--sp-md);">
              <!-- Column headers -->
              <div class="manual-headers">
                <span>Medicine Name *</span><span>Dose</span><span>Frequency</span><span>Duration</span><span></span>
              </div>
              <div id="manual-medicines"></div>
              <button class="btn btn-ghost btn-sm" id="add-medicine-row" style="width:100%;margin-top:8px;border-style:dashed;">
                ➕ Add another medicine
              </button>
            </div>
          </div>
        </div>

        <!-- Analyze Button -->
        <button class="btn btn-primary btn-block btn-lg" id="analyze-prescription" style="margin-top:var(--sp-md);">
          <span id="analyze-btn-text">🔍 Analyze & Generate Reminders</span>
        </button>

        <!-- Processing State (hidden by default) -->
        <div class="processing-card" id="processing-card" style="display:none;">
          <div class="processing-waves">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
          <div class="processing-title">🤖 AI is reading your prescription…</div>
          <div class="processing-steps" id="processing-steps">
            <div class="proc-step" id="proc-1">📸 Loading image</div>
            <div class="proc-step" id="proc-2">🔍 Detecting text (OCR)</div>
            <div class="proc-step" id="proc-3">💊 Identifying medicines</div>
            <div class="proc-step" id="proc-4">⏰ Setting reminders</div>
          </div>
        </div>
      </div>

      <!-- RIGHT: Results + History -->
      <div class="rx-result-col">

        <!-- Extracted Medicines Result -->
        <div class="card" id="prescription-result" style="display:none;margin-bottom:var(--sp-md);">
          <div class="card-header">
            <div class="card-title">✅ Extracted Medicines</div>
            <span class="badge badge-low" id="medicine-count">0 medicines</span>
          </div>
          <div class="card-body" id="medicines-list" style="padding:var(--sp-sm) var(--sp-md);"></div>
          <div style="padding:var(--sp-md);border-top:1px solid var(--border);display:flex;gap:var(--sp-sm);">
            <button class="btn btn-ghost btn-sm" id="save-pres-btn">💾 Save Prescription</button>
            <button class="btn btn-ghost btn-sm" onclick="speak('Prescription saved. Reminders are active.')">🔊 Read Aloud</button>
          </div>
        </div>

        <!-- Today's Reminder Timeline (always visible) -->
        <div class="card" style="margin-bottom:var(--sp-md);" id="reminder-timeline-card">
          <div class="card-header">
            <div class="card-title">⏰ Today's Medicine Schedule</div>
            <span class="badge badge-primary" id="today-count">--</span>
          </div>
          <div class="card-body" id="timeline-body" style="padding:var(--sp-md);"></div>
        </div>

        <!-- Prescription History -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">📚 Prescription History</div>
            <span class="badge badge-info">${existingPrescriptions.length} records</span>
          </div>
          <div class="card-body" id="reminders-body" style="padding:${existingPrescriptions.length ? '0' : 'var(--sp-lg)'};">
            ${existingPrescriptions.length > 0
      ? renderPrescriptionHistory(existingPrescriptions)
      : `<div class="empty-state">
                  <div class="empty-icon">💊</div>
                  <div>No prescriptions yet</div>
                  <div style="font-size:0.8rem;color:var(--text-muted);margin-top:4px;">Upload your first prescription above</div>
                </div>`
    }
          </div>
        </div>
      </div>
    </div>
  `);

  // ── Build initial manual row ──────────────────────────────
  addManualRow();
  buildTimeline(existingPrescriptions);

  // ── Toggle manual section ─────────────────────────────────
  let manualOpen = false;
  $('#toggle-manual').onclick = () => {
    manualOpen = !manualOpen;
    $('#manual-section').style.display = manualOpen ? '' : 'none';
    $('#toggle-manual').textContent = manualOpen ? 'Hide ▲' : 'Show ▼';
  };

  // ── Add manual row ────────────────────────────────────────
  $('#add-medicine-row').onclick = addManualRow;

  function addManualRow() {
    const row = document.createElement('div');
    row.className = 'manual-row';
    row.innerHTML = `
      <input class="form-control manual-input" placeholder="e.g. Paracetamol" data-field="name" />
      <input class="form-control manual-input" placeholder="650mg" data-field="dose" />
      <select class="form-control manual-input" data-field="frequency">
        <option value="Once daily">Once daily</option>
        <option value="Twice daily" selected>Twice daily</option>
        <option value="Three times daily">Three times daily</option>
        <option value="Four times daily">Four times daily</option>
        <option value="Once weekly">Once weekly</option>
      </select>
      <input class="form-control manual-input" placeholder="7 days" data-field="duration" />
      <button class="btn-row-delete" title="Remove" onclick="this.closest('.manual-row').remove()">✕</button>
    `;
    $('#manual-medicines').appendChild(row);
  }

  // ── Drag and drop ─────────────────────────────────────────
  const dropZone = $('#drop-zone');
  dropZone.onclick = (e) => {
    if (!e.target.closest('#remove-file-btn')) $('#prescription-file').click();
  };
  dropZone.ondragover = (e) => { e.preventDefault(); dropZone.classList.add('drag-over'); };
  dropZone.ondragleave = () => dropZone.classList.remove('drag-over');
  dropZone.ondrop = (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelected(file);
  };

  $('#prescription-file').onchange = (e) => {
    const file = e.target.files[0];
    if (file) handleFileSelected(file);
  };

  $('#remove-file-btn').onclick = (e) => {
    e.stopPropagation();
    $('#drop-preview').style.display = 'none';
    $('#drop-content').style.display = '';
    $('#prescription-file').value = '';
    dropZone.classList.remove('has-file');
  };

  function handleFileSelected(file) {
    $('#preview-filename').textContent = file.name;
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        $('#img-preview').src = ev.target.result;
        $('#drop-preview').style.display = '';
        $('#drop-content').style.display = 'none';
        dropZone.classList.add('has-file');
      };
      reader.readAsDataURL(file);
    } else {
      // PDF
      $('#img-preview').src = '';
      $('#img-preview').style.display = 'none';
      $('#drop-preview').style.display = '';
      $('#drop-content').style.display = 'none';
      dropZone.classList.add('has-file');
    }
    showToast(`📋 "${file.name}" loaded. Click Analyze to process.`, 'success');
    setStep(1);
  }

  // ── Step tracking ─────────────────────────────────────────
  function setStep(s) {
    for (let i = 1; i <= 4; i++) {
      const el = $(`#step-${i}`);
      if (!el) continue;
      el.classList.remove('active', 'done');
      if (i < s) el.classList.add('done'), (el.querySelector('.step-dot').textContent = '✓');
      if (i === s) el.classList.add('active');
    }
  }

  // ── Analyze button ────────────────────────────────────────
  $('#analyze-prescription').onclick = () => {
    setStep(2);
    $('#analyze-prescription').style.display = 'none';
    $('#processing-card').style.display = '';
    $('#prescription-result').style.display = 'none';

    // Animate processing steps
    const steps = ['proc-1', 'proc-2', 'proc-3', 'proc-4'];
    steps.forEach((id, idx) => {
      setTimeout(() => {
        const el = $(`#${id}`);
        if (el) { el.classList.add('proc-active'); }
        if (idx === steps.length - 1) {
          setTimeout(() => finishAnalysis(), 500);
        }
      }, idx * 600);
    });
  };

  function finishAnalysis() {
    const medicines = simulateOCR();
    setStep(3);
    $('#processing-card').style.display = 'none';
    displayMedicines(medicines);
    // Mark step 3 done, step 4 active
    const s3 = $('#step-3');
    if (s3) { s3.classList.remove('active'); s3.classList.add('done'); const dot = s3.querySelector('.step-dot'); if (dot) dot.textContent = '✓'; }
    setStep(4);
  }

  // ── OCR simulation ────────────────────────────────────────
  const simulateOCR = () => {
    const rows = $$('.manual-row');
    const manual = [];
    rows.forEach(row => {
      const name = row.querySelector('[data-field="name"]').value.trim();
      const dose = row.querySelector('[data-field="dose"]').value.trim();
      const freq = row.querySelector('[data-field="frequency"]').value;
      const dur = row.querySelector('[data-field="duration"]').value.trim();
      if (name) manual.push({ name, dose: dose || '1 tablet', frequency: freq, duration: dur || '7 days' });
    });
    if (manual.length) return manual;

    const demos = [
      { name: 'Amoxicillin', dose: '500mg', frequency: 'Three times daily', duration: '7 days' },
      { name: 'Paracetamol', dose: '650mg', frequency: 'Twice daily', duration: '5 days' },
      { name: 'Cetirizine', dose: '10mg', frequency: 'Once daily', duration: '7 days' },
      { name: 'Vitamin D3', dose: '60,000 IU', frequency: 'Once weekly', duration: '8 weeks' },
      { name: 'Pantoprazole', dose: '40mg', frequency: 'Once daily', duration: '14 days' },
    ];
    return demos.slice(0, Math.floor(Math.random() * 2 + 2));
  };

  // ── Medicine colors ───────────────────────────────────────
  const MED_COLORS = [
    { bg: '#e8f8f5', border: '#0d7c66', icon: '💊' },
    { bg: '#eaf4fb', border: '#2980b9', icon: '🔵' },
    { bg: '#fef9e7', border: '#f39c12', icon: '🟡' },
    { bg: '#fdedec', border: '#e74c3c', icon: '🔴' },
    { bg: '#f5eef8', border: '#8e44ad', icon: '🟣' },
  ];

  const timeMap = {
    'Once daily': [{ time: '08:00 AM', label: 'Morning', icon: '🌅' }],
    'Twice daily': [{ time: '08:00 AM', label: 'Morning', icon: '🌅' }, { time: '08:00 PM', label: 'Night', icon: '🌙' }],
    'Three times daily': [{ time: '08:00 AM', label: 'Morning', icon: '🌅' }, { time: '02:00 PM', label: 'Afternoon', icon: '☀️' }, { time: '08:00 PM', label: 'Night', icon: '🌙' }],
    'Four times daily': [{ time: '08:00 AM', label: 'Morning', icon: '🌅' }, { time: '12:00 PM', label: 'Noon', icon: '☀️' }, { time: '04:00 PM', label: 'Evening', icon: '🌇' }, { time: '08:00 PM', label: 'Night', icon: '🌙' }],
    'Once weekly': [{ time: 'Mon 08:00 AM', label: 'Weekly', icon: '📆' }],
  };

  // ── Display medicine cards ────────────────────────────────
  const displayMedicines = (medicines) => {
    const resultEl = $('#prescription-result');
    resultEl.style.display = '';
    $('#medicine-count').textContent = `${medicines.length} medicine${medicines.length > 1 ? 's' : ''}`;

    $('#medicines-list').innerHTML = medicines.map((m, i) => {
      const col = MED_COLORS[i % MED_COLORS.length];
      const times = timeMap[m.frequency] || [{ time: '08:00 AM', label: 'Morning', icon: '🌅' }];
      return `
        <div class="med-card" style="--med-bg:${col.bg};--med-border:${col.border};">
          <div class="med-card-icon">${col.icon}</div>
          <div class="med-card-body">
            <div class="med-card-name">${m.name}</div>
            <div class="med-card-meta">
              <span class="med-pill dose">💊 ${m.dose}</span>
              <span class="med-pill freq">🔁 ${m.frequency}</span>
              <span class="med-pill dur">📅 ${m.duration}</span>
            </div>
            <div class="med-times">
              ${times.map(t => `<span class="med-time-chip">${t.icon} ${t.time}</span>`).join('')}
            </div>
          </div>
          <div class="med-card-check" title="Active">✅</div>
        </div>
      `;
    }).join('');

    // Save to DB + rebuild panels
    const pres = { id: uid(), userId: user.id, date: new Date().toISOString().split('T')[0], medicines };
    DB.addPrescription(pres);
    const all = DB.getPrescriptions(user.id);
    $('#reminders-body').innerHTML = renderPrescriptionHistory(all);
    buildTimeline(all);

    showToast(`✅ ${medicines.length} medicines extracted! Reminders set.`, 'success');
    speak(`${medicines.length} medicines found. Reminders have been set.`);
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // ── Build daily timeline ──────────────────────────────────
  function buildTimeline(prescriptions) {
    if (!prescriptions.length) {
      $('#timeline-body').innerHTML = `<div class="empty-state"><div class="empty-icon">⏰</div><div>No medicines scheduled yet</div></div>`;
      $('#today-count').textContent = '0 doses';
      return;
    }
    // Flatten all medicines for today
    const slots = {};
    prescriptions.slice(-1).forEach(p => {
      p.medicines.forEach((m, mi) => {
        const times = timeMap[m.frequency] || [{ time: '08:00 AM', label: 'Morning', icon: '🌅' }];
        times.forEach(t => {
          if (!slots[t.time]) slots[t.time] = [];
          slots[t.time].push({ ...m, color: MED_COLORS[mi % MED_COLORS.length], timeLabel: t.label, timeIcon: t.icon });
        });
      });
    });
    const sorted = Object.entries(slots).sort((a, b) => a[0].localeCompare(b[0]));
    const totalDoses = sorted.reduce((s, [, meds]) => s + meds.length, 0);
    $('#today-count').textContent = `${totalDoses} dose${totalDoses !== 1 ? 's' : ''}`;

    $('#timeline-body').innerHTML = sorted.map(([time, meds]) => `
      <div class="timeline-slot">
        <div class="timeline-time">
          <div class="timeline-dot"></div>
          <div>
            <div class="tl-time-label">${meds[0].timeIcon} ${time}</div>
            <div class="tl-time-sub">${meds[0].timeLabel}</div>
          </div>
        </div>
        <div class="timeline-meds">
          ${meds.map(m => `
            <div class="timeline-med" style="border-left:3px solid ${m.color.border};background:${m.color.bg};">
              <span style="font-weight:700;font-size:0.9rem;">${m.name}</span>
              <span style="font-size:0.78rem;color:var(--text-secondary);">${m.dose}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  // Re-show analyze button after results displayed (called from displayMedicines)
};

// ── History render (shared helper) ────────────────────────
function renderPrescriptionHistory(prescriptions) {
  if (!prescriptions.length) return `<div class="empty-state"><div class="empty-icon">💊</div><div>No prescriptions saved</div></div>`;
  return prescriptions.slice().reverse().map((p, i) => `
    <div class="hist-item ${i === 0 ? 'hist-latest' : ''}">
      <div class="hist-date">
        ${i === 0 ? '<span class="badge badge-primary" style="margin-right:8px;">Latest</span>' : ''}
        📅 ${p.date}
        <span style="margin-left:auto;font-size:0.78rem;color:var(--text-muted);">${p.medicines.length} medicines</span>
      </div>
      <div class="hist-meds">
        ${p.medicines.map(m => `
          <div class="hist-med">
            <span class="hist-med-name">💊 ${m.name}</span>
            <span class="hist-med-info">${m.dose} · ${m.frequency}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}
