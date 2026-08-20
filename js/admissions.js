/* ============================================
   JUILLIARD ACADEMY - ADMISSIONS.JS
   Admissions Management Module
   ============================================ */

function renderAdmissions() {
  const content = document.getElementById('page-content');
  if (!content) return;

  const admissions = Storage.get(Storage.KEYS.ADMISSIONS, []);

  content.innerHTML = `
    <div class="page-header">
      <h1>Admissions</h1>
      <p>Manage student applications and admissions.</p>
    </div>

    <div class="page-actions">
      <button class="btn btn-primary" onclick="showAddAdmissionModal()">➕ New Application</button>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-info"><h4>Applications</h4><div class="stat-value">${admissions.filter(a => a.status === 'Applied').length}</div></div>
        <div class="stat-icon blue">📥</div>
      </div>
      <div class="stat-card">
        <div class="stat-info"><h4>Under Review</h4><div class="stat-value">${admissions.filter(a => a.status === 'Under Review').length}</div></div>
        <div class="stat-icon yellow">🔍</div>
      </div>
      <div class="stat-card">
        <div class="stat-info"><h4>Accepted</h4><div class="stat-value">${admissions.filter(a => a.status === 'Accepted').length}</div></div>
        <div class="stat-icon green">✅</div>
      </div>
      <div class="stat-card">
        <div class="stat-info"><h4>Rejected</h4><div class="stat-value">${admissions.filter(a => a.status === 'Rejected').length}</div></div>
        <div class="stat-icon red">❌</div>
      </div>
    </div>

    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Applicant</th>
            <th>Date of Birth</th>
            <th>Desired Class</th>
            <th>Parent Contact</th>
            <th>Applied Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${admissions.map(a => `
            <tr>
              <td><strong>${Utils.escapeHtml(a.firstName + ' ' + a.lastName)}</strong></td>
              <td>${Utils.formatDate(a.dateOfBirth)}</td>
              <td>${a.desiredClass}</td>
              <td>${Utils.escapeHtml(a.parentPhone || '-')}</td>
              <td>${Utils.formatDate(a.appliedDate)}</td>
              <td><span class="badge ${a.status === 'Accepted' ? 'badge-success' : a.status === 'Rejected' ? 'badge-danger' : a.status === 'Under Review' ? 'badge-warning' : 'badge-info'}">${a.status}</span></td>
              <td>
                <select onchange="updateAdmissionStatus('${a.id}', this.value)" class="form-select" style="padding: 6px; font-size: 12px;">
                  ${['Applied', 'Under Review', 'Accepted', 'Rejected', 'Enrolled'].map(s => `<option value="${s}" ${a.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                </select>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function updateAdmissionStatus(admissionId, status) {
  const admissions = Storage.get(Storage.KEYS.ADMISSIONS, []);
  const index = admissions.findIndex(a => a.id === admissionId);
  if (index !== -1) {
    admissions[index].status = status;
    Storage.set(Storage.KEYS.ADMISSIONS, admissions);
    showToast('Admission status updated.', 'success');
  }
}

function showAddAdmissionModal() {
  const body = `
    <form id="add-admission-form">
      <div class="settings-form-grid">
        <div class="form-group">
          <label class="form-label">First Name <span class="required">*</span></label>
          <input type="text" name="firstName" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Last Name <span class="required">*</span></label>
          <input type="text" name="lastName" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Date of Birth</label>
          <input type="date" name="dateOfBirth" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Gender</label>
          <select name="gender" class="form-select">
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Desired Class</label>
          <select name="desiredClass" class="form-select">
            ${Storage.get(Storage.KEYS.CLASSES, []).map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Parent Name</label>
          <input type="text" name="parentName" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Parent Phone</label>
          <input type="text" name="parentPhone" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Parent Email</label>
          <input type="email" name="parentEmail" class="form-input">
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveAdmission()">Submit Application</button>
  `;

  UI.showModal('New Application', body, footer);
}

function saveAdmission() {
  const form = document.getElementById('add-admission-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  if (!data.firstName || !data.lastName) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const admissions = Storage.get(Storage.KEYS.ADMISSIONS, []);
  admissions.push({
    id: Utils.generateId('ADM'),
    ...data,
    previousSchool: '',
    status: 'Applied',
    appliedDate: new Date().toISOString().split('T')[0]
  });

  Storage.set(Storage.KEYS.ADMISSIONS, admissions);
  UI.closeModal();
  showToast('Application submitted successfully.', 'success');
  renderAdmissions();
}
