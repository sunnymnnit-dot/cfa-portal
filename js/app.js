// ============================================================
// CFA Study Portal — Main Application
// ============================================================
mermaid.initialize({ startOnLoad: false, theme: 'dark', securityLevel: 'loose', flowchart: { useMaxWidth: true } });

const APP = {
  level: 1,
  view: 'dashboard',
  progress: JSON.parse(localStorage.getItem('cfa_progress') || '{}'),
  activity: JSON.parse(localStorage.getItem('cfa_activity') || '[]'),
  mockHistory: JSON.parse(localStorage.getItem('cfa_mocks') || '[]'),
  quizState: null,
  mockState: null,
  fcState: null,
  qbankPage: 1,
  qbankFilter: { topic: 'all', difficulty: 'all', search: '' },
  allQuestions: [],
  aiGenerating: false,
  chartInstances: {}
};

// ---- Helpers ----
function getTopics() { return CFA_TOPICS[APP.level] || []; }
function saveProgress() { localStorage.setItem('cfa_progress', JSON.stringify(APP.progress)); }
function saveActivity(entry) {
  APP.activity.unshift({ ...entry, time: new Date().toISOString() });
  APP.activity = APP.activity.slice(0, 50);
  localStorage.setItem('cfa_activity', JSON.stringify(APP.activity));
}
function getProgressKey(level, topic) { return `L${level}_${topic}`; }
function getTopicProgress(level, topic) { return APP.progress[getProgressKey(level, topic)] || { quizScores: [], studied: false }; }
function mergeQuestions() {
  const ai = JSON.parse(localStorage.getItem('cfa_ai_questions') || '[]');
  APP.allQuestions = [
    ...(typeof L1_Q_ETHICS_QUANT !== 'undefined' ? L1_Q_ETHICS_QUANT : []),
    ...(typeof L1_Q_ECON_FRA !== 'undefined' ? L1_Q_ECON_FRA : []),
    ...(typeof L1_Q_CORP_EQUITY_FI !== 'undefined' ? L1_Q_CORP_EQUITY_FI : []),
    ...(typeof L1_Q_DERIV_ALTS_PORT !== 'undefined' ? L1_Q_DERIV_ALTS_PORT : []),
    ...(typeof L2_QUESTIONS !== 'undefined' ? L2_QUESTIONS : []),
    ...(typeof L3_QUESTIONS !== 'undefined' ? L3_QUESTIONS : []),
    ...ai
  ];
}

// ---- AI Question Generation ----
function getApiKey() { return (window.ANTHROPIC_API_KEY || localStorage.getItem('cfa_api_key') || '').trim(); }

function showApiKeyModal() {
  const existing = getApiKey();
  const modal = document.getElementById('api-key-modal');
  if (modal) {
    document.getElementById('api-key-input').value = existing;
    modal.style.display = 'flex';
  }
}
function closeApiKeyModal() {
  const modal = document.getElementById('api-key-modal');
  if (modal) modal.style.display = 'none';
}
function saveApiKeyFromModal() {
  const key = document.getElementById('api-key-input').value.trim();
  if (!key) return alert('Please enter your Anthropic API key.');
  localStorage.setItem('cfa_api_key', key);
  closeApiKeyModal();
  alert('API key saved. You can now generate unlimited questions!');
}
function clearAIQuestions() {
  if (!confirm('Delete all AI-generated questions?')) return;
  localStorage.removeItem('cfa_ai_questions');
  mergeQuestions();
  renderQBankList();
  alert('AI questions cleared.');
}

