// ============================================================
// STATE
// ============================================================
let state = {
  completedTasks: {},   // taskId -> true
  sessions: [],         // [{id, date, phase, topic, duration, mood, notes}]
  theme: 'dark',
  currentPage: 'dashboard',
  selectedMood: '🙂'
};

const LS_TASKS = 'mltracker-tasks';
const LS_SESSIONS = 'mltracker-sessions';
const LS_THEME = 'mltracker-theme';

// ============================================================
// INITIALIZATION
// ============================================================
function init() {
  loadState();
  applyTheme();
  setupNavigation();
  setupModal();
  setupMoodPicker();
  setupSidebarToggle();
  setupResourceFilters();
  
  // Expose toggle functions to global scope for HTML inline handlers
  window.togglePhase = togglePhase;
  window.switchTab = switchTab;
  window.toggleTask = toggleTask;

  renderAll();
}

function loadState() {
  // Load tasks from localStorage
  const tasks = localStorage.getItem(LS_TASKS);
  if (tasks) {
    state.completedTasks = JSON.parse(tasks);
  } else {
    state.completedTasks = {};
  }

  // Load sessions from localStorage
  const sessions = localStorage.getItem(LS_SESSIONS);
  if (sessions) {
    state.sessions = JSON.parse(sessions);
  } else {
    // Inject mock sessions if empty to make the charts look premium initially
    state.sessions = getMockSessions();
    saveState();
  }

  // Load theme
  const theme = localStorage.getItem(LS_THEME);
  if (theme) {
    state.theme = theme;
  } else {
    state.theme = 'dark';
  }
}

function saveState() {
  localStorage.setItem(LS_TASKS, JSON.stringify(state.completedTasks));
  localStorage.setItem(LS_SESSIONS, JSON.stringify(state.sessions));
  localStorage.setItem(LS_THEME, state.theme);
}

// Generate premium mock sessions if new user to immediately show streak/chart/heatmap value
function getMockSessions() {
  const mock = [];
  const today = new Date();
  const moods = ['🔥', '🙂', '😐', '🔥', '🙂'];
  const topics = [
    'NumPy array operations and broadcasting',
    'Pandas DataFrame cleaning & aggregation methods',
    'Data visualization with Matplotlib and Seaborn',
    'Linear algebra matrix multiplication & dot products',
    'Statistics correlation coefficient & hypothesis tests'
  ];

  // Generate 5 entries over the past 5 days
  for (let i = 4; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    mock.push({
      id: Date.now() - i * 86400000,
      date: dateStr,
      phase: 1,
      topic: topics[4 - i],
      duration: 45 + (i * 15), // 45m to 105m
      mood: moods[i],
      notes: 'Structured overview of topic completed. Did hands-on coding exercises.'
    });
  }
  return mock.reverse(); // Newest first
}

// ============================================================
// THEME
// ============================================================
function applyTheme() {
  document.body.classList.toggle('light-mode', state.theme === 'light');
  const icon = document.getElementById('theme-icon');
  const label = document.getElementById('theme-label');
  if (icon && label) {
    icon.textContent = state.theme === 'dark' ? '🌙' : '☀️';
    label.textContent = state.theme === 'dark' ? 'Dark Mode' : 'Light Mode';
  }
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  saveState();
}

// ============================================================
// NAVIGATION
// ============================================================
function setupNavigation() {
  // Navigation buttons
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.dataset.page;
      navigateTo(page);
    });
  });

  // Theme toggle button click listener
  const toggleBtn = document.getElementById('btn-theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleTheme);
  }
}

function navigateTo(page) {
  state.currentPage = page;
  
  // Nav highlight update
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const activeLink = document.querySelector(`[data-page="${page}"]`);
  if (activeLink) activeLink.classList.add('active');

  // Page container update
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const activePage = document.getElementById(`page-${page}`);
  if (activePage) activePage.classList.add('active');

  renderPage(page);
  closeSidebar();
}

// ============================================================
// SIDEBAR (MOBILE)
// ============================================================
function setupSidebarToggle() {
  const toggle = document.getElementById('sidebar-toggle');
  const backdrop = document.getElementById('sidebar-backdrop');
  
  if (toggle) toggle.addEventListener('click', toggleSidebar);
  if (backdrop) backdrop.addEventListener('click', closeSidebar);
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebar-backdrop').classList.toggle('active');
}

