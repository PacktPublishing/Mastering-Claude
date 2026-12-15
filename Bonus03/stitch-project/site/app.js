/* ── DATA ── */
const PROMPTS = [
  { id: 1, title: "The Perfect Blog Post Brief", category: "Writing", tags: ["SEO","Content","Long-form"], text: "You are a professional content strategist. Create a comprehensive blog post brief for [TOPIC] targeting [AUDIENCE].\n\nInclude:\n- Compelling headline (5 options)\n- Target keyword and 5 secondary keywords\n- Recommended article structure (H2s and H3s)\n- Key points each section must cover\n- Tone: [TONE]\n- Recommended word count: [WORD COUNT]\n- 3 internal linking opportunities\n- Meta description (150 chars)\n\nFormat as a structured brief a writer can follow directly.", featured: true, uses: 47, copies: 1240, date: "May 12, 2026", notes: "Works best with GPT-4 or Claude 3 Opus. Replace all variables before sending. For SEO-focused content, add your target keyword in the [TOPIC] field." },
  { id: 2, title: "Code Review Assistant", category: "Coding", tags: ["Review","Quality","Best Practices"], text: "You are a senior software engineer with 15 years of experience. Review the following [LANGUAGE] code and provide structured feedback.\n\nFocus on:\n1. Correctness and logic errors\n2. Performance bottlenecks\n3. Security vulnerabilities\n4. Code readability and maintainability\n5. Adherence to [LANGUAGE] best practices\n\nCode to review:\n```\n[CODE]\n```\n\nFormat your response as:\n**Critical Issues** (must fix)\n**Suggestions** (recommended improvements)\n**Positive Aspects** (what's done well)", featured: false, uses: 89, copies: 2100, date: "May 8, 2026", notes: "Provide the full function or class, not just snippets, for best results." },
  { id: 3, title: "Product Launch Email Sequence", category: "Marketing", tags: ["Email","Launch","Conversion"], text: "You are an email copywriter specializing in SaaS product launches. Create a 5-email launch sequence for [PRODUCT NAME].\n\nProduct: [PRODUCT DESCRIPTION]\nTarget audience: [AUDIENCE]\nKey benefit: [MAIN VALUE PROP]\nLaunch date: [DATE]\n\nFor each email provide:\n- Subject line (A/B test variant)\n- Preview text\n- Body copy (conversational, benefit-focused)\n- Primary CTA\n- Send timing relative to launch\n\nEmails: Teaser → Announcement → Social Proof → Last Chance → Post-launch.", featured: true, uses: 34, copies: 890, date: "May 15, 2026", notes: "Fill in all variables before using. Works best when you provide specific customer testimonials for the Social Proof email." },
  { id: 4, title: "Research Synthesis Framework", category: "Research", tags: ["Analysis","Summary","Academic"], text: "Analyze the following research material and synthesize key insights.\n\nMaterial: [PASTE RESEARCH HERE]\nResearch question: [YOUR QUESTION]\nAudience: [TARGET AUDIENCE]\n\nProvide:\n1. Executive summary (3 sentences max)\n2. Key findings (bullet points, evidence-backed)\n3. Contradictions or gaps in the research\n4. Practical implications\n5. Recommended next steps or further reading\n6. Confidence level in findings (High/Medium/Low) with reasoning\n\nUse clear, jargon-free language unless audience is technical.", featured: false, uses: 22, copies: 430, date: "May 10, 2026", notes: "Paste raw research notes or article text. The model handles up to ~15k tokens of material." },
  { id: 5, title: "Brand Voice & Tone Guide", category: "Creative", tags: ["Brand","Identity","Copywriting"], text: "You are a brand strategist. Based on the following information, create a comprehensive Brand Voice & Tone Guide.\n\nBusiness: [BUSINESS NAME]\nIndustry: [INDUSTRY]\nTarget customer: [CUSTOMER PROFILE]\nCore values: [3-5 VALUES]\nCompetitors: [2-3 COMPETITORS]\n\nDeliver:\n1. Brand personality (3-5 adjectives, explained)\n2. Voice characteristics (how we always sound)\n3. Tone variations (formal vs casual contexts)\n4. Vocabulary guide (words to use / avoid)\n5. 3 before/after copy examples\n6. Social media vs email vs website tone differences", featured: false, uses: 19, copies: 340, date: "May 18, 2026", notes: "The more specific your inputs, the more tailored the guide. Include competitor URLs if possible." },
  { id: 6, title: "Sprint Planning Facilitator", category: "Productivity", tags: ["Agile","Planning","PM"], text: "You are an experienced Agile coach. Help facilitate our sprint planning for Sprint [NUMBER].\n\nTeam capacity: [X] story points\nGoal: [SPRINT GOAL]\nBacklog items (priority order):\n[PASTE BACKLOG]\n\nHelp us:\n1. Validate the sprint goal (SMART criteria)\n2. Identify which items fit our capacity\n3. Break down items >8 points into sub-tasks\n4. Flag dependencies and blockers\n5. Suggest acceptance criteria for top 3 items\n6. Risk assessment (what could derail this sprint?)", featured: false, uses: 15, copies: 210, date: "May 20, 2026", notes: "Paste your Jira/Linear backlog items as plain text. Best for teams of 4-8 people." },
  { id: 7, title: "Competitive Analysis Deep-Dive", category: "Research", tags: ["Strategy","Market","Analysis"], text: "You are a strategic business analyst. Conduct a thorough competitive analysis for [MY COMPANY] vs [COMPETITOR].\n\nAnalyze:\n1. Product/Service comparison (features, pricing, positioning)\n2. Target market overlap and differentiation\n3. Marketing and messaging strategies\n4. Apparent strengths and weaknesses\n5. Opportunities for [MY COMPANY] to differentiate\n6. Threats to watch\n\nBased on: [PASTE COMPETITOR INFO/URL/DESCRIPTION]\n\nOutput as a structured report with an executive summary at the top.", featured: false, uses: 28, copies: 560, date: "May 5, 2026", notes: "Paste competitor website copy, pricing page, or product descriptions for best results." },
  { id: 8, title: "SQL Query Optimizer", category: "Coding", tags: ["SQL","Performance","Database"], text: "You are a database performance expert specializing in [DATABASE TYPE: PostgreSQL/MySQL/etc].\n\nOptimize the following SQL query for performance:\n```sql\n[PASTE QUERY]\n```\n\nTable structure:\n[DESCRIBE TABLES AND INDEXES]\n\nProvide:\n1. Analysis of current performance issues\n2. Optimized version of the query\n3. Explanation of each change made\n4. Recommended indexes to add\n5. Expected performance improvement\n6. Alternative approaches (if applicable)", featured: false, uses: 41, copies: 980, date: "May 3, 2026", notes: "Include EXPLAIN ANALYZE output if available for more precise recommendations." },
  { id: 9, title: "Customer Pain Point Excavator", category: "Marketing", tags: ["Research","UX","Customer"], text: "You are a customer research specialist. Generate a comprehensive list of pain points, frustrations, and unmet needs for [TARGET CUSTOMER PROFILE] when it comes to [PROBLEM DOMAIN].\n\nFor each pain point:\n- State the pain (specific, vivid)\n- Rate severity (1-5)\n- Identify the emotional impact\n- Suggest how [SOLUTION TYPE] could address it\n\nOrganize by: Functional pains | Emotional pains | Social pains | Financial pains\n\nThen identify the top 3 insights most relevant to [PRODUCT/SERVICE NAME].", featured: false, uses: 17, copies: 290, date: "May 22, 2026", notes: "The more specific your customer profile, the more actionable the output. Include job title, company size, and industry." },
];

