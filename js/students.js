/* ============================================
   JUILLIARD ACADEMY - STUDENTS.JS
   Student Management Module
   ============================================ */

function renderStudents(params) {
  const content = document.getElementById('page-content');
  if (!content) return;

  if (params && params[0] && params[0] !== 'list') {
    renderStudentProfile(params[0]);
    return;
  }

  const students = Storage.get(Storage.KEYS.STUDENTS, []);
  const classes = Storage.get(Storage.KEYS.CLASSES, []);

  content.innerHTML = `
    <div class="page-header">
      <h1>Students</h1>
      <p>Manage and view enrolled students.</p>
    </div>

    <div class="page-actions">
      <button class="btn btn-primary" onclick="showAddStudentModal()">➕ Add Student</button>
      <button class="btn btn-secondary" onclick="exportData('students')">📥 Export CSV</button>
    </div>

    <div class="filters-bar">
      <div class="filter-group">
        <label>Search</label>
        <input type="text" id="student-search" placeholder="Search students..." oninput="filterStudents()">
      </div>
      <div class="filter-group">
        <label>Class</label>
        <select id="student-class-filter" onchange="filterStudents()">
          <option value="">All Classes</option>
          ${classes.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
        </select>
      </div>
      <div class="filter-group">
        <label>Status</label>
        <select id="student-status-filter" onchange="filterStudents()">
          <option value="">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Archived">Archived</option>
          <option value="On Leave">On Leave</option>
          <option value="Transferred">Transferred</option>
        </select>
      </div>
    </div>

    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>ID</th>
            <th>Class</th>
            <th>Gender</th>
            <th>Status</th>
            <th class="hide-mobile-col">Attendance</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody id="students-table-body">
          ${renderStudentRows(students)}
        </tbody>
      </table>
    </div>

    <div class="pagination" id="students-pagination"></div>
  `;
}