function closeSidebar() {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (sidebar) sidebar.classList.remove('open');
  if (backdrop) backdrop.classList.remove('active');
}

// ============================================================
// MODAL FOR LOGGING
// ============================================================
function setupModal() {
  const overlay = document.getElementById('modal-overlay');
  const btnDashboard = document.getElementById('btn-log-session');
  const btnStudy = document.getElementById('btn-log-study');
  const btnClose = document.getElementById('btn-modal-close');
  const form = document.getElementById('session-form');

  if (btnDashboard) btnDashboard.addEventListener('click', openModal);
  if (btnStudy) btnStudy.addEventListener('click', openModal);
  if (btnClose) btnClose.addEventListener('click', closeModal);
  
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  }

  if (form) {
    form.addEventListener('submit', handleSessionSubmit);
  }

  // Populates the phase dropdown selection menu
  const phaseSelect = document.getElementById('form-phase');
  if (phaseSelect && window.PHASES_DATA) {
    phaseSelect.innerHTML = '';
    window.PHASES_DATA.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = `Phase ${p.id} — ${p.title}`;
      phaseSelect.appendChild(opt);
    });
  }

  resetDateInput();
}

function resetDateInput() {
  const dateInput = document.getElementById('form-date');
  if (dateInput) {
    const today = new Date();
    // Offset local timezone date representation
    const offsetDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000);
    dateInput.value = offsetDate.toISOString().split('T')[0];
  }
}

function openModal() {
  document.getElementById('modal-overlay').classList.add('active');
  resetDateInput();
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('active');
  document.getElementById('session-form').reset();
  
  // Re-default selected mood to Happy (🙂)
  document.querySelectorAll('.mood-option').forEach(m => m.classList.remove('selected'));
  const defMood = document.getElementById('default-mood');
  if (defMood) defMood.classList.add('selected');
  state.selectedMood = '🙂';
}

function handleSessionSubmit(e) {
  e.preventDefault();
  
  const dateVal = document.getElementById('form-date').value;
  const durationVal = parseInt(document.getElementById('form-duration').value, 10);
  const phaseVal = parseInt(document.getElementById('form-phase').value, 10);
  const topicVal = document.getElementById('form-topic').value.trim();
  const notesVal = document.getElementById('form-notes').value.trim();

  if (!dateVal || isNaN(durationVal) || durationVal <= 0) {
    alert('Please provide a valid date and study duration.');
    return;
  }

  const newSession = {
    id: Date.now(),
    date: dateVal,
    phase: phaseVal,
    topic: topicVal || 'Study Session',
    duration: durationVal,
    mood: state.selectedMood,
    notes: notesVal
  };

  state.sessions.unshift(newSession);
  saveState();
  closeModal();
  renderAll();
}

// ============================================================
// MOOD PICKER
// ============================================================
function setupMoodPicker() {
  const options = document.querySelectorAll('.mood-option');
  options.forEach(btn => {
    btn.addEventListener('click', () => {
      options.forEach(o => o.classList.remove('selected'));
      btn.classList.add('selected');
      state.selectedMood = btn.dataset.mood;
    });
  });

  const defMood = document.getElementById('default-mood');
  if (defMood) {
    defMood.classList.add('selected');
    state.selectedMood = '🙂';
  }
}

// ============================================================
// RENDERING TRIGGERS
// ============================================================
function renderAll() {
  renderDashboard();
  renderRoadmap();
  renderStudyLog();
  renderResources();
}

function renderPage(page) {
  switch(page) {
    case 'dashboard':
      renderDashboard();
      break;
    case 'roadmap':
      renderRoadmap();
      break;
    case 'study-log':
      renderStudyLog();
      break;
    case 'resources':
      renderResources();
      break;
  }
}