/* ── STATE ── */
let currentPage = 'home';
let currentPrompt = null;
let currentFilter = 'All';
let createTags = [];
let visibility = 'private';
let favoriteIds = new Set([1, 3]);

/* ── NAVIGATION ── */
function navigate(page, data) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const pageEl = document.getElementById('page-' + page);
  const navEl  = document.getElementById('nav-' + page);
  if (pageEl) pageEl.classList.add('active');
  if (navEl)  navEl.classList.add('active');

  currentPage = page;

  if (page === 'home')       renderHome();
  if (page === 'browse')     renderBrowse();
  if (page === 'detail' && data) renderDetail(data);
  if (page === 'tips')       { /* static */ }
  if (page === 'create')     initCreate();

  document.querySelector('.page-container').scrollTop = 0;
}

/* ── HOME ── */
function renderHome() {
  renderList('recent-list', PROMPTS.slice(-5).reverse(), true);
  renderList('used-list',   [...PROMPTS].sort((a,b) => b.uses - a.uses).slice(0,5), true);
}

function renderList(containerId, prompts, compact) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = prompts.map(p => `
    <div class="prompt-list-item" onclick="navigate('detail', ${p.id})" tabindex="0" role="button">
      <div class="pli-header">
        <span class="pli-title">${p.title}</span>
        <button class="copy-icon-btn" onclick="event.stopPropagation(); copyText(${JSON.stringify(p.text)})" title="Copy prompt">⎘</button>
      </div>
      <div class="pli-preview">${p.text.slice(0,70).replace(/\n/g,' ')}…</div>
      <div class="pli-footer">
        <span class="cat-badge cat-${p.category.toLowerCase()}">${p.category}</span>
        ${p.tags.slice(0,2).map(t=>`<span class="tag">${t}</span>`).join('')}
        <span class="pli-time">${p.date}</span>
      </div>
    </div>
  `).join('');
}