function renderStudentRows(students) {
  if (students.length === 0) {
    return `<tr><td colspan="7">
      <div class="empty-state" style="padding: 40px 20px;">
        <div class="empty-icon">👨‍🎓</div>
        <h3>No students found</h3>
        <p>Try adjusting your search or filters.</p>
        <button class="btn btn-primary" onclick="showAddStudentModal()">Add Student</button>
      </div>
    </td></tr>`;
  }

  const classes = Storage.get(Storage.KEYS.CLASSES, []);
  const attendance = Storage.get(Storage.KEYS.ATTENDANCE, []);

  return students.slice(0, 20).map(s => {
    const cls = classes.find(c => c.id === s.classId);
    const studentAtt = attendance.filter(a => a.studentId === s.id);
    const attRate = Utils.calculateAttendancePercentage(studentAtt);

    return `
      <tr>
        <td>
          <div style="display: flex; align-items: center; gap: 10px;">
            <div style="width: 36px; height: 36px; border-radius: 50%; background: var(--ja-red-light); color: var(--ja-red); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px; flex-shrink: 0;">
              ${Utils.getInitials(s.firstName, s.lastName)}
            </div>
            <div>
              <div style="font-weight: 600; color: var(--ja-black);">${Utils.escapeHtml(s.firstName + ' ' + s.lastName)}</div>
            </div>
          </div>
        </td>
        <td><code style="background: var(--ja-gray-light); padding: 2px 8px; border-radius: 4px; font-size: 12px;">${s.id}</code></td>
        <td>${cls ? cls.name : s.classId}</td>
        <td>${s.gender}</td>
        <td><span class="badge ${s.status === 'Active' ? 'badge-success' : 'badge-gray'}">${s.status}</span></td>
        <td class="hide-mobile-col">${attRate}%</td>
        <td>
          <div style="display: flex; gap: 6px;">
            <button class="btn btn-sm btn-secondary" onclick="Router.navigate('students/${s.id}')">View</button>
            <button class="btn btn-sm btn-secondary" onclick="showEditStudentModal('${s.id}')">Edit</button>
            ${s.status === 'Active' ? `<button class="btn btn-sm btn-danger" onclick="archiveStudent('${s.id}')">Archive</button>` : ''}
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function filterStudents() {
  const query = document.getElementById('student-search')?.value || '';
  const classFilter = document.getElementById('student-class-filter')?.value || '';
  const statusFilter = document.getElementById('student-status-filter')?.value || '';

  let students = Storage.get(Storage.KEYS.STUDENTS, []);

  if (query) {
    students = Utils.searchRecords(students, query, ['firstName', 'lastName', 'id', 'admissionNumber']);
  }
  if (classFilter) {
    students = students.filter(s => s.classId === classFilter);
  }
  if (statusFilter) {
    students = students.filter(s => s.status === statusFilter);
  }

  document.getElementById('students-table-body').innerHTML = renderStudentRows(students);
}

function showAddStudentModal() {
  const classes = Storage.get(Storage.KEYS.CLASSES, []);
  const parents = Storage.get(Storage.KEYS.PARENTS, []);

  const body = `
    <form id="add-student-form">
      <div class="settings-form-grid">
        <div class="form-group">
          <label class="form-label">First Name <span class="required">*</span></label>
          <input type="text" name="firstName" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Middle Name</label>
          <input type="text" name="middleName" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Last Name <span class="required">*</span></label>
          <input type="text" name="lastName" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Date of Birth <span class="required">*</span></label>
          <input type="date" name="dateOfBirth" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Gender <span class="required">*</span></label>
          <select name="gender" class="form-select" required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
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
          <label class="form-label">House</label>
          <select name="house" class="form-select">
            <option value="">Select House</option>
            <option value="Red House">Red House</option>
            <option value="Blue House">Blue House</option>
            <option value="Green House">Green House</option>
            <option value="Yellow House">Yellow House</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Admission Number <span class="required">*</span></label>
          <input type="text" name="admissionNumber" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Parent/Guardian</label>
          <select name="parentId" class="form-select">
            <option value="">Select Parent</option>
            ${parents.map(p => `<option value="${p.id}">${p.firstName} ${p.lastName}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Admission Date</label>
          <input type="date" name="admissionDate" class="form-input" value="${new Date().toISOString().split('T')[0]}">
        </div>
        <div class="form-group">
          <label class="form-label">Status</label>
          <select name="status" class="form-select">
            <option value="Active">Active</option>
            <option value="Applicant">Applicant</option>
            <option value="On Leave">On Leave</option>
          </select>
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveStudent()">Save Student</button>
  `;

  UI.showModal('Add Student', body, footer);
}

function saveStudent() {
  const form = document.getElementById('add-student-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  if (!data.firstName || !data.lastName || !data.classId) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const students = Storage.get(Storage.KEYS.STUDENTS, []);
  const newStudent = {
    id: Utils.generateStudentId(),
    ...data,
    email: data.email || '',
    phone: data.phone || '',
    address: data.address || '',
    status: data.status || 'Active'
  };

  students.push(newStudent);
  Storage.set(Storage.KEYS.STUDENTS, students);

  UI.closeModal();
  showToast('Student added successfully.', 'success');
  renderStudents([]);
}

function showEditStudentModal(studentId) {
  const students = Storage.get(Storage.KEYS.STUDENTS, []);
  const student = students.find(s => s.id === studentId);
  if (!student) return;

  const classes = Storage.get(Storage.KEYS.CLASSES, []);
  const parents = Storage.get(Storage.KEYS.PARENTS, []);

  const body = `
    <form id="edit-student-form">
      <div class="settings-form-grid">
        <div class="form-group">
          <label class="form-label">First Name <span class="required">*</span></label>
          <input type="text" name="firstName" class="form-input" value="${Utils.escapeHtml(student.firstName || '')}" required>
        </div>
        <div class="form-group">
          <label class="form-label">Middle Name</label>
          <input type="text" name="middleName" class="form-input" value="${Utils.escapeHtml(student.middleName || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Last Name <span class="required">*</span></label>
          <input type="text" name="lastName" class="form-input" value="${Utils.escapeHtml(student.lastName || '')}" required>
        </div>
        <div class="form-group">
          <label class="form-label">Date of Birth</label>
          <input type="date" name="dateOfBirth" class="form-input" value="${student.dateOfBirth || ''}">
        </div>
        <div class="form-group">
          <label class="form-label">Gender</label>
          <select name="gender" class="form-select">
            <option value="Male" ${student.gender === 'Male' ? 'selected' : ''}>Male</option>
            <option value="Female" ${student.gender === 'Female' ? 'selected' : ''}>Female</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Class</label>
          <select name="classId" class="form-select">
            <option value="">Select Class</option>
            ${classes.map(c => `<option value="${c.id}" ${student.classId === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">House</label>
          <select name="house" class="form-select">
            <option value="">Select House</option>
            ${['Red House', 'Blue House', 'Green House', 'Yellow House'].map(h => `<option value="${h}" ${student.house === h ? 'selected' : ''}>${h}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Status</label>
          <select name="status" class="form-select">
            ${['Active', 'Applicant', 'On Leave', 'Transferred', 'Graduated', 'Withdrawn', 'Archived'].map(s => `<option value="${s}" ${student.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="updateStudent('${studentId}')">Update Student</button>
  `;

  UI.showModal('Edit Student', body, footer);
}

function updateStudent(studentId) {
  const form = document.getElementById('edit-student-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  const students = Storage.get(Storage.KEYS.STUDENTS, []);
  const index = students.findIndex(s => s.id === studentId);
  if (index !== -1) {
    students[index] = { ...students[index], ...data };
    Storage.set(Storage.KEYS.STUDENTS, students);
    UI.closeModal();
    showToast('Student updated successfully.', 'success');
    renderStudents([]);
  }
}

function archiveStudent(studentId) {
  UI.showConfirm(
    'Archive Student?',
    'This will remove the student from active student lists while preserving the historical record.',
    () => {
      const students = Storage.get(Storage.KEYS.STUDENTS, []);
      const index = students.findIndex(s => s.id === studentId);
      if (index !== -1) {
        students[index].status = 'Archived';
        Storage.set(Storage.KEYS.STUDENTS, students);
        showToast('Student archived successfully.', 'success');
        renderStudents([]);
      }
    },
    'Archive Student',
    true
  );
}

function renderStudentProfile(studentId) {
  const students = Storage.get(Storage.KEYS.STUDENTS, []);
  const student = students.find(s => s.id === studentId);
  if (!student) {
    document.getElementById('page-content').innerHTML = '<div class="empty-state"><h3>Student not found</h3></div>';
    return;
  }

  const classes = Storage.get(Storage.KEYS.CLASSES, []);
  const cls = classes.find(c => c.id === student.classId);
  const attendance = Storage.get(Storage.KEYS.ATTENDANCE, []).filter(a => a.studentId === student.id);
  const results = Storage.get(Storage.KEYS.RESULTS, []).filter(r => r.studentId === student.id);
  const assignments = Storage.get(Storage.KEYS.ASSIGNMENTS, []);
  const fees = Storage.get(Storage.KEYS.FEES, []).filter(f => f.studentId === student.id);
  const payments = Storage.get(Storage.KEYS.PAYMENTS, []).filter(p => p.studentId === student.id);
  const achievements = Storage.get(Storage.KEYS.ACHIEVEMENTS, []).filter(a => a.studentId === student.id);
  const loans = Storage.get(Storage.KEYS.LOANS, []).filter(l => l.studentId === student.id);
  const attRate = Utils.calculateAttendancePercentage(attendance);
  const avgScore = results.length > 0 ? Math.round(results.reduce((s, r) => s + (r.total || 0), 0) / results.length) : 0;
  const totalFees = fees.reduce((sum, f) => sum + (f.amount || 0), 0);
  const totalPaid = payments.reduce((sum, p) => sum + (p.amount || 0), 0);

  const content = document.getElementById('page-content');
  content.innerHTML = `
    <div class="page-header">
      <div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap;">
        <button class="btn btn-secondary" onclick="Router.navigate('students')">← Back</button>
      </div>
    </div>

    <div class="profile-header">
      <div class="profile-avatar">${Utils.getInitials(student.firstName, student.lastName)}</div>
      <div class="profile-info">
        <h2>${Utils.escapeHtml(student.firstName + ' ' + student.middleName + ' ' + student.lastName)}</h2>
        <div class="profile-meta">${student.id} • ${cls ? cls.name : student.classId} • ${student.gender} • ${student.status}</div>
        <div class="profile-actions">
          <button class="btn btn-primary" onclick="showEditStudentModal('${student.id}')">Edit Student</button>
          <button class="btn btn-secondary" onclick="showReportCard('${student.id}')">📄 Report Card</button>
        </div>
      </div>
    </div>

    <div class="tabs">
      <button class="tab-btn active" onclick="switchTab(this, 'overview')">Overview</button>
      <button class="tab-btn" onclick="switchTab(this, 'attendance')">Attendance</button>
      <button class="tab-btn" onclick="switchTab(this, 'results')">Results</button>
      <button class="tab-btn" onclick="switchTab(this, 'assignments')">Assignments</button>
      <button class="tab-btn" onclick="switchTab(this, 'fees')">Fees</button>
      <button class="tab-btn" onclick="switchTab(this, 'achievements')">Achievements</button>
    </div>

    <div id="tab-overview" class="tab-content active">
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-info">
            <h4>Attendance</h4>
            <div class="stat-value">${attRate}%</div>
          </div>
          <div class="stat-icon green">📋</div>
        </div>
        <div class="stat-card">
          <div class="stat-info">
            <h4>Average Score</h4>
            <div class="stat-value">${avgScore || 'N/A'}</div>
          </div>
          <div class="stat-icon blue">📊</div>
        </div>
        <div class="stat-card">
          <div class="stat-info">
            <h4>Fee Balance</h4>
            <div class="stat-value">${Utils.formatCurrency(totalFees - totalPaid)}</div>
          </div>
          <div class="stat-icon red">💰</div>
        </div>
        <div class="stat-card">
          <div class="stat-info">
            <h4>Library Loans</h4>
            <div class="stat-value">${loans.length}</div>
          </div>
          <div class="stat-icon yellow">📖</div>
        </div>
      </div>
    </div>

    <div id="tab-attendance" class="tab-content">
      <div class="card">
        <div class="card-header"><h3>Attendance Records</h3></div>
        <div class="card-body">
          ${attendance.length === 0 ? '<p>No attendance records found.</p>' : `
            <table class="data-table">
              <thead><tr><th>Date</th><th>Status</th><th>Note</th></tr></thead>
              <tbody>
                ${attendance.slice(0, 20).map(a => `
                  <tr><td>${Utils.formatDate(a.date)}</td><td><span class="badge ${a.status === 'Present' ? 'badge-success' : a.status === 'Absent' ? 'badge-danger' : 'badge-warning'}">${a.status}</span></td><td>${Utils.escapeHtml(a.note || '-')}</td></tr>
                `).join('')}
              </tbody>
            </table>
          `}
        </div>
      </div>
    </div>

    <div id="tab-results" class="tab-content">
      <div class="card">
        <div class="card-header"><h3>Academic Results</h3></div>
        <div class="card-body">
          ${results.length === 0 ? '<p>No results found.</p>' : `
            <table class="data-table">
              <thead><tr><th>Subject</th><th>CA</th><th>Exam</th><th>Total</th><th>Grade</th><th>Remark</th></tr></thead>
              <tbody>
                ${results.slice(0, 20).map(r => `
                  <tr>
                    <td>${getSubjectName(r.subjectId)}</td>
                    <td>${r.continuousAssessment}</td>
                    <td>${r.examination}</td>
                    <td><strong>${r.total}</strong></td>
                    <td><span class="grade-badge ${Utils.getGradeClass(r.grade)}">${r.grade}</span></td>
                    <td>${Utils.escapeHtml(r.remark || '-')}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `}
        </div>
      </div>
    </div>

    <div id="tab-assignments" class="tab-content">
      <div class="card">
        <div class="card-header"><h3>Assignments</h3></div>
        <div class="card-body">
          <p style="color: var(--ja-gray);">Assignments are linked to classes. Check with your teacher for specific assignments.</p>
        </div>
      </div>
    </div>

    <div id="tab-fees" class="tab-content">
      <div class="card">
        <div class="card-header"><h3>Fee Summary</h3></div>
        <div class="card-body">
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-info"><h4>Total Fees</h4><div class="stat-value">${Utils.formatCurrency(totalFees)}</div></div>
            </div>
            <div class="stat-card">
              <div class="stat-info"><h4>Paid</h4><div class="stat-value">${Utils.formatCurrency(totalPaid)}</div></div>
            </div>
            <div class="stat-card">
              <div class="stat-info"><h4>Balance</h4><div class="stat-value">${Utils.formatCurrency(totalFees - totalPaid)}</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div id="tab-achievements" class="tab-content">
      <div class="card">
        <div class="card-header"><h3>Achievements</h3></div>
        <div class="card-body">
          ${achievements.length === 0 ? '<p>No achievements recorded yet.</p>' : achievements.map(a => `
            <div style="padding: 12px 0; border-bottom: 1px solid var(--ja-border); display: flex; gap: 12px; align-items: flex-start;">
              <div style="font-size: 24px;">${a.icon || '🏆'}</div>
              <div>
                <div style="font-weight: 600; color: var(--ja-black);">${Utils.escapeHtml(a.title)}</div>
                <div style="font-size: 13px; color: var(--ja-gray);">${Utils.escapeHtml(a.description)}</div>
                <div style="font-size: 12px; color: var(--ja-gray); margin-top: 4px;">${Utils.formatDate(a.date)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function showReportCard(studentId) {
  const students = Storage.get(Storage.KEYS.STUDENTS, []);
  const student = students.find(s => s.id === studentId);
  if (!student) return;

  const classes = Storage.get(Storage.KEYS.CLASSES, []);
  const cls = classes.find(c => c.id === student.classId);
  const results = Storage.get(Storage.KEYS.RESULTS, []).filter(r => r.studentId === student.id);
  const attendance = Storage.get(Storage.KEYS.ATTENDANCE, []).filter(a => a.studentId === student.id);
  const attRate = Utils.calculateAttendancePercentage(attendance);
  const avgScore = results.length > 0 ? Math.round(results.reduce((s, r) => s + (r.total || 0), 0) / results.length) : 0;

  const body = `
    <div class="report-card-print" id="report-card-content">
      <div class="report-card-header">
        <img src="assets/JA.png" alt="Juilliard Academy Logo" onerror="this.style.display='none'">
        <h1>JUILLIARD ACADEMY</h1>
        <div class="motto">EXPLORE • DISCOVER • SPARKLE</div>
      </div>
      <div class="report-card-info">
        <div class="info-item"><span class="info-label">Student Name:</span><span>${Utils.escapeHtml(student.firstName + ' ' + student.lastName)}</span></div>
        <div class="info-item"><span class="info-label">Student ID:</span><span>${student.id}</span></div>
        <div class="info-item"><span class="info-label">Class:</span><span>${cls ? cls.name : student.classId}</span></div>
        <div class="info-item"><span class="info-label">Academic Year:</span><span>2026/2027</span></div>
        <div class="info-item"><span class="info-label">Term:</span><span>Term 1</span></div>
        <div class="info-item"><span class="info-label">Attendance:</span><span>${attRate}%</span></div>
      </div>
      <table class="report-card-table">
        <thead><tr><th>Subject</th><th>CA</th><th>Exam</th><th>Total</th><th>Grade</th><th>Remark</th></tr></thead>
        <tbody>
          ${results.map(r => `
            <tr>
              <td>${getSubjectName(r.subjectId)}</td>
              <td>${r.continuousAssessment}</td>
              <td>${r.examination}</td>
              <td>${r.total}</td>
              <td><strong>${r.grade}</strong></td>
              <td>${Utils.escapeHtml(r.remark || '-')}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      <div class="report-card-summary">
        <div class="summary-item">
          <div class="summary-label">Overall Average</div>
          <div class="summary-value">${avgScore || 'N/A'}%</div>
        </div>
        <div class="summary-item">
          <div class="summary-label">Attendance</div>
          <div class="summary-value">${attRate}%</div>
        </div>
      </div>
      <div class="report-card-signatures">
        <div class="signature-box">
          <div class="signature-line"></div>
          <div class="signature-label">Class Teacher</div>
        </div>
        <div class="signature-box">
          <div class="signature-line"></div>
          <div class="signature-label">Principal</div>
        </div>
      </div>
    </div>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Close</button>
    <button class="btn btn-primary" onclick="printReportCard()">🖨 Print Report Card</button>
  `;

  UI.showModal('Report Card', body, footer);
}

function printReportCard() {
  const content = document.getElementById('report-card-content');
  if (!content) return;
  const win = window.open('', '_blank');
  win.document.write(`
    <html><head><title>Report Card - Juilliard Academy</title>
    <style>
      body { font-family: 'Segoe UI', sans-serif; padding: 40px; }
      img { max-width: 70px; }
      table { width: 100%; border-collapse: collapse; }
      th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
      th { background: #f3f4f6; }
    </style></head><body>${content.innerHTML}</body></html>
  `);
  win.document.close();
  win.print();
}

function exportData(type) {
  let data, filename, headers;
  switch (type) {
    case 'students':
      data = Storage.get(Storage.KEYS.STUDENTS, []);
      filename = 'students.csv';
      headers = Object.keys(data[0] || {});
      break;
    case 'payments':
      data = Storage.get(Storage.KEYS.PAYMENTS, []);
      filename = 'payments.csv';
      headers = Object.keys(data[0] || {});
      break;
    default:
      return;
  }

  if (data.length === 0) {
    showToast('No data to export.', 'warning');
    return;
  }

  const csv = [headers.join(',')];
  data.forEach(row => {
    csv.push(headers.map(h => `"${String(row[h] || '').replace(/"/g, '""')}"`).join(','));
  });

  const blob = new Blob([csv.join('\n')], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  showToast(`${filename} exported successfully.`, 'success');
}

function switchTab(btn, tabName) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(`tab-${tabName}`)?.classList.add('active');
}
