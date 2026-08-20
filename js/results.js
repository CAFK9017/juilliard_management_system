/* ============================================
   JUILLIARD ACADEMY - RESULTS.JS
   Results and Report Cards
   ============================================ */

function renderResults() {
  const content = document.getElementById('page-content');
  if (!content) return;

  const results = Storage.get(Storage.KEYS.RESULTS, []);

  content.innerHTML = `
    <div class="page-header">
      <h1>Results</h1>
      <p>View and manage student academic results.</p>
    </div>

    <div class="filters-bar">
      <div class="filter-group">
        <label>Class</label>
        <select id="result-class-filter" onchange="filterResults()">
          <option value="">All Classes</option>
          ${Storage.get(Storage.KEYS.CLASSES, []).map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
        </select>
      </div>
      <div class="filter-group">
        <label>Subject</label>
        <select id="result-subject-filter" onchange="filterResults()">
          <option value="">All Subjects</option>
          ${Storage.get(Storage.KEYS.SUBJECTS, []).map(s => `<option value="${s.id}">${s.name}</option>`).join('')}
        </select>
      </div>
    </div>

    <div class="page-actions">
      <button class="btn btn-primary" onclick="showAddResultModal()">➕ Add Result</button>
    </div>

    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Subject</th>
            <th>Class</th>
            <th>CA</th>
            <th>Exam</th>
            <th>Total</th>
            <th>Grade</th>
            <th>Term</th>
          </tr>
        </thead>
        <tbody id="results-table-body">
          ${renderResultRows(results)}
        </tbody>
      </table>
    </div>
  `;
}

function renderResultRows(results) {
  if (results.length === 0) {
    return `<tr><td colspan="8"><div class="empty-state" style="padding: 40px 20px;"><h3>No results found</h3></div></td></tr>`;
  }

  const students = Storage.get(Storage.KEYS.STUDENTS, []);

  return results.slice(0, 50).map(r => {
    const student = students.find(s => s.id === r.studentId);
    return `
      <tr>
        <td>${student ? Utils.escapeHtml(student.firstName + ' ' + student.lastName) : r.studentId}</td>
        <td>${getSubjectName(r.subjectId)}</td>
        <td>${r.classId}</td>
        <td>${r.continuousAssessment}</td>
        <td>${r.examination}</td>
        <td><strong>${r.total}</strong></td>
        <td><span class="grade-badge ${Utils.getGradeClass(r.grade)}">${r.grade}</span></td>
        <td>${r.term}</td>
      </tr>
    `;
  }).join('');
}

function filterResults() {
  const classFilter = document.getElementById('result-class-filter')?.value || '';
  const subjectFilter = document.getElementById('result-subject-filter')?.value || '';

  let results = Storage.get(Storage.KEYS.RESULTS, []);
  if (classFilter) {
    results = results.filter(r => r.classId === classFilter);
  }
  if (subjectFilter) {
    results = results.filter(r => r.subjectId === subjectFilter);
  }

  document.getElementById('results-table-body').innerHTML = renderResultRows(results);
}

function showAddResultModal() {
  const students = Storage.get(Storage.KEYS.STUDENTS, []);
  const subjects = Storage.get(Storage.KEYS.SUBJECTS, []);

  const body = `
    <form id="add-result-form">
      <div class="settings-form-grid">
        <div class="form-group">
          <label class="form-label">Student <span class="required">*</span></label>
          <select name="studentId" class="form-select" required>
            <option value="">Select Student</option>
            ${students.map(s => `<option value="${s.id}">${Utils.escapeHtml(s.firstName + ' ' + s.lastName)} (${s.id})</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Subject <span class="required">*</span></label>
          <select name="subjectId" class="form-select" required>
            <option value="">Select Subject</option>
            ${subjects.map(s => `<option value="${s.id}">${Utils.escapeHtml(s.name)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Class</label>
          <input type="text" name="classId" class="form-input" placeholder="e.g., G8A">
        </div>
        <div class="form-group">
          <label class="form-label">Continuous Assessment</label>
          <input type="number" name="continuousAssessment" class="form-input" min="0" max="40" value="0">
        </div>
        <div class="form-group">
          <label class="form-label">Examination</label>
          <input type="number" name="examination" class="form-input" min="0" max="60" value="0">
        </div>
        <div class="form-group">
          <label class="form-label">Term</label>
          <select name="term" class="form-select">
            <option value="Term 1">Term 1</option>
            <option value="Term 2">Term 2</option>
            <option value="Term 3">Term 3</option>
          </select>
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveResult()">Save Result</button>
  `;

  UI.showModal('Add Result', body, footer);
}

function saveResult() {
  const form = document.getElementById('add-result-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  if (!data.studentId || !data.subjectId) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const ca = parseInt(data.continuousAssessment) || 0;
  const exam = parseInt(data.examination) || 0;
  const total = ca + exam;
  const gradeInfo = Utils.calculateGrade(total);

  const results = Storage.get(Storage.KEYS.RESULTS, []);
  results.push({
    id: Utils.generateResultId(),
    ...data,
    continuousAssessment: ca,
    examination: exam,
    total,
    grade: gradeInfo.grade,
    remark: gradeInfo.remark,
    status: 'Published'
  });

  Storage.set(Storage.KEYS.RESULTS, results);
  UI.closeModal();
  showToast('Result added successfully.', 'success');
  renderResults();
}