/* ── BROWSE ── */
function renderBrowse(filter) {
  if (filter !== undefined) currentFilter = filter;

  const filtered = currentFilter === 'All'
    ? PROMPTS
    : PROMPTS.filter(p => p.category === currentFilter);

  document.getElementById('browse-count').textContent = `${filtered.length} prompt${filtered.length !== 1 ? 's' : ''}`;

  document.querySelectorAll('.filter-item').forEach(el => {
    el.classList.toggle('active', el.dataset.filter === currentFilter);
  });

  const grid = document.getElementById('prompt-grid');
  grid.innerHTML = filtered.map(p => `
    <div class="prompt-card ${p.featured ? 'featured-card-grid' : ''}" onclick="navigate('detail', ${p.id})" tabindex="0" role="button">
      <div class="prompt-card-header">
        <span class="cat-badge cat-${p.category.toLowerCase()}">${p.category}</span>
        ${p.featured ? '<span class="featured-badge" style="font-size:0.7rem;padding:0.1rem 0.4rem">⭐ Featured</span>' : ''}
        <button class="copy-icon-btn" onclick="event.stopPropagation(); copyText(${JSON.stringify(p.text)})" title="Copy" style="margin-left:auto">⎘</button>
      </div>
      <div class="prompt-card-title">${p.title}</div>
      <div class="prompt-card-preview">${p.text.slice(0,110).replace(/\n/g,' ')}…</div>
      <div class="prompt-card-tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      <div class="prompt-card-footer">
        <span class="prompt-card-time">${p.date}</span>
        <div class="prompt-card-actions">
          <button class="copy-icon-btn" onclick="event.stopPropagation(); toggleFavoriteById(${p.id})" title="Favorite">${favoriteIds.has(p.id) ? '★' : '☆'}</button>
        </div>
      </div>
    </div>
  `).join('');

  if (filtered.length === 0) {
    grid.innerHTML = '<div style="color:var(--text-3);font-size:0.875rem;padding:2rem;text-align:center">No prompts in this category yet.<br><a href="#" onclick="navigate(\'create\')" style="color:var(--primary-lt)">Create one →</a></div>';
  }
}

/* ── DETAIL ── */
function renderDetail(promptId) {
  const p = PROMPTS.find(x => x.id === promptId);
  if (!p) return;
  currentPrompt = p;

  document.getElementById('detail-breadcrumb').textContent = `Browse Library / ${p.category} / ${p.title}`;
  document.getElementById('detail-title').textContent = p.title;
  const catBadge = document.getElementById('detail-category-badge');
  catBadge.textContent = p.category;
  catBadge.className = `cat-badge cat-${p.category.toLowerCase()}`;
  document.getElementById('detail-tags').innerHTML = p.tags.map(t=>`<span class="tag">${t}</span>`).join('');
  document.getElementById('detail-prompt-text').textContent = p.text;
  document.getElementById('detail-notes').textContent = p.notes || 'No special usage notes for this prompt.';
  document.getElementById('info-category').textContent = p.category;
  document.getElementById('info-date').textContent = p.date;
  document.getElementById('info-uses').textContent = p.uses;

  const favBtn = document.getElementById('detail-fav-btn');
  favBtn.textContent = favoriteIds.has(p.id) ? '★ Unfavorite' : '♡ Favorite';

  // Variables
  const vars = [...p.text.matchAll(/\[([A-Z_ ]+)\]/g)].map(m => m[1]);
  const uniqueVars = [...new Set(vars)];
  document.getElementById('variables-list').innerHTML = uniqueVars.length
    ? uniqueVars.map(v => `<div class="var-item"><span class="var-name">[${v}]</span><span class="var-desc">Replace with your ${v.toLowerCase().replace(/_/g,' ')}</span></div>`).join('')
    : '<p style="font-size:0.8rem;color:var(--text-3)">No variables in this prompt.</p>';

  // Related
  const related = PROMPTS.filter(x => x.id !== p.id && (x.category === p.category || x.tags.some(t => p.tags.includes(t)))).slice(0,3);
  document.getElementById('related-list').innerHTML = related.map(r => `
    <div class="related-item" onclick="navigate('detail', ${r.id})">
      <span class="related-title">${r.title}</span>
      <span class="related-cat cat-badge cat-${r.category.toLowerCase()}" style="width:fit-content">${r.category}</span>
    </div>
  `).join('');
}