// ============================================================
// DASHBOARD
// ============================================================
function renderDashboard() {
  if (!window.PHASES_DATA) return;

  const allTasks = getAllTasks();
  const completedCount = allTasks.filter(t => state.completedTasks[t.id]).length;
  const totalCount = allTasks.length;
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Overall progress fill
  const progressFill = document.getElementById('overall-progress-fill');
  const progressText = document.getElementById('overall-progress-text');
  if (progressFill) progressFill.style.width = pct + '%';
  if (progressText) progressText.textContent = pct + '%';

  // Stats Card data
  const totalMinutes = state.sessions.reduce((acc, s) => acc + (s.duration || 0), 0);
  const hoursElement = document.getElementById('stat-hours');
  const tasksElement = document.getElementById('stat-tasks');
  const phaseElement = document.getElementById('stat-phase');

  if (hoursElement) hoursElement.textContent = (totalMinutes / 60).toFixed(1);
  if (tasksElement) tasksElement.textContent = `${completedCount}/${totalCount}`;
  if (phaseElement) phaseElement.textContent = `Phase ${getCurrentPhase()}`;

  // Current Focus Info
  const focus = getNextIncompleteTask();
  const focusPhase = document.getElementById('focus-phase');
  const focusTask = document.getElementById('focus-task');

  if (focus) {
    if (focusPhase) focusPhase.textContent = `Phase ${focus.phaseId} — ${focus.phaseTitle}`;
    if (focusTask) focusTask.textContent = focus.label;
  } else {
    if (focusPhase) focusPhase.textContent = 'Learning path completed!';
    if (focusTask) focusTask.innerHTML = '🎉 Congratulations! You have finished every task in all phases.';
  }

  // Streak calculation & render
  const streakElement = document.getElementById('streak-count');
  if (streakElement) streakElement.textContent = calculateStreak();

  // Load Recent Activity
  renderRecentActivity();
}

function getAllTasks() {
  if (!window.PHASES_DATA) return [];
  const tasks = [];
  window.PHASES_DATA.forEach(phase => {
    phase.tasks.forEach(task => {
      tasks.push({ ...task, phaseId: phase.id, phaseTitle: phase.title });
    });
  });
  return tasks;
}

function getCurrentPhase() {
  if (!window.PHASES_DATA) return 1;
  for (const phase of window.PHASES_DATA) {
    const incomplete = phase.tasks.some(t => !state.completedTasks[t.id]);
    if (incomplete) return phase.id;
  }
  return 5;
}

function getNextIncompleteTask() {
  if (!window.PHASES_DATA) return null;
  for (const phase of window.PHASES_DATA) {
    for (const task of phase.tasks) {
      if (!state.completedTasks[task.id]) {
        return { ...task, phaseId: phase.id, phaseTitle: phase.title };
      }
    }
  }
  return null;
}

function calculateStreak() {
  if (state.sessions.length === 0) return 0;
  
  // Extract all unique dates from sessions and sort descending
  const dates = [...new Set(state.sessions.map(s => s.date))].sort().reverse();
  
  // Format dates for comparison
  const today = new Date().toISOString().split('T')[0];
  const yesterdayObj = new Date();
  yesterdayObj.setDate(yesterdayObj.getDate() - 1);
  const yesterday = yesterdayObj.toISOString().split('T')[0];

  // If the last session is not today and not yesterday, the streak is broken
  if (dates[0] !== today && dates[0] !== yesterday) return 0;

  let streak = 1;
  let currentDate = new Date(dates[0]);

  for (let i = 1; i < dates.length; i++) {
    const prevDate = new Date(dates[i]);
    const diffTime = Math.abs(currentDate - prevDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      streak++;
      currentDate = prevDate;
    } else if (diffDays > 1) {
      break;
    }
  }
  return streak;
}