async function generateAIQuestions(topic, count, difficulty) {
  count = count || 10;
  difficulty = difficulty || 'medium';
  const apiKey = getApiKey();
  if (!apiKey) { showApiKeyModal(); return; }
  if (APP.aiGenerating) return;

  const btn = document.getElementById('ai-gen-btn');
  const status = document.getElementById('ai-gen-status');
  APP.aiGenerating = true;
  if (btn) { btn.disabled = true; btn.textContent = '⏳ Generating...'; }
  if (status) status.textContent = '';

  const topicData = getTopics().find(t => t.id === topic) || { name: topic, subtopics: [] };
  const subtopics = (topicData.subtopics || []).join(', ') || topicData.name;
  const ts = Date.now();

  const prompt = `Generate ${count} CFA Level ${APP.level} exam-style multiple choice questions on "${topicData.name}".
Subtopics: ${subtopics}
Difficulty: ${difficulty}

Return ONLY a JSON array (no markdown fences):
[{"id":"ai_${ts}_0","level":${APP.level},"topic":"${topic}","subtopic":"subtopic name","difficulty":"${difficulty}","question":"Question text?","options":["A. option","B. option","C. option","D. option"],"correct":0,"explanation":"Full explanation."}]

Rules: options prefixed A. B. C. D. | correct is 0-indexed | match real CFA exam style | thorough explanations`;

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 4096,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error?.message || `API error ${res.status}`);
    }

    const data = await res.json();
    let raw = data.content[0].text.trim()
      .replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();

    const newQs = JSON.parse(raw);
    newQs.forEach((q, i) => { q.id = `ai_${ts}_${i}`; q.level = APP.level; q.topic = topic; });

    const existing = JSON.parse(localStorage.getItem('cfa_ai_questions') || '[]');
    const combined = [...existing, ...newQs];
    localStorage.setItem('cfa_ai_questions', JSON.stringify(combined));
    mergeQuestions();
    renderQBankList();

    if (status) status.innerHTML = `<span style="color:var(--green)">✓ Added ${newQs.length} new questions! Total AI questions: ${combined.length}</span>`;
  } catch (err) {
    if (status) status.innerHTML = `<span style="color:var(--red)">Error: ${err.message}</span>`;
  } finally {
    APP.aiGenerating = false;
    if (btn) { btn.disabled = false; btn.textContent = '✨ Generate Questions'; }
  }
}
function getQuestionsForLevel(level) { return APP.allQuestions.filter(q => q.level === level); }
function getQuestionsForTopic(level, topic) { return APP.allQuestions.filter(q => q.level === level && q.topic === topic); }
function shuffleArray(arr) { return [...arr].sort(() => Math.random() - 0.5); }
function formatTime(secs) {
  const h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = secs % 60;
  if (h > 0) return `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

// ---- Theme ----
function toggleTheme() {
  document.body.classList.toggle('light');
  localStorage.setItem('cfa_theme', document.body.classList.contains('light') ? 'light' : 'dark');
}
if (localStorage.getItem('cfa_theme') === 'light') document.body.classList.add('light');

// ---- Navigation ----
function navigate(view, extra) {
  APP.view = view;
  document.querySelectorAll('.nav-item').forEach(el => el.classList.toggle('active', el.dataset.view === view));
  updateBreadcrumb(view);
  renderView(view, extra);
}

function updateBreadcrumb(view) {
  const labels = { dashboard:'Dashboard', topics:'Study Notes', conceptmaps:'Concept Maps', videos:'Videos', flashcards:'Flashcards', quiz:'Quizzes', qbank:'Q&A Bank', mocktest:'Mock Tests', progress:'Progress' };
  document.getElementById('breadcrumb').innerHTML = `Level ${APP.level} &nbsp;/&nbsp; <span>${labels[view] || view}</span>`;
}

function setLevel(level) {
  APP.level = +level;
  document.querySelectorAll('.lvl-btn').forEach(btn => btn.classList.toggle('active', +btn.dataset.level === APP.level));
  document.getElementById('current-level-badge').textContent = `Level ${['I','II','III'][APP.level-1]}`;
  navigate(APP.view);
}

// ---- Render Router ----
function renderView(view, extra) {
  const vc = document.getElementById('view-container');
  vc.innerHTML = '';
  switch(view) {
    case 'dashboard': renderDashboard(vc); break;
    case 'topics': renderTopics(vc, extra); break;
    case 'conceptmaps': renderConceptMaps(vc); break;
    case 'videos': renderVideos(vc); break;
    case 'flashcards': renderFlashcardDecks(vc); break;
    case 'quiz': renderQuizSelection(vc); break;
    case 'qbank': renderQBank(vc); break;
    case 'mocktest': renderMockSelection(vc); break;
    case 'progress': renderProgress(vc); break;
  }
}

// ---- DASHBOARD ----
function renderDashboard(container) {
  const topics = getTopics();
  const allQ = getQuestionsForLevel(APP.level);
  const totalQ = allQ.length;
  let totalCorrect = 0, totalAttempted = 0;
  topics.forEach(t => {
    const p = getTopicProgress(APP.level, t.id);
    if (p.quizScores.length) {
      const last = p.quizScores[p.quizScores.length-1];
      totalCorrect += last.correct || 0;
      totalAttempted += last.total || 0;
    }
  });
  const overallPct = totalAttempted ? Math.round(totalCorrect/totalAttempted*100) : 0;
  const studiedCount = topics.filter(t => getTopicProgress(APP.level,t.id).studied).length;
  const mocksPassed = APP.mockHistory.filter(m => m.level===APP.level && m.pct>=60).length;
  const streakDays = calculateStreak();

  container.innerHTML = `
<div class="page-title">Level ${['I','II','III'][APP.level-1]} Dashboard</div>
<div class="page-sub">Track your progress and jump into studying</div>
<div class="stats-grid">
  <div class="stat-card highlight"><div class="stat-label">Overall Score</div><div class="stat-value">${overallPct}%</div><div class="stat-sub">${totalCorrect} / ${totalAttempted} correct</div></div>
  <div class="stat-card"><div class="stat-label">Topics Studied</div><div class="stat-value">${studiedCount} / ${topics.length}</div><div class="stat-sub">Topics marked studied</div></div>
  <div class="stat-card"><div class="stat-label">Practice Questions</div><div class="stat-value">${totalQ}</div><div class="stat-sub">Across all topics</div></div>
  <div class="stat-card"><div class="stat-label">Study Streak</div><div class="stat-value">${streakDays}</div><div class="stat-sub">Days in a row</div></div>
  <div class="stat-card"><div class="stat-label">Mock Tests Passed</div><div class="stat-value">${mocksPassed}</div><div class="stat-sub">≥60% pass threshold</div></div>
</div>
<div class="dashboard-grid">
  <div class="dash-card">
    <h3>Topic Progress</h3>
    ${topics.map(t => {
      const p = getTopicProgress(APP.level, t.id);
      const scores = p.quizScores;
      const pct = scores.length ? Math.round(scores[scores.length-1].correct/scores[scores.length-1].total*100) : 0;
      return `<div class="topic-progress-row">
        <span class="topic-progress-row" style="cursor:pointer;flex:none;width:160px;font-size:12px" onclick="navigate('topics','${t.id}')">${t.icon} ${t.name.split(' ')[0]}</span>
        <div class="prog-bar"><div class="prog-fill" style="width:${pct}%"></div></div>
        <span class="prog-pct">${pct}%</span>
      </div>`;
    }).join('')}
  </div>
  <div class="dash-card">
    <h3>Quick Actions</h3>
    <div style="display:flex;flex-direction:column;gap:10px;margin-top:8px">
      <button class="btn-primary" onclick="navigate('quiz')">▶ Start a Quiz</button>
      <button class="btn-outline" onclick="navigate('mocktest')">🎓 Take Mock Test</button>
      <button class="btn-secondary" onclick="navigate('topics')">📚 Study Notes</button>
      <button class="btn-secondary" onclick="navigate('flashcards')">🃏 Flashcards</button>
      <button class="btn-secondary" onclick="navigate('conceptmaps')">🗺 Concept Maps</button>
    </div>
    <hr class="divider">
    <h3>Recent Activity</h3>
    ${APP.activity.slice(0,4).map(a => `
    <div class="activity-row">
      <span class="activity-icon">${a.icon||'📝'}</span>
      <div><div class="activity-text">${a.text}</div><div class="activity-time">${new Date(a.time).toLocaleDateString()}</div></div>
    </div>`).join('') || '<p style="color:var(--text2);font-size:13px">No recent activity. Start studying!</p>'}
  </div>
</div>`;
}

function calculateStreak() {
  if (!APP.activity.length) return 0;
  const dates = [...new Set(APP.activity.map(a => a.time?.substring(0,10)))].sort().reverse();
  let streak = 0, today = new Date().toISOString().substring(0,10);
  for (let i = 0; i < dates.length; i++) {
    const expected = new Date(today);
    expected.setDate(expected.getDate() - i);
    if (dates[i] === expected.toISOString().substring(0,10)) streak++;
    else break;
  }
  return streak;
}

// ---- STUDY NOTES ----
function renderTopics(container, selectedTopic) {
  const topics = getTopics();
  const activeTopic = selectedTopic || topics[0]?.id;
  const topicData = topics.find(t => t.id === activeTopic);
  const notes = CFA_NOTES[APP.level]?.[activeTopic];

  container.innerHTML = `
<div class="page-title">Study Notes — Level ${['I','II','III'][APP.level-1]}</div>
<div class="page-sub">Comprehensive notes for every exam topic</div>
<div class="topics-sidebar">
  <div class="topic-list">
    ${topics.map(t => `
    <div class="topic-list-item ${t.id===activeTopic?'active':''}" onclick="navigate('topics','${t.id}')">
      <span class="t-name">${t.icon} ${t.name}</span>
      <span class="t-weight">${t.weight}</span>
    </div>`).join('')}
  </div>
  <div class="notes-content">
    ${topicData ? `
    <h2>${topicData.icon} ${topicData.name}</h2>
    <div class="topic-desc">${topicData.description} &nbsp;|&nbsp; Study hours: ${topicData.studyHours}h &nbsp;|&nbsp; Exam weight: ${topicData.weight}</div>
    <div style="display:flex;gap:8px;margin-bottom:16px">
      <button class="btn-primary" onclick="startQuizForTopic('${activeTopic}')">✎ Quiz This Topic</button>
      <button class="btn-secondary" onclick="markStudied('${activeTopic}')">✓ Mark Studied</button>
    </div>
    ${notes ? notes.sections.map((s,i) => `
    <div class="note-section">
      <div class="note-section-header" onclick="toggleSection(this)">
        ${s.heading} <span>${APP.view==='topics'?'▼':'▶'}</span>
      </div>
      <div class="note-section-body ${i===0?'open':''}">${s.content}</div>
    </div>`).join('') : `
    <div style="background:var(--bg3);border-radius:8px;padding:20px;margin-top:16px">
      <h4 style="margin-bottom:10px">Subtopics Covered:</h4>
      <ul style="padding-left:18px;line-height:2">
        ${topicData.subtopics.map(s=>`<li>${s}</li>`).join('')}
      </ul>
      <div class="key-point" style="margin-top:14px">
        Refer to your CFA curriculum PDFs at <strong>D:\\CFA_New\\</strong> for full reading content.
      </div>
    </div>`}
    ` : '<p style="color:var(--text2)">Select a topic to view notes.</p>'}
  </div>
</div>`;

  if (topicData) {
    const p = getTopicProgress(APP.level, activeTopic);
    p.studied = p.studied || false;
  }
}

function toggleSection(header) {
  const body = header.nextElementSibling;
  const isOpen = body.classList.toggle('open');
  header.querySelector('span').textContent = isOpen ? '▼' : '▶';
}

function markStudied(topicId) {
  const key = getProgressKey(APP.level, topicId);
  if (!APP.progress[key]) APP.progress[key] = { quizScores: [], studied: false };
  APP.progress[key].studied = true;
  saveProgress();
  saveActivity({ icon:'✓', text:`Marked ${topicId} as studied (Level ${APP.level})` });
  alert('Marked as studied!');
}

// ---- CONCEPT MAPS ----
function renderConceptMaps(container) {
  const maps = CONCEPT_MAPS[APP.level] || {};
  const keys = Object.keys(maps);
  const first = keys[0];
  container.innerHTML = `
<div class="page-title">Concept Maps — Level ${['I','II','III'][APP.level-1]}</div>
<div class="page-sub">Visual relationships between key concepts</div>
<div class="concept-map-container">
  <div class="cm-selector">
    ${keys.map(k => `<button class="cm-btn ${k===first?'active':''}" onclick="showConceptMap('${k}',this)">${maps[k].title}</button>`).join('')}
  </div>
  <div id="cm-display">
    <div class="mermaid-wrap">
      <div class="mermaid" id="cm-diagram">${first ? maps[first].diagram : 'No maps available for this level.'}</div>
    </div>
    <p style="font-size:12px;color:var(--text2);margin-top:10px;text-align:center">Scroll horizontally to see full diagram. Select a topic above to switch maps.</p>
  </div>
</div>`;
  if (keys.length) { setTimeout(() => { mermaid.init(undefined, '#cm-diagram'); }, 100); }
}

function showConceptMap(key, btn) {
  document.querySelectorAll('.cm-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const maps = CONCEPT_MAPS[APP.level] || {};
  const wrap = document.querySelector('.mermaid-wrap');
  wrap.innerHTML = `<div class="mermaid" id="cm-diagram">${maps[key]?.diagram || 'Not available.'}</div>`;
  mermaid.init(undefined, '#cm-diagram');
}

// ---- VIDEOS ----
function renderVideos(container) {
  const allVids = CFA_VIDEOS[APP.level] || {};
  const topics = getTopics();
  const tagFilter = [];
  container.innerHTML = `
<div class="page-title">Video Library — Level ${['I','II','III'][APP.level-1]}</div>
<div class="page-sub">Curated lecture videos by topic. Click to open in YouTube.</div>
<div id="video-player-wrap" class="video-player-wrap"><iframe id="yt-player" allowfullscreen></iframe></div>
<div class="video-filter">
  <button class="cm-btn active" onclick="filterVids('all',this)">All Topics</button>
  ${topics.map(t => `<button class="cm-btn" onclick="filterVids('${t.id}',this)">${t.icon} ${t.name.split(' ')[0]}</button>`).join('')}
</div>
<div class="video-grid" id="video-grid">
  ${renderVideoCards(allVids)}
</div>`;
}

function renderVideoCards(allVids, filter) {
  let html = '';
  Object.entries(allVids).forEach(([topicId, vids]) => {
    if (filter && filter !== 'all' && filter !== topicId) return;
    vids.forEach(v => {
      html += `
      <div class="video-card">
        <div class="video-thumb" onclick="playVideo('${v.ytId}','${v.title.replace(/'/g,"\\'")}')">
          <img src="${v.thumb}" alt="${v.title}" onerror="this.src='https://img.youtube.com/vi/${v.ytId}/mqdefault.jpg'">
          <div class="play-btn">▶</div>
        </div>
        <div class="video-info">
          <h4>${v.title}</h4>
          <div class="v-meta">
            <span>🎬 ${v.channel}</span>
            <span>⏱ ${v.duration}</span>
          </div>
          <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:4px">
            ${v.tags.map(t=>`<span class="badge badge-blue">${t}</span>`).join('')}
          </div>
          <button class="btn-primary" style="margin-top:10px;width:100%" onclick="playVideo('${v.ytId}','${v.title.replace(/'/g,"\\'")}')">▶ Watch</button>
        </div>
      </div>`;
    });
  });
  return html || '<div class="empty-state"><div class="es-icon">📹</div><p>No videos for this selection.</p></div>';
}

function filterVids(topicId, btn) {
  document.querySelectorAll('.video-filter .cm-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const allVids = CFA_VIDEOS[APP.level] || {};
  document.getElementById('video-grid').innerHTML = renderVideoCards(allVids, topicId === 'all' ? null : topicId);
}

function playVideo(ytId, title) {
  const wrap = document.getElementById('video-player-wrap');
  const iframe = document.getElementById('yt-player');
  iframe.src = `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`;
  wrap.classList.add('active');
  wrap.scrollIntoView({ behavior: 'smooth' });
  saveActivity({ icon:'▶', text:`Watched: ${title}` });
}

// ---- FLASHCARDS ----
function renderFlashcardDecks(container) {
  const topics = getTopics();
  const icons = ['⚖','📊','🏦','📋','🏢','📈','💵','🔄','🔮','🎯','🧠','🌐','🥧'];
  container.innerHTML = `