function copyDetailPrompt() {
  if (currentPrompt) copyText(currentPrompt.text);
}

function toggleFavorite() {
  if (!currentPrompt) return;
  toggleFavoriteById(currentPrompt.id);
  const favBtn = document.getElementById('detail-fav-btn');
  favBtn.textContent = favoriteIds.has(currentPrompt.id) ? '★ Unfavorite' : '♡ Favorite';
}

function toggleFavoriteById(id) {
  if (favoriteIds.has(id)) { favoriteIds.delete(id); showToast('Removed from favorites'); }
  else { favoriteIds.add(id); showToast('Added to favorites ★'); }
}

function sharePrompt() {
  showToast('Link copied to clipboard!');
}

/* ── CREATE ── */
function initCreate() {
  createTags = [];
  renderCreateTags();
  updatePreview();
  updateCharCount();
}

function addTag(e) {
  if (e.key !== 'Enter') return;
  const input = document.getElementById('tag-input');
  const val = input.value.trim();
  if (val && !createTags.includes(val) && createTags.length < 6) {
    createTags.push(val);
    renderCreateTags();
    updatePreview();
  }
  input.value = '';
}

function renderCreateTags() {
  document.getElementById('current-tags').innerHTML = createTags.map(t => `
    <span class="tag-removable">${t} <button class="tag-remove" onclick="removeTag('${t}')">×</button></span>
  `).join('');
}

function removeTag(tag) {
  createTags = createTags.filter(t => t !== tag);
  renderCreateTags();
  updatePreview();
}

function updatePreview() {
  const title    = document.getElementById('prompt-title-input')?.value || '';
  const category = document.getElementById('category-select')?.value || '';
  const body     = document.getElementById('prompt-body')?.value || '';

  document.getElementById('preview-title').textContent = title || 'Your prompt title…';
  document.getElementById('preview-text').textContent  = body.slice(0, 120) + (body.length > 120 ? '…' : '') || 'Your prompt will appear here…';

  const catEl = document.getElementById('preview-cat');
  catEl.textContent = category || 'Category';
  catEl.className   = `cat-badge cat-${(category||'').toLowerCase()}`;

  document.getElementById('preview-tags').innerHTML = createTags.map(t=>`<span class="tag">${t}</span>`).join('');

  // Variable tester
  const vars = [...body.matchAll(/\[([A-Z][A-Z0-9_ ]*)\]/g)].map(m=>m[1]);
  const uniqueVars = [...new Set(vars)];
  const testerFields = document.getElementById('tester-fields');
  const hint = document.getElementById('tester-hint');

  if (uniqueVars.length) {
    hint.style.display = 'none';
    testerFields.innerHTML = uniqueVars.map(v => `
      <div class="tester-field">
        <label class="tester-label">[${v}]</label>
        <input class="tester-input" data-var="${v}" placeholder="Enter ${v.toLowerCase().replace(/_/g,' ')}…" oninput="renderTested()" />
      </div>
    `).join('');
    renderTested();
  } else {
    hint.style.display = '';
    testerFields.innerHTML = '';
    document.getElementById('rendered-preview').classList.remove('visible');
  }
}

function renderTested() {
  const body = document.getElementById('prompt-body')?.value || '';
  let rendered = body;
  document.querySelectorAll('.tester-input').forEach(inp => {
    if (inp.value) rendered = rendered.replace(new RegExp(`\\[${inp.dataset.var}\\]`, 'g'), inp.value);
  });
  const el = document.getElementById('rendered-preview');
  el.textContent = rendered.slice(0, 300);
  el.classList.toggle('visible', rendered !== body && body.length > 0);
}

function updateCharCount() {
  const body  = document.getElementById('prompt-body');
  const count = document.getElementById('char-count');
  if (!body || !count) return;
  const len = body.value.length;
  count.textContent = `${len} / 2000`;
  count.className   = 'char-count' + (len > 1800 ? ' near-limit' : '') + (len >= 2000 ? ' at-limit' : '');
}

