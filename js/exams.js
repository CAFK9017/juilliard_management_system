/* ============================================
   JUILLIARD ACADEMY - EXAMS.JS
   Examination Management Module
   ============================================ */

function renderExaminations() {
  const content = document.getElementById('page-content');
  if (!content) return;

  const exams = Storage.get(Storage.KEYS.EXAMS, []);

  content.innerHTML = `
    <div class="page-header">
      <h1>Examinations</h1>
      <p>Manage examinations and exam schedules.</p>
    </div>

    <div class="page-actions">
      <button class="btn btn-primary" onclick="showAddExamModal()">➕ Create Examination</button>
    </div>

    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Exam Name</th>
            <th>Class</th>
            <th>Subject</th>
            <th>Date</th>
            <th>Time</th>
            <th>Venue</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${exams.map(e => `
            <tr>
              <td><strong>${Utils.escapeHtml(e.name)}</strong></td>
              <td>${e.classId}</td>
              <td>${getSubjectName(e.subjectId)}</td>
              <td>${Utils.formatDate(e.date)}</td>
              <td>${e.startTime} - ${e.endTime}</td>
              <td>${Utils.escapeHtml(e.venue)}</td>
              <td><span class="badge ${e.status === 'Scheduled' ? 'badge-info' : e.status === 'Completed' ? 'badge-success' : 'badge-warning'}">${e.status}</span></td>
              <td>
                <button class="btn btn-sm btn-secondary" onclick="showEditExamModal('${e.id}')">Edit</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function showAddExamModal() {
  const classes = Storage.get(Storage.KEYS.CLASSES, []);
  const subjects = Storage.get(Storage.KEYS.SUBJECTS, []);
  const teachers = Storage.get(Storage.KEYS.TEACHERS, []);

  const body = `
    <form id="add-exam-form">
      <div class="settings-form-grid">
        <div class="form-group full-width">
          <label class="form-label">Examination Name <span class="required">*</span></label>
          <input type="text" name="name" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Class</label>
          <select name="classId" class="form-select">
            <option value="">Select Class</option>
            ${classes.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Subject</label>
          <select name="subjectId" class="form-select">
            <option value="">Select Subject</option>
            ${subjects.map(s => `<option value="${s.id}">${Utils.escapeHtml(s.name)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Date</label>
          <input type="date" name="date" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Start Time</label>
          <input type="time" name="startTime" class="form-input" value="08:00">
        </div>
        <div class="form-group">
          <label class="form-label">End Time</label>
          <input type="time" name="endTime" class="form-input" value="10:00">
        </div>
        <div class="form-group">
          <label class="form-label">Venue</label>
          <input type="text" name="venue" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Invigilator</label>
          <select name="invigilator" class="form-select">
            <option value="">Select Invigilator</option>
            ${teachers.map(t => `<option value="${t.id}">${Utils.escapeHtml(t.firstName + ' ' + t.lastName)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group full-width">
          <label class="form-label">Instructions</label>
          <textarea name="instructions" class="form-textarea"></textarea>
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveExam()">Create Examination</button>
  `;

  UI.showModal('Create Examination', body, footer);
}

function saveExam() {
  const form = document.getElementById('add-exam-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  if (!data.name) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const exams = Storage.get(Storage.KEYS.EXAMS, []);
  exams.push({
    id: Utils.generateId('EX'),
    ...data,
    status: 'Scheduled'
  });

  Storage.set(Storage.KEYS.EXAMS, exams);
  UI.closeModal();
  showToast('Examination created successfully.', 'success');
  renderExaminations();
}

function showEditExamModal(examId) {
  const exams = Storage.get(Storage.KEYS.EXAMS, []);
  const exam = exams.find(e => e.id === examId);
  if (!exam) return;

  const body = `
    <form id="edit-exam-form">
      <div class="settings-form-grid">
        <div class="form-group full-width">
          <label class="form-label">Examination Name</label>
          <input type="text" name="name" class="form-input" value="${Utils.escapeHtml(exam.name || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Date</label>
          <input type="date" name="date" class="form-input" value="${exam.date || ''}">
        </div>
        <div class="form-group">
          <label class="form-label">Status</label>
          <select name="status" class="form-select">
            ${['Scheduled', 'Completed', 'Cancelled'].map(s => `<option value="${s}" ${exam.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="updateExam('${examId}')">Update Examination</button>
  `;

  UI.showModal('Edit Examination', body, footer);
}

function updateExam(examId) {
  const form = document.getElementById('edit-exam-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  const exams = Storage.get(Storage.KEYS.EXAMS, []);
  const index = exams.findIndex(e => e.id === examId);
  if (index !== -1) {
    exams[index] = { ...exams[index], ...data };
    Storage.set(Storage.KEYS.EXAMS, exams);
    UI.closeModal();
    showToast('Examination updated successfully.', 'success');
    renderExaminations();
  }
}