<div class="page-title">Flashcards — Level ${['I','II','III'][APP.level-1]}</div>
<div class="page-sub">Spaced-repetition style flashcards. Rate each card to track mastery.</div>
<div class="fc-deck-grid">
  ${topics.map((t,i) => {
    const cards = getFlashcardsForTopic(APP.level, t.id);
    return `<div class="fc-deck-card" onclick="startFlashcardDeck('${t.id}')">
      <div class="deck-icon">${t.icon}</div>
      <h3>${t.name}</h3>
      <p>${cards.length} cards</p>
      <p style="margin-top:6px;font-size:11px;color:var(--accent)">${t.weight}</p>
    </div>`;
  }).join('')}
</div>`;
}

function getFlashcardsForTopic(level, topicId) {
  const builtIn = {
    ethics: [
      { front: "What are the 6 components of the CFA Code of Ethics?", back: "1. Integrity, competence, diligence, respect\n2. Place client interests first\n3. Use reasonable care and independent judgment\n4. Practice professionally\n5. Promote capital market integrity\n6. Maintain and improve competence" },
      { front: "What is the Standard for material nonpublic information?", back: "Standard II(A): Members must not act or cause others to act on material nonpublic information. Mosaic theory: combining public + non-material nonpublic is permitted." },
      { front: "What is 'front-running'?", back: "Placing personal trades ahead of client orders to profit from the expected price impact. Violates Standard VI(B) — Priority of Transactions." },
      { front: "How many years of performance records must GIPS-compliant firms present initially?", back: "Minimum 5 years (or since inception if shorter). Must build to 10 years over time." },
      { front: "Under Standard III(C), what must an investment manager do before making a recommendation?", back: "Determine that the investment is SUITABLE for the specific client, considering their risk tolerance, return objectives, time horizon, liquidity needs, tax situation, and investment policy statement." }
    ],
    quant: [
      { front: "What is the formula for EAR given a nominal rate with monthly compounding?", back: "EAR = (1 + r_nominal/12)^12 – 1\nMore frequent compounding → higher EAR" },
      { front: "What does the Durbin-Watson statistic test for?", back: "Serial correlation (autocorrelation) in regression residuals.\nDW ≈ 2: no autocorrelation\nDW < 2: positive autocorrelation\nDW > 2: negative autocorrelation" },
      { front: "What is the difference between Type I and Type II errors?", back: "Type I error (α): Rejecting a TRUE null hypothesis (false positive)\nType II error (β): Failing to reject a FALSE null hypothesis (false negative)\nPower = 1 – β" },
      { front: "When is the geometric mean preferred over arithmetic mean?", back: "Geometric mean is used for multi-period compounded returns (CAGR).\nArithmetic mean is used for expected (forward-looking) returns.\nGeometric mean ≤ Arithmetic mean (equality only when all returns are equal)." },
      { front: "What does positive excess kurtosis indicate?", back: "Excess kurtosis = Kurtosis – 3. Positive excess kurtosis = fat tails (leptokurtic). The distribution has more probability in the tails than normal. Important for risk management — tail events are more frequent than normal distribution predicts." }
    ],
    fi: [
      { front: "What is the inverse relationship between bond prices and yields?", back: "When yields (YTM) RISE → bond prices FALL (they move inversely). Duration measures this sensitivity: %ΔP ≈ –Modified Duration × Δy" },
      { front: "What is convexity and why is it desirable?", back: "Convexity measures curvature of price-yield relationship. Positive convexity: actual price increases more than duration predicts when yields fall, and decreases less when yields rise. Always beneficial for long bond positions." },
      { front: "What is the difference between OAS and Z-spread?", back: "Z-spread: spread added to entire spot curve to make PV of cash flows = price.\nOAS = Z-spread – Option cost. OAS removes the value of embedded options.\nFor callable bonds: OAS < Z-spread (option is valuable to issuer)" },
      { front: "Name the three term structure theories.", back: "1. Pure Expectations Theory: long rates = average of expected future short rates\n2. Liquidity Preference Theory: long rates = expectations + liquidity premium\n3. Market Segmentation Theory: different investors prefer different maturity segments" }
    ],
    equity: [
      { front: "Gordon Growth Model — formula and key assumption?", back: "P₀ = D₁ / (r – g) where D₁ = next dividend, r = required return, g = constant growth.\nKey assumption: g < r and g is constant forever.\ng = ROE × retention ratio" },
      { front: "What is EV and how is it calculated?", back: "Enterprise Value = Total firm value (debt + equity)\nEV = Market Cap + Debt + Minority Interest + Preferred Stock – Cash & Equivalents" },
      { front: "Weak, Semi-strong, Strong form EMH?", back: "Weak: prices reflect all past price/volume data → technical analysis useless\nSemi-strong: all public information → fundamental analysis on public data useless\nStrong: ALL information (including insider) → even insiders can't beat market" }
    ],
    port: [
      { front: "CAPM formula and what beta represents.", back: "E(R) = Rf + β × (Rm – Rf)\nBeta = systematic (market) risk = Cov(Ri,Rm)/Var(Rm)\nBeta > 1: more volatile than market\nBeta < 1: less volatile\nBeta = 0: risk-free asset" },
      { front: "Sharpe ratio vs. Treynor ratio — when to use each?", back: "Sharpe = (Rp–Rf)/σp — uses total risk (σ). Use when portfolio = investor's entire wealth.\nTreynor = (Rp–Rf)/β — uses systematic risk. Use when portfolio is one of many held.\nIR = Active Return / Tracking Error — measures active management skill." },
      { front: "What risk CAN be diversified away?", back: "Unsystematic (idiosyncratic/company-specific) risk can be eliminated through diversification.\nSystematic (market) risk CANNOT be diversified away — it affects all assets.\nAs n→∞, portfolio variance → average covariance (systematic risk floor)" }
    ]
  };
  return builtIn[topicId] || [
    { front: `Key concept in ${topicId}`, back: `Review your notes and curriculum for ${topicId} key concepts.` }
  ];
}

function startFlashcardDeck(topicId) {
  const topics = getTopics();
  const topic = topics.find(t => t.id === topicId);
  const cards = getFlashcardsForTopic(APP.level, topicId);
  APP.fcState = { cards: shuffleArray(cards), current: 0, flipped: false, ratings: [] };

  document.getElementById('fc-title').textContent = `${topic?.icon} ${topic?.name}`;
  showFCCard();
  document.getElementById('fc-modal').classList.remove('hidden');
  saveActivity({ icon:'🃏', text:`Studying flashcards: ${topic?.name} (Level ${APP.level})` });
}

function showFCCard() {
  const state = APP.fcState;
  const card = state.cards[state.current];
  document.getElementById('fc-counter').textContent = `${state.current+1} / ${state.cards.length}`;
  document.getElementById('fc-front').textContent = card.front;
  document.getElementById('fc-back').textContent = card.back;
  document.getElementById('fc-back').classList.add('hidden');
  document.getElementById('fc-front').classList.remove('hidden');
  document.getElementById('fc-flip-hint').textContent = 'Click to reveal answer';
  state.flipped = false;
}

function flipCard() {
  const state = APP.fcState;
  state.flipped = !state.flipped;
  document.getElementById('fc-front').classList.toggle('hidden', state.flipped);
  document.getElementById('fc-back').classList.toggle('hidden', !state.flipped);
  document.getElementById('fc-flip-hint').textContent = state.flipped ? 'Rate your recall below' : 'Click to reveal answer';
}

function fcRate(rating) {
  const state = APP.fcState;
  state.ratings.push(rating);
  state.current++;
  if (state.current >= state.cards.length) {
    exitFlashcards();
    const easy = state.ratings.filter(r=>r===2).length;
    alert(`Deck complete! Easy: ${easy}/${state.cards.length}. Keep reviewing hard cards!`);
  } else {
    showFCCard();
  }
}

function exitFlashcards() { document.getElementById('fc-modal').classList.add('hidden'); }

// ---- QUIZ SELECTION ----
function renderQuizSelection(container) {
  const topics = getTopics();
  container.innerHTML = `
