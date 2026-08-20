/* ============================================
   JUILLIARD ACADEMY - ASSIGNMENTS.JS
   Assignment Management Module
   ============================================ */

function renderAssignments() {
  const content = document.getElementById('page-content');
  if (!content) return;

  const assignments = Storage.get(Storage.KEYS.ASSIGNMENTS, []);

  content.innerHTML = `
    <div class="page-header">
      <h1>Assignments</h1>
      <p>Manage and track student assignments.</p>
    </div>

    <div class="page-actions">
      <button class="btn btn-primary" onclick="showAddAssignmentModal()">➕ Create Assignment</button>
    </div>

    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Subject</th>
            <th>Class</th>
            <th>Due Date</th>
            <th>Max Score</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${assignments.map(a => `
            <tr>
              <td><strong>${Utils.escapeHtml(a.title)}</strong></td>
              <td>${getSubjectName(a.subjectId)}</td>
              <td>${a.classId}</td>
              <td>${Utils.formatDate(a.dueDate)}</td>
              <td>${a.maxScore}</td>
              <td><span class="badge ${a.status === 'Pending' ? 'badge-warning' : a.status === 'Graded' ? 'badge-success' : 'badge-info'}">${a.status}</span></td>
              <td>
                <button class="btn btn-sm btn-secondary" onclick="showEditAssignmentModal('${a.id}')">Edit</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function showAddAssignmentModal() {
  const classes = Storage.get(Storage.KEYS.CLASSES, []);
  const subjects = Storage.get(Storage.KEYS.SUBJECTS, []);

  const body = `
    <form id="add-assignment-form">
      <div class="settings-form-grid">
        <div class="form-group full-width">
          <label class="form-label">Title <span class="required">*</span></label>
          <input type="text" name="title" class="form-input" required>
        </div>
        <div class="form-group full-width">
          <label class="form-label">Description</label>
          <textarea name="description" class="form-textarea"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Subject <span class="required">*</span></label>
          <select name="subjectId" class="form-select" required>
            <option value="">Select Subject</option>
            ${subjects.map(s => `<option value="${s.id}">${Utils.escapeHtml(s.name)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Class <span class="required">*</span></label>
          <select name="classId" class="form-select" required>
            <option value="">Select Class</option>
            ${classes.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Due Date</label>
          <input type="date" name="dueDate" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Maximum Score</label>
          <input type="number" name="maxScore" class="form-input" value="100" min="1">
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveAssignment()">Create Assignment</button>
  `;

  UI.showModal('Create Assignment', body, footer);
}

function saveAssignment() {
  const form = document.getElementById('add-assignment-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  if (!data.title || !data.classId) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const assignments = Storage.get(Storage.KEYS.ASSIGNMENTS, []);
  assignments.push({
    id: Utils.generateId('ASN'),
    ...data,
    teacherId: Auth.currentUser?.id || '',
    status: 'Pending',
    createdAt: new Date().toISOString().split('T')[0]
  });

  Storage.set(Storage.KEYS.ASSIGNMENTS, assignments);
  UI.closeModal();
  showToast('Assignment created successfully.', 'success');
  renderAssignments();
}

function showEditAssignmentModal(assignmentId) {
  const assignments = Storage.get(Storage.KEYS.ASSIGNMENTS, []);
  const assignment = assignments.find(a => a.id === assignmentId);
  if (!assignment) return;

  const body = `
    <form id="edit-assignment-form">
      <div class="settings-form-grid">
        <div class="form-group full-width">
          <label class="form-label">Title</label>
          <input type="text" name="title" class="form-input" value="${Utils.escapeHtml(assignment.title || '')}">
        </div>
        <div class="form-group full-width">
          <label class="form-label">Description</label>
          <textarea name="description" class="form-textarea">${Utils.escapeHtml(assignment.description || '')}</textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Status</label>
          <select name="status" class="form-select">
            ${['Pending', 'Submitted', 'Graded', 'Overdue'].map(s => `<option value="${s}" ${assignment.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="updateAssignment('${assignmentId}')">Update Assignment</button>
  `;

  UI.showModal('Edit Assignment', body, footer);
}

function updateAssignment(assignmentId) {
  const form = document.getElementById('edit-assignment-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  const assignments = Storage.get(Storage.KEYS.ASSIGNMENTS, []);
  const index = assignments.findIndex(a => a.id === assignmentId);
  if (index !== -1) {
    assignments[index] = { ...assignments[index], ...data };
    Storage.set(Storage.KEYS.ASSIGNMENTS, assignments);
    UI.closeModal();
    showToast('Assignment updated successfully.', 'success');
    renderAssignments();
  }
}
