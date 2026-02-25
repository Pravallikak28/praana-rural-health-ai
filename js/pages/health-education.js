/**
 * health-education.js — Multilingual Health Education Chatbot
 * Supports 8 Indian languages via LangManager.
 */
const HealthEducationPage = () => {
  const lang = LangManager.get();
  const t = (k) => LangManager.t(k);

  renderLayout('patient', 'education', `
    <div class="page-header">
      <div class="page-header-row">
        <div>
          <div class="page-title">📚 Health Education Assistant</div>
          <div class="page-subtitle">Ask health questions in your language — voice + text</div>
        </div>
        <div class="lang-selector-wrap" style="align-self:flex-start;">
          <span class="lang-selector-icon">🌐</span>
          <select class="form-control lang-selector" id="chat-lang-select"
                  style="min-height:38px;font-size:0.85rem;min-width:160px;">
            ${LangManager.getAll().map(l => `
              <option value="${l.code}" ${lang === l.code ? 'selected' : ''}>
                ${l.flag} ${l.native} (${l.name})
              </option>`).join('')}
          </select>
        </div>
      </div>
    </div>

    <div class="grid-2" style="align-items:start;gap:var(--sp-lg);">
      <!-- Chat Panel -->
      <div class="card" style="overflow:hidden;">
        <div class="card-header">
          <div class="card-title">💬 Health Chat</div>
          <button class="btn btn-ghost btn-sm" id="edu-voice-btn" title="Voice input">🎤 ${lang === 'en-IN' ? 'Voice' : 'Voice'}</button>
        </div>
        <div class="chat-container">
          <div class="chat-messages" id="chat-messages">
            <div class="chat-msg bot" id="greeting-msg">
              ${t('greeting')}
            </div>
          </div>
          <div class="chat-input-row">
            <input class="chat-input" id="chat-input" placeholder="${t('chat_placeholder')}" />
            <button class="btn btn-primary btn-sm" id="chat-send" style="padding:0 16px;">➤</button>
          </div>
        </div>
      </div>

      <!-- Topics + How-to -->
      <div>
        <div class="card" style="margin-bottom:var(--sp-md);">
          <div class="card-header"><div class="card-title">🏷️ Quick Topics</div></div>
          <div class="card-body">
            <div class="chip-group">
              ${['Dengue', 'Malaria', 'Anemia', 'TB / Tuberculosis', 'Diarrhea', 'Diabetes', 'Blood Pressure', 'Child Vaccines', 'Pregnancy', 'Clean Water', 'Nutrition', 'COVID'].map(t =>
    `<span class="chip" onclick="askTopic('${t}')">${t}</span>`
  ).join('')}
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">ℹ️ How to Use</div></div>
          <div class="card-body" style="font-size:0.9rem;color:var(--text-secondary);
                                       display:flex;flex-direction:column;gap:10px;">
            <div>💬 <strong>Type</strong> any health question in your language</div>
            <div>🎤 <strong>Voice</strong> — click the mic to speak in your language</div>
            <div>🌐 <strong>Language</strong> — change language from the top selector</div>
            <div>🏷️ <strong>Tap</strong> a topic chip for instant answers</div>
            <div>🔊 Answers are spoken aloud in your selected language</div>
            <div style="margin-top:8px;padding:10px;background:var(--warning-bg);
                        border-radius:var(--r-sm);border:1px solid var(--warning);
                        font-size:0.8rem;color:#c47a05;">
              ⚠️ For emergencies always call 108 or visit your PHC.
            </div>
          </div>
        </div>
      </div>
    </div>
  `);

  const messages = document.getElementById('chat-messages');
  let currentLang = lang;

  // ── Language switch ──────────────────────────────────
  document.getElementById('chat-lang-select').onchange = (e) => {
    currentLang = e.target.value;
    LangManager.set(currentLang);
    // Update greeting
    document.getElementById('greeting-msg').textContent = LangManager.t('greeting');
    document.getElementById('chat-input').placeholder = LangManager.t('chat_placeholder');
    if (recog) recog.lang = currentLang;
    showToast('🌐 Language changed!', 'success');
  };

  // ── Message helpers ──────────────────────────────────
  const addMessage = (html, sender) => {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${sender}`;
    msg.innerHTML = html.replace(/\n/g, '<br>');
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  };

  const handleQuery = (text) => {
    if (!text.trim()) return;
    addMessage(text, 'user');
    document.getElementById('chat-input').value = '';

    // Typing indicator
    const tid = 'typing_' + Date.now();
    const te = document.createElement('div');
    te.className = 'chat-msg bot'; te.id = tid;
    te.innerHTML = '<span style="opacity:0.55;font-style:italic;">✍️ ' + (currentLang === 'te-IN' ? 'ఆలోచిస్తున్నాను...' : currentLang === 'hi-IN' ? 'सोच रहा हूं...' : 'Thinking...') + '</span>';
    messages.appendChild(te);
    messages.scrollTop = messages.scrollHeight;

    setTimeout(() => {
      const typing = document.getElementById(tid);
      if (typing) typing.remove();

      // Get answer + disease id from Education engine (all 50+ topics)
      const result = Education.respond(text.toLowerCase());

      // Try native-language translation by disease id
      const translated = LangManager.eduRespById(result.id);

      // Use translation if available, else English answer from Education engine
      const reply = translated || result.a;

      addMessage(reply, 'bot');

      // Speak in selected language — strip emoji for cleaner TTS
      const clean = reply.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').trim();
      speak(clean, currentLang);
    }, 650);
  };

  document.getElementById('chat-send').onclick = () =>
    handleQuery(document.getElementById('chat-input').value);
  document.getElementById('chat-input').onkeydown = (e) => {
    if (e.key === 'Enter') handleQuery(document.getElementById('chat-input').value);
  };

  window.askTopic = (topic) => {
    document.getElementById('chat-input').value = topic;
    handleQuery(topic.toLowerCase());
  };

  // ── Voice for chat ──────────────────────────────────
  let recog = null;
  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    recog = new SR();
    recog.lang = currentLang;
    recog.onresult = (e) => {
      const t = e.results[0][0].transcript;
      handleQuery(t);
    };
    recog.onerror = () => showToast('Voice error. Please type your question.', 'warning');
  }

  document.getElementById('edu-voice-btn').onclick = () => {
    if (!recog) { showToast('Voice not supported. Please type.', 'warning'); return; }
    recog.lang = currentLang;
    recog.start();
    showToast(`🎤 ${LangManager.t('listening')}`, 'success');
  };
};