<div class="page-title">Quizzes — Level ${['I','II','III'][APP.level-1]}</div>
<div class="page-sub">Timed, topic-specific quizzes with instant feedback</div>
<div class="quiz-topic-grid">
  ${topics.map(t => {
    const questions = getQuestionsForTopic(APP.level, t.id);
    const p = getTopicProgress(APP.level, t.id);
    const scores = p.quizScores || [];
    const best = scores.length ? Math.max(...scores.map(s => Math.round(s.correct/s.total*100))) : 0;
    const attempts = scores.length;
    return `<div class="quiz-topic-card" onclick="startQuizForTopic('${t.id}')">
      <h3>${t.icon} ${t.name}</h3>
      <p>${t.description.substring(0,80)}...</p>
      <div class="q-stats">
        <div class="q-stat"><div class="q-val">${questions.length}</div><div class="q-label">Questions</div></div>
        <div class="q-stat"><div class="q-val">${best}%</div><div class="q-label">Best Score</div></div>
        <div class="q-stat"><div class="q-val">${attempts}</div><div class="q-label">Attempts</div></div>
      </div>
    </div>`;
  }).join('')}
</div>`;
}

function startQuizForTopic(topicId) {
  const questions = shuffleArray(getQuestionsForTopic(APP.level, topicId)).slice(0, 20);
  if (!questions.length) { alert('No questions available for this topic yet.'); return; }
  const topics = getTopics();
  const topic = topics.find(t => t.id === topicId);
  startQuiz(questions, topic?.name || topicId, 25*60); // 25 min
}

function startQuiz(questions, title, timeLimit) {
  APP.quizState = {
    questions, title, total: questions.length,
    current: 0, answers: new Array(questions.length).fill(null),
    submitted: false, timeLeft: timeLimit, timerInterval: null
  };
  document.getElementById('quiz-title').textContent = title;
  document.getElementById('quiz-modal').classList.remove('hidden');
  renderQuizQuestion();
  startQuizTimer();
  saveActivity({ icon:'✎', text:`Started quiz: ${title}` });
}

function renderQuizQuestion() {
  const s = APP.quizState;
  const q = s.questions[s.current];
  const pct = Math.round((s.current+1)/s.total*100);
  document.getElementById('quiz-progress-text').textContent = `Question ${s.current+1} of ${s.total}`;
  document.getElementById('quiz-progress-fill').style.width = pct+'%';
  document.getElementById('quiz-prev').style.display = s.current>0?'':'none';
  document.getElementById('quiz-next').classList.toggle('hidden', s.current===s.total-1);
  document.getElementById('quiz-submit').classList.toggle('hidden', s.current!==s.total-1);

  const userAns = s.answers[s.current];
  document.getElementById('quiz-body').innerHTML = `
