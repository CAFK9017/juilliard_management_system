/* ============================================
   JUILLIARD ACADEMY - ACADEMICS.JS
   Classes, Subjects, and Enrollment
   ============================================ */

function renderClasses() {
  const content = document.getElementById('page-content');
  if (!content) return;

  const classes = Storage.get(Storage.KEYS.CLASSES, []);

  content.innerHTML = `
    <div class="page-header">
      <h1>Classes</h1>
      <p>Manage school classes and grade levels.</p>
    </div>

    <div class="page-actions">
      <button class="btn btn-primary" onclick="showAddClassModal()">➕ Add Class</button>
    </div>

    <div class="grid grid-cols-3">
      ${classes.map(c => {
        const students = Storage.get(Storage.KEYS.STUDENTS, []).filter(s => s.classId === c.id && s.status === 'Active');
        const teachers = Storage.get(Storage.KEYS.TEACHERS, []);
        const classTeacher = teachers.find(t => t.id === c.classTeacher);
        return `
          <div class="card" style="cursor: pointer;" onclick="Router.navigate('classes/${c.id}')">
            <div class="card-body">
              <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">${Utils.escapeHtml(c.name)}</h3>
              <p style="font-size: 13px; color: var(--ja-gray); margin-bottom: 12px;">Grade ${c.grade} • Room ${c.room}</p>
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 13px; color: var(--ja-gray);">${students.length} Students</span>
                <span style="font-size: 12px; color: var(--ja-gray);">Teacher: ${classTeacher ? Utils.escapeHtml(classTeacher.firstName + ' ' + classTeacher.lastName) : 'Unassigned'}</span>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function showAddClassModal() {
  const body = `
    <form id="add-class-form">
      <div class="settings-form-grid">
        <div class="form-group">
          <label class="form-label">Class Name <span class="required">*</span></label>
          <input type="text" name="name" class="form-input" placeholder="e.g., Grade 7A" required>
        </div>
        <div class="form-group">
          <label class="form-label">Grade <span class="required">*</span></label>
          <input type="number" name="grade" class="form-input" min="1" max="12" required>
        </div>
        <div class="form-group">
          <label class="form-label">Class Teacher</label>
          <select name="classTeacher" class="form-select">
            <option value="">Select Teacher</option>
            ${Storage.get(Storage.KEYS.TEACHERS, []).map(t => `<option value="${t.id}">${Utils.escapeHtml(t.firstName + ' ' + t.lastName)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Room</label>
          <input type="text" name="room" class="form-input">
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveClass()">Save Class</button>
  `;

  UI.showModal('Add Class', body, footer);
}

function saveClass() {
  const form = document.getElementById('add-class-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  if (!data.name || !data.grade) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const classes = Storage.get(Storage.KEYS.CLASSES, []);
  const id = `G${data.grade}${String.fromCharCode(64 + (classes.filter(c => c.grade == data.grade).length + 1))}`;

  classes.push({
    id,
    ...data,
    subjects: [],
    studentCount: 0
  });

  Storage.set(Storage.KEYS.CLASSES, classes);
  UI.closeModal();
  showToast('Class added successfully.', 'success');
  renderClasses();
}

function renderSubjects() {
  const content = document.getElementById('page-content');
  if (!content) return;

  const subjects = Storage.get(Storage.KEYS.SUBJECTS, []);

  content.innerHTML = `
    <div class="page-header">
      <h1>Subjects</h1>
      <p>Manage academic subjects offered at Juilliard Academy.</p>
    </div>

    <div class="page-actions">
      <button class="btn btn-primary" onclick="showAddSubjectModal()">➕ Add Subject</button>
    </div>

    <div class="grid grid-cols-4">
      ${subjects.map(s => `
        <div class="card">
          <div class="card-body" style="text-align: center;">
            <div style="width: 48px; height: 48px; background: var(--ja-red-light); color: var(--ja-red); border-radius: var(--radius); display: flex; align-items: center; justify-content: center; font-size: 20px; margin: 0 auto 10px; font-weight: 700;">${s.code?.charAt(0) || 'S'}</div>
            <h3 style="font-size: 15px; font-weight: 600; margin-bottom: 4px;">${Utils.escapeHtml(s.name)}</h3>
            <p style="font-size: 12px; color: var(--ja-gray);">Code: ${s.code}</p>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function showAddSubjectModal() {
  const body = `
    <form id="add-subject-form">
      <div class="settings-form-grid">
        <div class="form-group">
          <label class="form-label">Subject Name <span class="required">*</span></label>
          <input type="text" name="name" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Subject Code <span class="required">*</span></label>
          <input type="text" name="code" class="form-input" required placeholder="e.g., MATH">
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveSubject()">Save Subject</button>
  `;

  UI.showModal('Add Subject', body, footer);
}

function saveSubject() {
  const form = document.getElementById('add-subject-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  if (!data.name || !data.code) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const subjects = Storage.get(Storage.KEYS.SUBJECTS, []);
  subjects.push({
    id: data.code.toUpperCase(),
    ...data
  });

  Storage.set(Storage.KEYS.SUBJECTS, subjects);
  UI.closeModal();
  showToast('Subject added successfully.', 'success');
  renderSubjects();
}

function renderAcademics() {
  Router.navigate('classes');
}
