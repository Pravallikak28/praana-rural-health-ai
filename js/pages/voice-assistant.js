/**
 * voice-assistant.js — AI Voice Health Assistant (Multilingual)
 * Supports: Telugu, Hindi, English, Tamil, Kannada, Malayalam, Marathi, Bengali
 */
const VoiceAssistantPage = () => {
  const lang = LangManager.get();
  const t = (k) => LangManager.t(k);
  const chips = LangManager.chips();

  renderLayout('patient', 'voice', `
    <div class="page-header">
      <div class="page-header-row">
        <div>
          <div class="page-title">🎤 AI Voice Health Assistant</div>
          <div class="page-subtitle">Speak or type your symptoms in your language</div>
        </div>
        <div class="lang-selector-wrap" style="align-self:flex-start;">
          <span class="lang-selector-icon">🌐</span>
          <select class="form-control lang-selector" id="voice-lang-select"
                  style="min-height:38px;font-size:0.85rem;min-width:160px;">
            ${LangManager.getAll().map(l => `
              <option value="${l.code}" ${lang === l.code ? 'selected' : ''}>
                ${l.flag} ${l.native} (${l.name})
              </option>`).join('')}
          </select>
        </div>
      </div>
    </div>

    <div class="grid-2" style="gap:var(--sp-lg);align-items:start;">
      <!-- Voice Input Card -->
      <div class="card">
        <div class="card-header"><div class="card-title">🎙️ Voice Input</div></div>
        <div class="card-body">
          <div class="voice-btn-container" style="margin-bottom:var(--sp-lg);">
            <button class="voice-btn" id="voice-btn" title="${t('speak_symptoms')}">🎤</button>
            <span class="voice-status" id="voice-status">${t('speak_symptoms')}</span>
          </div>

          <div style="margin-bottom:var(--sp-md);">
            <label class="form-label">Transcript / Symptoms</label>
            <div class="transcript-box" id="transcript" contenteditable="true"
                 placeholder="${t('type_here')}"></div>
          </div>

          <div class="form-group">
            <label class="form-label">${t('select_lang') === LangManager.t('select_lang') ? 'Common Symptoms:' : t('select_lang') + ':'}</label>
            <div class="chip-group" id="symptom-chips">
              ${chips.map(s =>
    `<span class="chip" onclick="toggleChip(this,'${s}')">${s}</span>`
  ).join('')}
            </div>
          </div>

          <div style="display:flex;gap:var(--sp-sm);margin-top:var(--sp-md);">
            <button class="btn btn-primary" style="flex:1;" id="analyze-btn" onclick="runTriage()">
              ${t('analyze_btn')}
            </button>
            <button class="btn btn-ghost btn-sm" onclick="clearTriage()">${t('clear_btn')}</button>
          </div>
        </div>
      </div>

      <!-- Results + Tips -->
      <div>
        <div class="card" id="triage-result" style="display:none;">
          <div class="card-header"><div class="card-title">🤖 ${t('result_label')}</div></div>
          <div class="card-body" id="triage-body"></div>
        </div>

        <div class="card" style="margin-top:var(--sp-md);">
          <div class="card-header"><div class="card-title">ℹ️ How to Use</div></div>
          <div class="card-body">
            <div style="display:flex;flex-direction:column;gap:12px;font-size:0.9rem;color:var(--text-secondary);">
              <div>🎤 <strong>Voice:</strong> ${t('voice_tip')}</div>
              <div>⌨️ <strong>Type:</strong> Symptoms separated by commas</div>
              <div>🏷️ <strong>Chips:</strong> Tap symptom tags below</div>
              <div>🔊 <strong>Audio:</strong> Results spoken in your language</div>
            </div>
            <div style="margin-top:16px;padding:12px;background:var(--warning-bg);border-radius:var(--r-md);
                        border:1px solid var(--warning);font-size:0.82rem;color:#c47a05;">
              ⚠️ AI triage is for guidance only. Always consult a licensed doctor.
            </div>
          </div>
        </div>
      </div>
    </div>
  `);

  // ── Language picker ───────────────────────────────────
  const langSelect = document.getElementById('voice-lang-select');
  let currentLang = lang;

  langSelect.onchange = () => {
    currentLang = langSelect.value;
    LangManager.set(currentLang);
    if (recognition) recognition.lang = currentLang;
    // Re-render chips in new language
    const newChips = LangManager.chips();
    document.getElementById('symptom-chips').innerHTML = newChips
      .map(s => `<span class="chip" onclick="toggleChip(this,'${s}')">${s}</span>`)
      .join('');
    // Update status text
    document.getElementById('voice-status').textContent = LangManager.t('speak_symptoms');
  };

  // ── Speech Recognition ───────────────────────────────
  let recognition = null;
  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SR();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = currentLang;

    recognition.onstart = () => {
      document.getElementById('voice-btn').classList.add('listening');
      document.getElementById('voice-btn').innerHTML = '🔴';
      document.getElementById('voice-status').textContent = LangManager.t('listening');
    };
    recognition.onresult = (e) => {
      let text = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        text += e.results[i][0].transcript;
      }
      document.getElementById('transcript').textContent = text;
    };
    recognition.onend = () => {
      document.getElementById('voice-btn').classList.remove('listening');
      document.getElementById('voice-btn').innerHTML = '🎤';
      document.getElementById('voice-status').textContent = LangManager.t('speak_symptoms');
      runTriage();
    };
    recognition.onerror = (e) => {
      document.getElementById('voice-status').textContent =
        'Error: ' + e.error + '. Please type symptoms.';
      document.getElementById('voice-btn').classList.remove('listening');
      document.getElementById('voice-btn').innerHTML = '🎤';
    };
  } else {
    document.getElementById('voice-status').textContent =
      'Voice not supported — please type symptoms below';
    document.getElementById('voice-btn').disabled = true;
  }

  document.getElementById('voice-btn').onclick = () => {
    if (!recognition) return;
    if (recognition.lang !== currentLang) recognition.lang = currentLang;
    try { recognition.start(); } catch (e) { recognition.stop(); }
  };

  // ── Triage Helpers ──────────────────────────────────
  window.toggleChip = (chip, symptom) => {
    chip.classList.toggle('selected');
    const box = document.getElementById('transcript');
    const current = box.textContent;
    if (chip.classList.contains('selected')) {
      box.textContent = current ? current + ', ' + symptom : symptom;
    } else {
      box.textContent = current
        .replace(new RegExp(',?\\s*' + symptom, 'gi'), '')
        .replace(/^,\s*/, '').trim();
    }
  };

  window.runTriage = () => {
    const text = document.getElementById('transcript').textContent.trim();
    if (!text) {
      showToast('Please enter or speak your symptoms first', 'warning');
      return;
    }

    // Triage always uses English keywords internally; fallback works fine
    const result = Triage.analyze(text);
    const resultEl = document.getElementById('triage-result');
    const body = document.getElementById('triage-body');
    resultEl.style.display = '';

    const icons = { critical: '🚨', medium: '⚠️', low: '✅' };
    const colors = { critical: 'var(--danger)', medium: 'var(--warning)', low: 'var(--success)' };
    const sevLabel = LangManager.severity(result.severity);

    body.innerHTML = `
          <div class="severity-banner ${result.severity}" style="margin-bottom:var(--sp-md);">
            <div class="severity-icon">${icons[result.severity]}</div>
            <div class="severity-text">
              <h3 style="color:${colors[result.severity]};">${sevLabel}</h3>
              <p>${result.diseases.join(' · ')}</p>
            </div>
          </div>
          <div style="margin-bottom:var(--sp-md);">
            <div style="font-size:0.85rem;color:var(--text-muted);font-weight:600;
                        text-transform:uppercase;letter-spacing:0.05em;margin-bottom:8px;">
              ${LangManager.t('action_label')}
            </div>
            <div style="font-size:0.95rem;line-height:1.6;">${result.action}</div>
          </div>
          <div style="display:flex;gap:var(--sp-sm);flex-wrap:wrap;">
            <button class="btn btn-ghost btn-sm"
              onclick="speak('${result.action.replace(/'/g, "\\'")}')">
              ${LangManager.t('play_audio')}
            </button>
            ${result.severity === 'critical'
        ? `<button class="btn btn-danger btn-sm" onclick="Router.navigate('patient/emergency')">🚨 Emergency</button>`
        : ''}
            <button class="btn btn-ghost btn-sm" onclick="Router.navigate('patient/doctors')">
              👩‍⚕️ Find Doctor
            </button>
          </div>`;

    // Auto-speak in selected language
    const msg = `${sevLabel}. ${result.diseases[0]}. ${result.action}`;
    setTimeout(() => speak(msg, currentLang), 500);
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  window.clearTriage = () => {
    document.getElementById('transcript').textContent = '';
    document.getElementById('triage-result').style.display = 'none';
    document.querySelectorAll('.chip.selected').forEach(c => c.classList.remove('selected'));
  };
};