<div class="question-block">
  <div class="question-num">Question ${s.current+1} · ${q.topic?.toUpperCase()} · <span class="badge badge-${q.difficulty==='hard'?'': q.difficulty==='easy'?'green':'gold'}">${q.difficulty}</span></div>
  <div class="question-text">${q.question}</div>
  <ul class="options-list">
    ${q.options.map((opt, i) => {
      let cls = '';
      if (s.submitted) {
        if (i === q.correct) cls = 'correct';
        else if (i === userAns && i !== q.correct) cls = 'wrong';
      } else if (i === userAns) cls = 'selected';
      return `<li class="option-item ${cls}" onclick="selectOption(${i})">
        <span class="option-letter">${'ABCD'[i]}.</span>
        <span>${opt.replace(/^[A-D]\.\s*/,'')}</span>
      </li>`;
    }).join('')}
  </ul>
  ${s.submitted ? `<div class="explanation-block"><strong>Explanation:</strong> ${q.explanation}</div>` : ''}
</div>`;
}

function selectOption(idx) {
  if (APP.quizState.submitted) return;
  APP.quizState.answers[APP.quizState.current] = idx;
  document.querySelectorAll('.option-item').forEach((el,i) => el.classList.toggle('selected', i===idx));
}

function quizNext() {
  if (APP.quizState.current < APP.quizState.total-1) {
    APP.quizState.current++;
    renderQuizQuestion();
  }
}
function quizPrev() {
  if (APP.quizState.current > 0) {
    APP.quizState.current--;
    renderQuizQuestion();
  }
}

function submitQuiz() {
  const s = APP.quizState;
  clearInterval(s.timerInterval);
  s.submitted = true;
  const correct = s.questions.filter((q,i) => s.answers[i]===q.correct).length;
  const pct = Math.round(correct/s.total*100);

  // Save progress
  const topic = s.questions[0]?.topic;
  if (topic) {
    const key = getProgressKey(APP.level, topic);
    if (!APP.progress[key]) APP.progress[key] = { quizScores: [], studied: false };
    APP.progress[key].quizScores.push({ correct, total: s.total, pct, date: new Date().toISOString() });
    saveProgress();
  }
  saveActivity({ icon:'✎', text:`Quiz: ${s.title} — ${pct}% (${correct}/${s.total})` });

  document.getElementById('quiz-modal').classList.add('hidden');
  showReview(s.questions, s.answers, correct, s.total, s.title);
}

function exitQuiz() {
  clearInterval(APP.quizState?.timerInterval);
  document.getElementById('quiz-modal').classList.add('hidden');
}

function startQuizTimer() {
  const s = APP.quizState;
  document.getElementById('quiz-timer').textContent = formatTime(s.timeLeft);
  s.timerInterval = setInterval(() => {
    s.timeLeft--;
    document.getElementById('quiz-timer').textContent = formatTime(s.timeLeft);
    if (s.timeLeft <= 0) { clearInterval(s.timerInterval); submitQuiz(); }
  }, 1000);
}

// ---- Q&A BANK ----
function renderQBank(container) {
  const questions = getQuestionsForLevel(APP.level);
  const topics = getTopics();
  const aiCount = JSON.parse(localStorage.getItem('cfa_ai_questions') || '[]').filter(q => q.level === APP.level).length;
  const hasKey = !!getApiKey();

  container.innerHTML = `
