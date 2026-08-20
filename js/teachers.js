/* ============================================
   JUILLIARD ACADEMY - TEACHERS.JS
   Teacher Management Module
   ============================================ */

function renderTeachers() {
  const content = document.getElementById('page-content');
  if (!content) return;

  const teachers = Storage.get(Storage.KEYS.TEACHERS, []);
  const subjects = Storage.get(Storage.KEYS.SUBJECTS, []);

  content.innerHTML = `
    <div class="page-header">
      <h1>Teachers</h1>
      <p>Manage and view teaching staff.</p>
    </div>

    <div class="page-actions">
      <button class="btn btn-primary" onclick="showAddTeacherModal()">➕ Add Teacher</button>
    </div>

    <div class="filters-bar">
      <div class="filter-group">
        <label>Search</label>
        <input type="text" id="teacher-search" placeholder="Search teachers..." oninput="filterTeachers()">
      </div>
      <div class="filter-group">
        <label>Department</label>
        <select id="teacher-dept-filter" onchange="filterTeachers()">
          <option value="">All Departments</option>
          <option value="Mathematics">Mathematics</option>
          <option value="English">English</option>
          <option value="Science">Science</option>
          <option value="Arts">Arts</option>
          <option value="ICT">ICT</option>
          <option value="Physical Education">Physical Education</option>
        </select>
      </div>
    </div>

    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Teacher</th>
            <th>Staff ID</th>
            <th>Email</th>
            <th>Department</th>
            <th>Subjects</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody id="teachers-table-body">
          ${renderTeacherRows(teachers)}
        </tbody>
      </table>
    </div>
  `;
}

function renderTeacherRows(teachers) {
  if (teachers.length === 0) {
    return `<tr><td colspan="7"><div class="empty-state" style="padding: 40px 20px;"><h3>No teachers found</h3></div></td></tr>`;
  }
  const subjects = Storage.get(Storage.KEYS.SUBJECTS, []);

  return teachers.map(t => `
    <tr>
      <td>
        <div style="display: flex; align-items: center; gap: 10px;">
          <div style="width: 36px; height: 36px; border-radius: 50%; background: var(--info-light); color: var(--info); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px; flex-shrink: 0;">
            ${Utils.getInitials(t.firstName, t.lastName)}
          </div>
          <span style="font-weight: 600;">${Utils.escapeHtml(t.firstName + ' ' + t.lastName)}</span>
        </div>
      </td>
      <td><code style="background: var(--ja-gray-light); padding: 2px 8px; border-radius: 4px; font-size: 12px;">${t.staffId}</code></td>
      <td>${Utils.escapeHtml(t.email || '-')}</td>
      <td>${Utils.escapeHtml(t.department || '-')}</td>
      <td>${(t.subjects || []).map(s => getSubjectName(s)).join(', ') || '-'}</td>
      <td><span class="badge ${t.status === 'Active' ? 'badge-success' : 'badge-gray'}">${t.status}</span></td>
      <td>
        <div style="display: flex; gap: 6px;">
          <button class="btn btn-sm btn-secondary" onclick="showEditTeacherModal('${t.id}')">Edit</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function filterTeachers() {
  const query = document.getElementById('teacher-search')?.value || '';
  const deptFilter = document.getElementById('teacher-dept-filter')?.value || '';

  let teachers = Storage.get(Storage.KEYS.TEACHERS, []);
  if (query) {
    teachers = Utils.searchRecords(teachers, query, ['firstName', 'lastName', 'id', 'staffId', 'email']);
  }
  if (deptFilter) {
    teachers = teachers.filter(t => t.department === deptFilter);
  }

  document.getElementById('teachers-table-body').innerHTML = renderTeacherRows(teachers);
}

function showAddTeacherModal() {
  const subjects = Storage.get(Storage.KEYS.SUBJECTS, []);
  const body = `
    <form id="add-teacher-form">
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
          <label class="form-label">Email</label>
          <input type="email" name="email" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Phone</label>
          <input type="text" name="phone" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Department</label>
          <input type="text" name="department" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Qualifications</label>
          <input type="text" name="qualifications" class="form-input">
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveTeacher()">Save Teacher</button>
  `;

  UI.showModal('Add Teacher', body, footer);
}

function saveTeacher() {
  const form = document.getElementById('add-teacher-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  if (!data.firstName || !data.lastName) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const teachers = Storage.get(Storage.KEYS.TEACHERS, []);
  const maxNum = teachers.reduce((max, t) => {
    const num = parseInt(t.staffId?.replace('STF', '') || '0', 10);
    return num > max ? num : max;
  }, 0);

  teachers.push({
    id: `T${String(teachers.length + 1).padStart(3, '0')}`,
    staffId: `STF${String(maxNum + 1).padStart(3, '0')}`,
    ...data,
    subjects: [],
    classes: [],
    status: 'Active'
  });

  Storage.set(Storage.KEYS.TEACHERS, teachers);
  UI.closeModal();
  showToast('Teacher added successfully.', 'success');
  renderTeachers();
}

function showEditTeacherModal(teacherId) {
  const teachers = Storage.get(Storage.KEYS.TEACHERS, []);
  const teacher = teachers.find(t => t.id === teacherId);
  if (!teacher) return;

  const body = `
    <form id="edit-teacher-form">
      <div class="settings-form-grid">
        <div class="form-group">
          <label class="form-label">First Name <span class="required">*</span></label>
          <input type="text" name="firstName" class="form-input" value="${Utils.escapeHtml(teacher.firstName || '')}" required>
        </div>
        <div class="form-group">
          <label class="form-label">Last Name <span class="required">*</span></label>
          <input type="text" name="lastName" class="form-input" value="${Utils.escapeHtml(teacher.lastName || '')}" required>
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input type="email" name="email" class="form-input" value="${Utils.escapeHtml(teacher.email || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Phone</label>
          <input type="text" name="phone" class="form-input" value="${Utils.escapeHtml(teacher.phone || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Department</label>
          <input type="text" name="department" class="form-input" value="${Utils.escapeHtml(teacher.department || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Qualifications</label>
          <input type="text" name="qualifications" class="form-input" value="${Utils.escapeHtml(teacher.qualifications || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Status</label>
          <select name="status" class="form-select">
            ${['Active', 'On Leave', 'Resigned', 'Retired'].map(s => `<option value="${s}" ${teacher.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="updateTeacher('${teacherId}')">Update Teacher</button>
  `;

  UI.showModal('Edit Teacher', body, footer);
}

function updateTeacher(teacherId) {
  const form = document.getElementById('edit-teacher-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  const teachers = Storage.get(Storage.KEYS.TEACHERS, []);
  const index = teachers.findIndex(t => t.id === teacherId);
  if (index !== -1) {
    teachers[index] = { ...teachers[index], ...data };
    Storage.set(Storage.KEYS.TEACHERS, teachers);
    UI.closeModal();
    showToast('Teacher updated successfully.', 'success');
    renderTeachers();
  }
}