function renderRecentActivity() {
  const container = document.getElementById('recent-activity');
  if (!container) return;

  const recent = state.sessions.slice(0, 5);
  if (recent.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📝</div>
        <div class="empty-state-text">No study sessions logged yet. Tap the button above to log your first daily focus study session.</div>
      </div>`;
    return;
  }

  container.innerHTML = recent.map(s => {
    const phase = window.PHASES_DATA ? window.PHASES_DATA.find(p => p.id === s.phase) : null;
    const phaseName = phase ? phase.title : `Phase ${s.phase}`;
    return `
      <div class="activity-item">
        <div class="activity-dot"></div>
        <div class="activity-info">
          <div class="activity-title">
            ${s.mood} Studied <strong>${phaseName}</strong> &middot; <span>${escapeHtml(s.topic)}</span>
          </div>
          <div class="activity-meta">
            ${formatDate(s.date)} &bull; ${s.duration} minutes ${s.notes ? `&bull; "${escapeHtml(s.notes)}"` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ============================================================
// ROADMAP RENDERING
// ============================================================
function renderRoadmap() {
  const container = document.getElementById('roadmap-phases');
  if (!container || !window.PHASES_DATA) return;

  container.innerHTML = window.PHASES_DATA.map(phase => {
    const done = phase.tasks.filter(t => state.completedTasks[t.id]).length;
    const total = phase.tasks.length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    
    return `
      <div class="phase-card" id="phase-${phase.id}">
        <!-- Header area for folding toggle -->
        <div class="phase-header" onclick="togglePhase(${phase.id})">
          <div class="phase-number">${phase.icon}</div>
          <div class="phase-info">
            <div class="phase-title">Phase ${phase.id}: ${phase.title}</div>
            <div class="phase-duration">Estimated: ${phase.duration} &bull; ${done}/${total} tasks complete</div>
          </div>
          <button class="phase-toggle-btn" id="toggle-btn-${phase.id}">▼</button>
        </div>

        <!-- Inline progress slider -->
        <div class="phase-progress">
          <div class="phase-progress-info">
            <span>${pct}% Complete</span>
            <span>${done}/${total} Completed</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${pct}%"></div>
          </div>
        </div>

        <!-- Collapsible Content panel -->
        <div class="phase-content" id="content-${phase.id}">
          <div class="phase-tabs">
            <button class="tab-btn active" id="tab-btn-tasks-${phase.id}" onclick="switchTab(${phase.id}, 'tasks')">Tasks</button>
            <button class="tab-btn" id="tab-btn-resources-${phase.id}" onclick="switchTab(${phase.id}, 'resources')">YouTube Resources</button>
            <button class="tab-btn" id="tab-btn-project-${phase.id}" onclick="switchTab(${phase.id}, 'project')">Industry Project</button>
          </div>

          <!-- Tab Pane 1: Tasks -->
          <div class="tab-pane active" id="tasks-${phase.id}">
            <div class="task-list">
              ${phase.tasks.map(task => `
                <label class="task-item">
                  <input type="checkbox" class="task-checkbox" 
                    data-task-id="${task.id}" 
                    ${state.completedTasks[task.id] ? 'checked' : ''} 
                    onchange="toggleTask('${task.id}', ${phase.id})">
                  <span class="task-label ${state.completedTasks[task.id] ? 'completed' : ''}">${escapeHtml(task.label)}</span>
                </label>
              `).join('')}
            </div>
          </div>

          <!-- Tab Pane 2: Resources -->
          <div class="tab-pane" id="resources-${phase.id}">
            <div class="resource-grid">
              ${phase.resources.map(r => `
                <div class="resource-card">
                  <div class="resource-card-header">
                    <span class="resource-name">${escapeHtml(r.name)}</span>
                    <span class="resource-tag tag-${r.tag.toLowerCase()}">${r.tag}</span>
                  </div>
                  <div class="resource-description">${escapeHtml(r.description)}</div>
                  <a href="${r.url}" target="_blank" rel="noopener" class="resource-link">
                    Watch on YouTube &rarr;
                  </a>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Tab Pane 3: Industry Project -->
          <div class="tab-pane" id="project-${phase.id}">
            <div class="card focus-card" style="margin-bottom: 0; border-left-color: var(--success) !important;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 8px;">
                <h3 style="font-size: 1.15rem; font-weight: 700; color: var(--text-primary); margin: 0;">🛠️ Project: ${escapeHtml(phase.project.title)}</h3>
                <span class="resource-tag tag-course" style="font-size: 0.75rem;">${phase.project.difficulty}</span>
              </div>
              
              <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.9rem; color: var(--text-secondary); line-height: 1.6;">
                <div><strong>🎯 Objective:</strong> ${escapeHtml(phase.project.objective)}</div>
                <div><strong>✨ Features &amp; Requirements:</strong> ${escapeHtml(phase.project.features)}</div>
                <div><strong>💻 Tech Stack:</strong> <code style="background: var(--accent-glow); color: var(--accent-hover); padding: 3px 8px; border-radius: 6px; font-size: 0.825rem; font-family: monospace;">${escapeHtml(phase.project.techStack)}</code></div>
                <div><strong>📚 Skills Covered:</strong> ${escapeHtml(phase.project.skillsCovered)}</div>
                <div><strong>📦 Expected Outcome:</strong> ${escapeHtml(phase.project.expectedOutcome)}</div>
                <div><strong>💎 GitHub Portfolio Value:</strong> ${escapeHtml(phase.project.portfolioValue)}</div>
                <div>
                  <strong>📊 Suggested Dataset:</strong> 
                  ${phase.project.datasetUrl ? `<a href="${phase.project.datasetUrl}" target="_blank" rel="noopener" style="color: var(--accent); text-decoration: underline; font-weight: 500;">${escapeHtml(phase.project.dataset)} &nearr;</a>` : `${escapeHtml(phase.project.dataset)}`}
                </div>
                ${phase.project.deployment ? `<div><strong>🚀 Deployment Suggestion:</strong> ${escapeHtml(phase.project.deployment)}</div>` : ''}
              </div>
            </div>
          </div>

          <!-- Callout footer tip -->
          <div class="phase-tip">
            <strong>💡 Advisor Pro-Tip:</strong> ${phase.tip}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function togglePhase(phaseId) {
  const content = document.getElementById(`content-${phaseId}`);
  const btn = document.getElementById(`toggle-btn-${phaseId}`);
  if (content && btn) {
    content.classList.toggle('open');
    btn.classList.toggle('open');
  }
}

function switchTab(phaseId, tab) {
  const tabTasks = document.getElementById(`tab-btn-tasks-${phaseId}`);
  const tabResources = document.getElementById(`tab-btn-resources-${phaseId}`);
  const tabProject = document.getElementById(`tab-btn-project-${phaseId}`);
  
  const paneTasks = document.getElementById(`tasks-${phaseId}`);
  const paneResources = document.getElementById(`resources-${phaseId}`);
  const paneProject = document.getElementById(`project-${phaseId}`);

  if (tabTasks) tabTasks.classList.toggle('active', tab === 'tasks');
  if (tabResources) tabResources.classList.toggle('active', tab === 'resources');
  if (tabProject) tabProject.classList.toggle('active', tab === 'project');

  if (paneTasks) paneTasks.classList.toggle('active', tab === 'tasks');
  if (paneResources) paneResources.classList.toggle('active', tab === 'resources');
  if (paneProject) paneProject.classList.toggle('active', tab === 'project');
}

function toggleTask(taskId, phaseId) {
  if (state.completedTasks[taskId]) {
    delete state.completedTasks[taskId];
  } else {
    state.completedTasks[taskId] = true;
  }
  saveState();

  // Find check label in DOM and apply complete formatting
  const checkbox = document.querySelector(`[data-task-id="${taskId}"]`);
  if (checkbox) {
    const label = checkbox.nextElementSibling;
    if (label) label.classList.toggle('completed', state.completedTasks[taskId]);
  }

  // Recalculate specific Phase Card progress
  if (window.PHASES_DATA) {
    const phase = window.PHASES_DATA.find(p => p.id === phaseId);
    if (phase) {
      const done = phase.tasks.filter(t => state.completedTasks[t.id]).length;
      const total = phase.tasks.length;
      const pct = Math.round((done / total) * 100);

      const phaseCard = document.getElementById(`phase-${phaseId}`);
      if (phaseCard) {
        const fill = phaseCard.querySelector('.progress-fill');
        const info = phaseCard.querySelector('.phase-progress-info');
        const dur = phaseCard.querySelector('.phase-duration');

        if (fill) fill.style.width = pct + '%';
        if (info) info.innerHTML = `<span>${pct}% Complete</span><span>${done}/${total} Completed</span>`;
        if (dur) dur.textContent = `Estimated: ${phase.duration} &bull; ${done}/${total} tasks complete`;
      }

      // 100% Phase complete confetti trigger
      if (pct === 100) {
        launchConfetti();
      }
    }
  }

  renderDashboard();
}

// ============================================================
// STUDY LOG PAGE RENDERING
// ============================================================
function renderStudyLog() {
  renderLogEntries();
  renderWeeklyChart();
  renderHeatmap();
}

function renderLogEntries() {
  const tbody = document.getElementById('log-entries');
  if (!tbody) return;

  if (state.sessions.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align:center; color:var(--text-muted); padding: 48px;">
          <div class="empty-state">
            <div style="font-size:2rem; margin-bottom: 8px;">📊</div>
            <div>No logged sessions in history. Log your study time to unlock the weekly chart and contribution heatmap!</div>
          </div>
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = state.sessions.map(s => {
    const phase = window.PHASES_DATA ? window.PHASES_DATA.find(p => p.id === s.phase) : null;
    const phaseText = phase ? `Phase ${s.phase}: ${phase.title.split(' ')[0]}` : `Phase ${s.phase}`;
    return `
      <tr>
        <td style="font-weight: 500;">${formatDate(s.date)}</td>
        <td><span class="resource-tag tag-channel" style="font-size: 0.75rem;">${phaseText}</span></td>
        <td style="font-weight: 500;">${escapeHtml(s.topic)}</td>
        <td><strong style="color: var(--accent);">${s.duration} mins</strong></td>
        <td class="log-mood">${s.mood}</td>
        <td class="log-notes" title="${escapeHtml(s.notes || '')}">${escapeHtml(s.notes || '—')}</td>
      </tr>
    `;
  }).join('');
}

function renderWeeklyChart() {
  const container = document.getElementById('weekly-chart');
  if (!container) return;

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  const weekData = [];

  // Generate date array for the last 7 calendar days
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    
    // Sum study duration on this date
    const mins = state.sessions
      .filter(s => s.date === dateStr)
      .reduce((sum, s) => sum + (s.duration || 0), 0);
      
    weekData.push({
      day: daysOfWeek[d.getDay()],
      mins: mins,
      date: dateStr
    });
  }

  const maxMins = Math.max(...weekData.map(d => d.mins), 30); // scale target at min 30m

  container.innerHTML = weekData.map(d => {
    const height = d.mins > 0 ? Math.max((d.mins / maxMins) * 100, 5) : 0;
    return `
      <div class="chart-bar-wrapper">
        <div class="chart-bar-value">${d.mins > 0 ? d.mins + 'm' : ''}</div>
        <div class="chart-bar" style="height: ${height}%" title="${formatDate(d.date)}: ${d.mins} minutes studied"></div>
        <div class="chart-bar-label">${d.day}</div>
      </div>
    `;
  }).join('');
}

function renderHeatmap() {
  const grid = document.getElementById('heatmap-grid');
  const monthsEl = document.getElementById('heatmap-months');
  const daysEl = document.getElementById('heatmap-days');

  if (!grid || !monthsEl || !daysEl) return;

  // Clear previous values
  grid.innerHTML = '';
  monthsEl.innerHTML = '';
  daysEl.innerHTML = '';

  const today = new Date();
  
  // Maps dateStr -> total study duration minutes
  const dateMap = {};
  state.sessions.forEach(s => {
    dateMap[s.date] = (dateMap[s.date] || 0) + s.duration;
  });

  // Calculate grid range: 90 days ago, snap to previous Sunday
  const startDate = new Date();
  startDate.setDate(today.getDate() - 90);
  const dayShift = startDate.getDay(); // 0 is Sun, 1 is Mon, etc.
  startDate.setDate(startDate.getDate() - dayShift); // Shift back to Sunday

  const cells = [];
  const monthsDisplayed = [];
  const currentDate = new Date(startDate);
  
  let currentMonthStr = '';

  while (currentDate <= today) {
    const dateStr = currentDate.toISOString().split('T')[0];
    const mins = dateMap[dateStr] || 0;
    
    // Choose activity shading level based on minutes studied
    let level = 0;
    if (mins > 0 && mins <= 30) level = 1;
    else if (mins > 30 && mins <= 60) level = 2;
    else if (mins > 60 && mins <= 120) level = 3;
    else if (mins > 120) level = 4;

    cells.push(`
      <div class="heatmap-cell level-${level}" 
        title="${formatDate(dateStr)}: ${mins} mins studied" 
        data-date="${dateStr}">
      </div>
    `);

    // Track month labels (render at the beginning of each month)
    if (currentDate.getDate() === 1 || currentMonthStr === '') {
      const mName = currentDate.toLocaleString('default', { month: 'short' });
      if (monthsDisplayed.length === 0 || monthsDisplayed[monthsDisplayed.length - 1].name !== mName) {
        monthsDisplayed.push({ name: mName, index: cells.length - 1 });
      }
    }
    
    currentMonthStr = currentDate.toLocaleString('default', { month: 'short' });
    currentDate.setDate(currentDate.getDate() + 1);
  }

  // Render month labels alignment
  let monthHtml = '';
  monthsDisplayed.forEach(m => {
    monthHtml += `<span style="font-weight:600;">${m.name}</span>`;
  });
  monthsEl.innerHTML = monthHtml;

  // Render Day label indices
  daysEl.innerHTML = `
    <span>Sun</span>
    <span>Mon</span>
    <span>Tue</span>
    <span>Wed</span>
    <span>Thu</span>
    <span>Fri</span>
    <span>Sat</span>
  `;

  grid.innerHTML = cells.join('');
}

// ============================================================
// RESOURCES GRID WITH LIVE FILTERS
// ============================================================
function renderResources() {
  const grid = document.getElementById('resources-grid');
  if (!grid) return;

  const allResources = [];
  if (window.PHASES_DATA) {
    window.PHASES_DATA.forEach(phase => {
      phase.resources.forEach(res => {
        allResources.push({
          ...res,
          phaseId: phase.id,
          phaseTitle: phase.title
        });
      });
    });
  }

  // Filter resources based on user queries
  const searchQuery = (document.getElementById('search-resources')?.value || '').toLowerCase();
  const phaseFilter = document.getElementById('filter-phase')?.value || 'all';
  const tagFilter = document.getElementById('filter-tag')?.value || 'all';

  const filtered = allResources.filter(r => {
    const matchesSearch = !searchQuery || 
                          r.name.toLowerCase().includes(searchQuery) || 
                          r.description.toLowerCase().includes(searchQuery);
                          
    const matchesPhase = phaseFilter === 'all' || r.phaseId === parseInt(phaseFilter, 10);
    const matchesTag = tagFilter === 'all' || r.tag === tagFilter;

    return matchesSearch && matchesPhase && matchesTag;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 48px; color: var(--text-muted);">
        <div style="font-size: 2.5rem; margin-bottom: 12px;">🔍</div>
        <div>No learning resources matched your filters. Adjust search query or dropdowns.</div>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(r => `
    <div class="resource-card">
      <div class="resource-card-header">
        <span class="resource-name">${escapeHtml(r.name)}</span>
        <span class="resource-tag tag-${r.tag.toLowerCase()}">${r.tag}</span>
      </div>
      <div class="resource-description">${escapeHtml(r.description)}</div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto; padding-top:12px;">
        <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: 500;">
          Phase ${r.phaseId}: ${r.phaseTitle.split(' ')[0]}
        </span>
        <a href="${r.url}" target="_blank" rel="noopener" class="resource-link">
          Watch &rarr;
        </a>
      </div>
    </div>
  `).join('');
}

function setupResourceFilters() {
  const search = document.getElementById('search-resources');
  const phase = document.getElementById('filter-phase');
  const tag = document.getElementById('filter-tag');

  if (search) search.addEventListener('input', renderResources);
  if (phase) phase.addEventListener('change', renderResources);
  if (tag) tag.addEventListener('change', renderResources);
}

// ============================================================
// PREMIUM CANVAS CONFETTI EFFECT
// ============================================================
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.display = 'block';

  const particles = [];
  const colors = ['#6366F1', '#818CF8', '#10B981', '#F59E0B', '#EF4444', '#EC4899', '#8B5CF6'];

  // Instantiate particles randomly above the viewport boundary
  for (let i = 0; i < 150; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 10 + 6,
      h: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4,
      vy: Math.random() * 3 + 2,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 8,
      opacity: 1
    });
  }

  let elapsedTicks = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let activeParticles = false;

    particles.forEach(p => {
      if (p.opacity <= 0) return;
      activeParticles = true;

      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04; // gravity drift acceleration
      p.rotation += p.rotationSpeed;

      // Slow fade-out after some time
      if (elapsedTicks > 80) {
        p.opacity -= 0.015;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = Math.max(p.opacity, 0);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    elapsedTicks++;

    if (activeParticles) {
      requestAnimationFrame(animate);
    } else {
      canvas.style.display = 'none';
    }
  }

  animate();
}

// Adjust Canvas boundary automatically if window resizing during celebration
window.addEventListener('resize', () => {
  const canvas = document.getElementById('confetti-canvas');
  if (canvas && canvas.style.display === 'block') {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
});

// ============================================================
// CORE UTILITY FUNCTIONS
// ============================================================
function escapeHtml(text) {
  if (!text) return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  // Parse date explicitly preventing local/UTC time boundary shift
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Start application setup on DOM content layout load
document.addEventListener('DOMContentLoaded', init);