<div class="page-title">Q&A Bank — Level ${['I','II','III'][APP.level-1]}</div>
<div class="page-sub">${questions.length} questions (${aiCount} AI-generated) — search, filter, and review with answers</div>

<div class="ai-gen-panel">
  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
    <span style="font-weight:600;color:var(--gold)">✨ AI Question Generator</span>
    ${!hasKey ? `<button class="btn-secondary" style="font-size:12px;padding:4px 10px" onclick="showApiKeyModal()">🔑 Set API Key</button>` : `<span style="font-size:12px;color:var(--green)">✓ API key set</span><button class="btn-secondary" style="font-size:12px;padding:4px 10px" onclick="showApiKeyModal()">Change Key</button>`}
  </div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;align-items:center">
    <select id="ai-topic" style="padding:6px 10px;border-radius:6px;border:1px solid var(--border);background:var(--bg2);color:var(--text1);font-size:13px">
      ${topics.map(t=>`<option value="${t.id}">${t.icon} ${t.name}</option>`).join('')}
    </select>
    <select id="ai-count" style="padding:6px 10px;border-radius:6px;border:1px solid var(--border);background:var(--bg2);color:var(--text1);font-size:13px">
      <option value="5">5 questions</option>
      <option value="10" selected>10 questions</option>
      <option value="20">20 questions</option>
      <option value="30">30 questions</option>
    </select>
    <select id="ai-diff" style="padding:6px 10px;border-radius:6px;border:1px solid var(--border);background:var(--bg2);color:var(--text1);font-size:13px">
      <option value="easy">Easy</option>
      <option value="medium" selected>Medium</option>
      <option value="hard">Hard</option>
      <option value="mixed">Mixed</option>
    </select>
    <button id="ai-gen-btn" class="btn-primary" onclick="generateAIQuestions(document.getElementById('ai-topic').value, +document.getElementById('ai-count').value, document.getElementById('ai-diff').value)">✨ Generate Questions</button>
    ${aiCount > 0 ? `<button class="btn-secondary" style="font-size:12px" onclick="clearAIQuestions()">🗑 Clear AI (${aiCount})</button>` : ''}
  </div>
  <div id="ai-gen-status" style="margin-top:8px;font-size:13px"></div>
</div>

<div class="qbank-controls">
  <input type="text" id="qb-search" placeholder="Search questions..." oninput="qbankFilter()" value="${APP.qbankFilter.search}">
  <select id="qb-topic" onchange="qbankFilter()">
    <option value="all">All Topics</option>
    ${topics.map(t=>`<option value="${t.id}" ${APP.qbankFilter.topic===t.id?'selected':''}>${t.icon} ${t.name}</option>`).join('')}
  </select>
  <select id="qb-diff" onchange="qbankFilter()">
    <option value="all">All Difficulties</option>
    <option value="easy" ${APP.qbankFilter.difficulty==='easy'?'selected':''}>Easy</option>
    <option value="medium" ${APP.qbankFilter.difficulty==='medium'?'selected':''}>Medium</option>
    <option value="hard" ${APP.qbankFilter.difficulty==='hard'?'selected':''}>Hard</option>
  </select>
  <span id="qb-count" style="font-size:13px;color:var(--text2)"></span>
</div>
<div id="qbank-list" class="qbank-list"></div>
<div id="qbank-pagination" class="pagination"></div>`;

  renderQBankList();
}

function qbankFilter() {
  APP.qbankFilter.search = document.getElementById('qb-search')?.value || '';
  APP.qbankFilter.topic = document.getElementById('qb-topic')?.value || 'all';
  APP.qbankFilter.difficulty = document.getElementById('qb-diff')?.value || 'all';
  APP.qbankPage = 1;
  renderQBankList();
}

function renderQBankList() {
  let questions = getQuestionsForLevel(APP.level);
  const { search, topic, difficulty } = APP.qbankFilter;
  if (topic !== 'all') questions = questions.filter(q => q.topic === topic);
  if (difficulty !== 'all') questions = questions.filter(q => q.difficulty === difficulty);
  if (search) { const s = search.toLowerCase(); questions = questions.filter(q => q.question.toLowerCase().includes(s) || q.explanation.toLowerCase().includes(s)); }

  const perPage = 15, total = questions.length, pages = Math.ceil(total/perPage);
  const pageQ = questions.slice((APP.qbankPage-1)*perPage, APP.qbankPage*perPage);

  const listEl = document.getElementById('qbank-list');
  const countEl = document.getElementById('qb-count');
  if (!listEl) return;
  countEl && (countEl.textContent = `${total} questions`);

  listEl.innerHTML = pageQ.map((q,idx) => `
  <div class="qbank-item">
    <div class="qbank-item-header" onclick="toggleQBankItem(this)">
      <span class="qbank-q">${(APP.qbankPage-1)*perPage+idx+1}. ${q.question}</span>
      <div class="qbank-tags">
        <span class="tag tag-topic">${q.topic}</span>
        <span class="tag tag-diff ${q.difficulty}">${q.difficulty}</span>
      </div>
    </div>
    <div class="qbank-item-body">
      <ul class="qbank-options">
        ${q.options.map((opt,i) => `<li class="${i===q.correct?'correct':''}">${opt}</li>`).join('')}
      </ul>
      <div class="qbank-explanation"><strong>Answer: ${['A','B','C','D'][q.correct]}.</strong> ${q.explanation}</div>
    </div>
  </div>`).join('') || '<div class="empty-state"><div class="es-icon">🔍</div><p>No questions match your filters.</p></div>';

  const pagEl = document.getElementById('qbank-pagination');
  if (pagEl && pages > 1) {
    pagEl.innerHTML = Array.from({length:Math.min(pages,10)},(_,i) => {
      const p = i+1; return `<button class="${p===APP.qbankPage?'active':''}" onclick="qbankGoTo(${p})">${p}</button>`;
    }).join('');
  }
}

function toggleQBankItem(header) { header.nextElementSibling.classList.toggle('open'); }
function qbankGoTo(page) { APP.qbankPage = page; renderQBankList(); window.scrollTo(0,0); }

// ---- MOCK TEST ----
function renderMockSelection(container) {
  const lvlName = ['I','II','III'][APP.level-1];
  const mockConfigs = [
    { id:'mock_a', name:`Level ${lvlName} Mock Exam — Set A`, desc:`Full exam simulation: ${APP.level===1?180:120} questions across all topics. Time: ${APP.level===1?'4h30m':'3h'}.`, questions:APP.level===1?180:120, time:APP.level===1?270:180 },
    { id:'mock_b', name:`Level ${lvlName} Mock Exam — Set B`, desc:'Another full set of exam-style questions with complete answer explanations.', questions:APP.level===1?180:120, time:APP.level===1?270:180 },
    { id:'mock_half', name:`Level ${lvlName} Half Mock`, desc:'90-minute practice session covering all topics with 60 questions.', questions:60, time:90 }
  ];

  container.innerHTML = `
