/* ============================================
   JUILLIARD ACADEMY - SETTINGS.JS
   Settings Module
   ============================================ */

function renderSettings() {
  const content = document.getElementById('page-content');
  if (!content) return;

  const settings = Storage.get(Storage.KEYS.SETTINGS, {});

  content.innerHTML = `
    <div class="page-header">
      <h1>Settings</h1>
      <p>Manage school settings and preferences.</p>
    </div>

    <div class="settings-section">
      <div class="settings-section-header"><h3>School Information</h3></div>
      <div class="settings-section-body">
        <form id="school-settings-form">
          <div class="settings-form-grid">
            <div class="form-group full-width">
              <label class="form-label">School Name</label>
              <input type="text" name="schoolName" class="form-input" value="${Utils.escapeHtml(settings.schoolName || 'Juilliard Academy')}">
            </div>
            <div class="form-group full-width">
              <label class="form-label">Motto</label>
              <input type="text" name="motto" class="form-input" value="${Utils.escapeHtml(settings.motto || 'EXPLORE • DISCOVER • SPARKLE')}">
            </div>
            <div class="form-group">
              <label class="form-label">Address</label>
              <input type="text" name="address" class="form-input" value="${Utils.escapeHtml(settings.address || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">Phone</label>
              <input type="text" name="phone" class="form-input" value="${Utils.escapeHtml(settings.phone || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" name="email" class="form-input" value="${Utils.escapeHtml(settings.email || '')}">
            </div>
            <div class="form-group">
              <label class="form-label">Website</label>
              <input type="text" name="website" class="form-input" value="${Utils.escapeHtml(settings.website || '')}">
            </div>
          </div>
          <button type="submit" class="btn btn-primary mt-3">Save School Settings</button>
        </form>
      </div>
    </div>

    <div class="settings-section">
      <div class="settings-section-header"><h3>Academic Settings</h3></div>
      <div class="settings-section-body">
        <form id="academic-settings-form">
          <div class="settings-form-grid">
            <div class="form-group">
              <label class="form-label">Academic Year</label>
              <input type="text" name="academicYear" class="form-input" value="${Utils.escapeHtml(settings.academicYear || '2026/2027')}">
            </div>
            <div class="form-group">
              <label class="form-label">Current Term</label>
              <select name="currentTerm" class="form-select">
                ${['Term 1', 'Term 2', 'Term 3'].map(t => `<option value="${t}" ${settings.currentTerm === t ? 'selected' : ''}>${t}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Attendance Threshold (%)</label>
              <input type="number" name="attendanceThreshold" class="form-input" value="${settings.attendanceThreshold || 75}" min="0" max="100">
            </div>
          </div>
          <button type="submit" class="btn btn-primary mt-3">Save Academic Settings</button>
        </form>
      </div>
    </div>

    <div class="settings-section">
      <div class="settings-section-header"><h3>Grading Scale</h3></div>
      <div class="settings-section-body">
        <div id="grading-scale-editor">
          ${(settings.gradingScale || []).map((g, i) => `
            <div class="grade-scale-row">
              <div class="grade-letter">${g.grade}</div>
              <div class="grade-range">
                <input type="number" value="${g.min}" data-index="${i}" data-field="min" class="grade-min-input" min="0" max="100">
                <span>to</span>
                <input type="number" value="${g.max}" data-index="${i}" data-field="max" class="grade-max-input" min="0" max="100">
              </div>
              <div class="grade-remark">
                <input type="text" value="${Utils.escapeHtml(g.remark || '')}" data-index="${i}" data-field="remark" class="form-input grade-remark-input">
              </div>
            </div>
          `).join('')}
        </div>
        <button class="btn btn-primary mt-3" onclick="saveGradingScale()">Save Grading Scale</button>
      </div>
    </div>

    <div class="settings-section">
      <div class="settings-section-header"><h3>Finance Settings</h3></div>
      <div class="settings-section-body">
        <form id="finance-settings-form">
          <div class="settings-form-grid">
            <div class="form-group">
              <label class="form-label">Currency Symbol</label>
              <input type="text" name="currencySymbol" class="form-input" value="${Utils.escapeHtml(settings.currencySymbol || '₦')}">
            </div>
            <div class="form-group">
              <label class="form-label">Currency Code</label>
              <input type="text" name="currencyCode" class="form-input" value="${Utils.escapeHtml(settings.currencyCode || 'NGN')}">
            </div>
          </div>
          <button type="submit" class="btn btn-primary mt-3">Save Finance Settings</button>
        </form>
      </div>
    </div>

    <div class="settings-section">
      <div class="settings-section-header"><h3>Appearance</h3></div>
      <div class="settings-section-body">
        <div class="settings-form-grid">
          <div class="form-group">
            <label class="form-label">Theme</label>
            <select id="theme-select" class="form-select" onchange="changeTheme(this.value)">
              <option value="light" ${settings.theme === 'light' ? 'selected' : ''}>Light</option>
              <option value="dark" ${settings.theme === 'dark' ? 'selected' : ''}>Dark</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <div class="settings-section">
      <div class="settings-section-header"><h3>Data Management</h3></div>
      <div class="settings-section-body">
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <button class="btn btn-secondary" onclick="resetDemoData()">🔄 Reset Demo Data</button>
          <button class="btn btn-danger" onclick="clearAllData()">🗑 Clear All Data</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('school-settings-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    saveSettings('school', new FormData(e.target));
  });

  document.getElementById('academic-settings-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    saveSettings('academic', new FormData(e.target));
  });

  document.getElementById('finance-settings-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    saveSettings('finance', new FormData(e.target));
  });
}