function insertVariable() {
  const ta = document.getElementById('prompt-body');
  const start = ta.selectionStart, end = ta.selectionEnd;
  const selected = ta.value.slice(start, end).toUpperCase().replace(/ /g,'_') || 'VARIABLE';
  const text = `[${selected}]`;
  ta.value = ta.value.slice(0, start) + text + ta.value.slice(end);
  ta.selectionStart = ta.selectionEnd = start + text.length;
  ta.focus();
  updatePreview(); updateCharCount();
}

function insertTemplate(type) {
  const ta = document.getElementById('prompt-body');
  const templates = {
    role: 'You are a [ROLE] with expertise in [DOMAIN].\n\nYour task is to [TASK DESCRIPTION].\n\n',
    cot:  'Think step by step.\n\nFirst, [STEP 1]\nThen, [STEP 2]\nFinally, [STEP 3]\n\n[MAIN TASK HERE]',
  };
  ta.value += (ta.value ? '\n' : '') + (templates[type] || '');
  ta.focus();
  updatePreview(); updateCharCount();
}

function setVisibility(v) {
  visibility = v;
  document.getElementById('vis-private').classList.toggle('active', v === 'private');
  document.getElementById('vis-public').classList.toggle('active', v === 'public');
}

function saveDraft() {
  showToast('Draft saved locally');
}

function publishPrompt() {
  const title    = document.getElementById('prompt-title-input').value.trim();
  const category = document.getElementById('category-select').value;
  const body     = document.getElementById('prompt-body').value.trim();
  if (!title)    { showToast('⚠️ Please add a title'); return; }
  if (!category) { showToast('⚠️ Please select a category'); return; }
  if (!body)     { showToast('⚠️ Please write your prompt'); return; }

  const newPrompt = {
    id: PROMPTS.length + 1,
    title, category, tags: [...createTags], text: body,
    featured: false, uses: 0, copies: 0,
    date: new Date().toLocaleDateString('en-US', {month:'short',day:'numeric',year:'numeric'}),
    notes: document.getElementById('usage-notes-input').value,
  };
  PROMPTS.unshift(newPrompt);
  showToast('✦ Prompt published!');
  setTimeout(() => navigate('browse'), 800);
}

/* ── GLOBAL SEARCH ── */
document.getElementById('global-search').addEventListener('input', function() {
  const q = this.value.toLowerCase().trim();
  if (!q) return;
  navigate('browse');
  currentFilter = 'All';
  const filtered = PROMPTS.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.text.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q))
  );
  const grid = document.getElementById('prompt-grid');
  if (grid) {
    grid.innerHTML = filtered.map(p => `
      <div class="prompt-card" onclick="navigate('detail', ${p.id})" tabindex="0" role="button">
        <div class="prompt-card-header">
          <span class="cat-badge cat-${p.category.toLowerCase()}">${p.category}</span>
          <button class="copy-icon-btn" onclick="event.stopPropagation(); copyText(${JSON.stringify(p.text)})" style="margin-left:auto">⎘</button>
        </div>
        <div class="prompt-card-title">${p.title}</div>
        <div class="prompt-card-preview">${p.text.slice(0,110).replace(/\n/g,' ')}…</div>
        <div class="prompt-card-tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      </div>
    `).join('') || '<div style="color:var(--text-3);padding:2rem;text-align:center">No prompts match your search.</div>';
    document.getElementById('browse-count').textContent = `${filtered.length} result${filtered.length !== 1 ? 's' : ''} for "${q}"`;
  }
});

/* ── NAV WIRING ── */
document.querySelectorAll('.nav-item').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    navigate(el.dataset.page);
  });
});

document.querySelectorAll('.filter-item').forEach(el => {
  el.addEventListener('click', () => renderBrowse(el.dataset.filter));
});

document.querySelectorAll('#category-row .cat-card').forEach(el => {
  el.addEventListener('click', () => { navigate('browse'); renderBrowse(el.dataset.filter); });
});

document.querySelectorAll('.sidebar-cat').forEach(el => {
  el.addEventListener('click', e => { e.preventDefault(); navigate('browse'); renderBrowse(el.dataset.filter); });
});

/* ── UTILITIES ── */
function copyText(text) {
  navigator.clipboard.writeText(text).then(() => showToast('⎘ Copied to clipboard!'));
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2500);
}

/* ── INIT ── */
renderHome();
navigate('home');