<div class="page-title">Mock Tests — Level ${lvlName}</div>
<div class="page-sub">Full exam simulations with timing, review, and scoring</div>
<div class="mock-card-grid">
  ${mockConfigs.map(m => `
  <div class="mock-card">
    <h3>${m.name}</h3>
    <p>${m.desc}</p>
    <div class="mock-meta">
      <div class="mock-meta-item"><div class="meta-val">${m.questions}</div><div class="meta-label">Questions</div></div>
      <div class="mock-meta-item"><div class="meta-val">${m.time}m</div><div class="meta-label">Time</div></div>
      <div class="mock-meta-item"><div class="meta-val">60%</div><div class="meta-label">Pass Mark</div></div>
    </div>
    <button class="btn-primary" onclick="startMockTest(${m.questions},${m.time*60},'${m.name}')">Start Mock Exam →</button>
  </div>`).join('')}
</div>
<div class="past-mocks">
  <h3>Past Mock Results</h3>
  ${APP.mockHistory.filter(m=>m.level===APP.level).slice(0,10).map(m => `
  <div class="past-mock-row">
    <div>
      <div style="font-size:13px;font-weight:600">${m.name}</div>
      <div style="font-size:11px;color:var(--text2)">${new Date(m.date).toLocaleDateString()} · ${m.correct}/${m.total} correct</div>
    </div>
    <div class="past-mock-score ${m.pct>=60?'pass':'fail'}">${m.pct}%</div>
  </div>`).join('') || '<p style="font-size:13px;color:var(--text2)">No mock tests taken yet for this level.</p>'}
</div>`;
}

function startMockTest(numQ, timeLimit, name) {
  let pool = shuffleArray(getQuestionsForLevel(APP.level));
  if (pool.length < numQ) { pool = [...pool, ...pool, ...pool].slice(0, numQ); }
  const questions = pool.slice(0, numQ);

  APP.mockState = {
    questions, name, total: numQ, current: 0,
    answers: new Array(numQ).fill(null),
    submitted: false, paused: false,
    timeLeft: timeLimit, timerInterval: null
  };

  document.getElementById('mock-title').textContent = name;
  document.getElementById('mock-session-info').textContent = `${numQ} questions`;
  document.getElementById('mock-modal').classList.remove('hidden');
  renderMockQuestion();
  startMockTimer();
  saveActivity({ icon:'🎓', text:`Started mock: ${name}` });
}

function renderMockQuestion() {
  const s = APP.mockState;
  const q = s.questions[s.current];
  const pct = Math.round((s.current+1)/s.total*100);
  document.getElementById('mock-progress-fill').style.width = pct+'%';
  document.getElementById('mock-q-counter').textContent = `${s.current+1} / ${s.total}`;
  document.getElementById('mock-prev').style.display = s.current>0?'':'none';
  document.getElementById('mock-next').classList.toggle('hidden', s.current===s.total-1);
  document.getElementById('mock-end').classList.toggle('hidden', s.current!==s.total-1);

  const userAns = s.answers[s.current];
  document.getElementById('mock-body').innerHTML = `
<div class="question-block">
  <div class="question-num">${s.current+1} of ${s.total} · ${q.topic?.toUpperCase()} · ${q.subtopic || ''}</div>
  <div class="question-text">${q.question}</div>
  <ul class="options-list">
    ${q.options.map((opt,i) => `
    <li class="option-item ${i===userAns?'selected':''}" onclick="selectMockOption(${i})">
      <span class="option-letter">${'ABCD'[i]}.</span>
      <span>${opt.replace(/^[A-D]\.\s*/,'')}</span>
    </li>`).join('')}
  </ul>
</div>`;
}

function selectMockOption(idx) {
  APP.mockState.answers[APP.mockState.current] = idx;
  document.querySelectorAll('#mock-body .option-item').forEach((el,i) => el.classList.toggle('selected', i===idx));
}

function mockNext() { if (APP.mockState.current < APP.mockState.total-1) { APP.mockState.current++; renderMockQuestion(); } }
function mockPrev() { if (APP.mockState.current > 0) { APP.mockState.current--; renderMockQuestion(); } }

function submitMock() {
  const s = APP.mockState;
  clearInterval(s.timerInterval);
  s.submitted = true;
  const correct = s.questions.filter((q,i) => s.answers[i]===q.correct).length;
  const pct = Math.round(correct/s.total*100);

  APP.mockHistory.unshift({ level:APP.level, name:s.name, correct, total:s.total, pct, date:new Date().toISOString() });
  APP.mockHistory = APP.mockHistory.slice(0, 20);
  localStorage.setItem('cfa_mocks', JSON.stringify(APP.mockHistory));
  saveActivity({ icon:'🎓', text:`Mock exam: ${s.name} — ${pct}% (${pct>=60?'PASS':'FAIL'})` });

  document.getElementById('mock-modal').classList.add('hidden');
  showReview(s.questions, s.answers, correct, s.total, s.name);
}

function pauseMock() { /* toggle pause */ }
function exitMock() { clearInterval(APP.mockState?.timerInterval); document.getElementById('mock-modal').classList.add('hidden'); }

function startMockTimer() {
  const s = APP.mockState;
  document.getElementById('mock-timer').textContent = formatTime(s.timeLeft);
  s.timerInterval = setInterval(() => {
    if (s.paused) return;
    s.timeLeft--;
    document.getElementById('mock-timer').textContent = formatTime(s.timeLeft);
    if (s.timeLeft <= 0) { clearInterval(s.timerInterval); submitMock(); }
  }, 1000);
}

// ---- REVIEW RESULTS ----
function showReview(questions, answers, correct, total, title) {
  const pct = Math.round(correct/total*100);
  const wrong = total - correct - answers.filter(a=>a===null).length;
  const skipped = answers.filter(a=>a===null).length;

  document.getElementById('review-body').innerHTML = `