function saveSettings(type, formData) {
  const settings = Storage.get(Storage.KEYS.SETTINGS, {});
  const data = Object.fromEntries(formData);
  Object.assign(settings, data);
  Storage.set(Storage.KEYS.SETTINGS, settings);
  showToast('Settings saved successfully.', 'success');
}

function saveGradingScale() {
  const rows = document.querySelectorAll('.grade-scale-row');
  const scale = [];
  rows.forEach(row => {
    const min = parseInt(row.querySelector('.grade-min-input')?.value) || 0;
    const max = parseInt(row.querySelector('.grade-max-input')?.value) || 100;
    const remark = row.querySelector('.grade-remark-input')?.value || '';
    scale.push({ min, max, grade: row.querySelector('.grade-letter')?.textContent || 'F', remark });
  });

  const settings = Storage.get(Storage.KEYS.SETTINGS, {});
  settings.gradingScale = scale;
  Storage.set(Storage.KEYS.SETTINGS, settings);
  showToast('Grading scale saved successfully.', 'success');
}

function changeTheme(theme) {
  document.body.setAttribute('data-theme', theme);
  Storage.set(Storage.KEYS.THEME, theme);
  const settings = Storage.get(Storage.KEYS.SETTINGS, {});
  settings.theme = theme;
  Storage.set(Storage.KEYS.SETTINGS, settings);
}

function resetDemoData() {
  UI.showConfirm(
    'Reset Demo Data?',
    'The system will return to its original demonstration state. All current changes will be lost.',
    () => {
      Object.values(Storage.KEYS).forEach(key => {
        if (key !== Storage.KEYS.CURRENT_USER && key !== Storage.KEYS.THEME) {
          Storage.remove(key);
        }
      });
      Data.seed();
      showToast('Demo data reset successfully.', 'success');
      Router.navigate('dashboard');
    },
    'Reset Demo Data',
    true
  );
}

function clearAllData() {
  UI.showConfirm(
    'Clear All Local Data?',
    'This will permanently remove all application data stored in this browser, including demo data. This action cannot be undone.',
    () => {
      Storage.clear();
      showToast('All local data cleared. Please refresh.', 'info');
      setTimeout(() => location.reload(), 1000);
    },
    'Clear All Data',
    true
  );
}