<div class="result-summary">
  <div class="result-stat"><div class="r-val ${pct>=60?'good':'bad'}">${pct}%</div><div class="r-lbl">Score</div></div>
  <div class="result-stat"><div class="r-val good">${correct}</div><div class="r-lbl">Correct</div></div>
  <div class="result-stat"><div class="r-val bad">${wrong}</div><div class="r-lbl">Wrong</div></div>
  <div class="result-stat"><div class="r-val gold">${skipped}</div><div class="r-lbl">Skipped</div></div>
</div>
<div class="result-review-list">
${questions.map((q,i) => {
  const userAns = answers[i];
  const isCorrect = userAns === q.correct;
  return `<div class="result-q ${isCorrect?'correct':'wrong'}">
    <div class="q-text">${i+1}. ${q.question.substring(0,100)}...</div>
    <div class="q-detail">
      Your answer: <strong>${userAns!==null?q.options[userAns]:'Skipped'}</strong><br>
      Correct: <strong style="color:var(--green)">${q.options[q.correct]}</strong>
    </div>
    <div class="q-expl">${q.explanation}</div>
  </div>`;
}).join('')}
</div>`;
  document.getElementById('review-modal').classList.remove('hidden');
}

function closeReview() { document.getElementById('review-modal').classList.add('hidden'); }

// ---- PROGRESS ----
function renderProgress(container) {
  const topics = getTopics();
  container.innerHTML = `
<div class="page-title">Progress Analytics — Level ${['I','II','III'][APP.level-1]}</div>
<div class="page-sub">Track your improvement over time</div>
<div class="progress-grid">
  <div class="chart-card">
    <h3>Quiz Scores by Topic</h3>
    <canvas id="topicChart" height="250"></canvas>
  </div>
  <div class="chart-card">
    <h3>Mock Test History</h3>
    <canvas id="mockChart" height="250"></canvas>
  </div>
</div>
<div class="activity-log">
  <h3 style="font-size:14px;color:var(--text2);margin-bottom:14px;text-transform:uppercase;letter-spacing:0.5px">Recent Activity</h3>
  ${APP.activity.slice(0,15).map(a => `
  <div class="activity-row">
    <span class="activity-icon">${a.icon||'📝'}</span>
    <div><div class="activity-text">${a.text}</div><div class="activity-time">${new Date(a.time).toLocaleDateString()}</div></div>
  </div>`).join('') || '<p style="color:var(--text2)">No activity yet.</p>'}
</div>`;

  setTimeout(() => {
    const labels = topics.map(t => t.name.split(' ')[0]);
    const scores = topics.map(t => {
      const p = getTopicProgress(APP.level, t.id);
      if (!p.quizScores?.length) return 0;
      return Math.round(p.quizScores[p.quizScores.length-1].correct / p.quizScores[p.quizScores.length-1].total * 100);
    });

    const ctx1 = document.getElementById('topicChart');
    if (ctx1) {
      if (APP.chartInstances.topicChart) APP.chartInstances.topicChart.destroy();
      APP.chartInstances.topicChart = new Chart(ctx1, {
        type: 'bar',
        data: { labels, datasets: [{ label:'Best Score %', data:scores, backgroundColor:'rgba(201,162,39,0.7)', borderColor:'#c9a227', borderWidth:1 }] },
        options: { responsive:true, scales:{ y:{ beginAtZero:true, max:100, ticks:{color:'#8b949e'}, grid:{color:'#30363d'} }, x:{ ticks:{color:'#8b949e'}, grid:{color:'#30363d'} } }, plugins:{ legend:{labels:{color:'#e6edf3'}} } }
      });
    }

    const mockData = APP.mockHistory.filter(m=>m.level===APP.level).slice(0,8).reverse();
    const ctx2 = document.getElementById('mockChart');
    if (ctx2) {
      if (APP.chartInstances.mockChart) APP.chartInstances.mockChart.destroy();
      APP.chartInstances.mockChart = new Chart(ctx2, {
        type: 'line',
        data: {
          labels: mockData.map((_,i) => `Mock ${i+1}`),
          datasets: [
            { label:'Score %', data:mockData.map(m=>m.pct), borderColor:'#c9a227', backgroundColor:'rgba(201,162,39,0.1)', tension:0.3, fill:true },
            { label:'Pass (60%)', data:mockData.map(()=>60), borderColor:'#3fb950', borderDash:[5,5], pointRadius:0 }
          ]
        },
        options: { responsive:true, scales:{ y:{beginAtZero:true,max:100,ticks:{color:'#8b949e'},grid:{color:'#30363d'}}, x:{ticks:{color:'#8b949e'},grid:{color:'#30363d'}} }, plugins:{legend:{labels:{color:'#e6edf3'}}} }
      });
    }
  }, 150);
}

// ---- COUNTDOWN ----
function updateCountdown() {
  const examDate = new Date('2025-11-15'); // CFA exam date
  const today = new Date();
  const days = Math.max(0, Math.ceil((examDate - today) / (1000*60*60*24)));
  document.getElementById('exam-countdown').innerHTML = `<strong>${days}</strong> days to exam`;
}

// ---- INIT ----
function init() {
  mergeQuestions();
  updateCountdown();

  document.querySelectorAll('.lvl-btn').forEach(btn => {
    btn.addEventListener('click', () => setLevel(btn.dataset.level));
  });
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => { e.preventDefault(); navigate(item.dataset.view); });
  });

  document.getElementById('current-level-badge').textContent = 'Level I';
  navigate('dashboard');
}

init();
