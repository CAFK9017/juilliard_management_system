/* ============================================
   JUILLIARD ACADEMY - DASHBOARD.JS
   Dashboard Views for All Roles
   ============================================ */

function renderDashboard() {
  const role = Auth.currentUser?.role || 'Administrator';
  const content = document.getElementById('page-content');
  if (!content) return;

  let html = '';

  switch (role) {
    case 'Administrator':
      html = renderAdminDashboard();
      break;
    case 'Principal':
      html = renderPrincipalDashboard();
      break;
    case 'Teacher':
      html = renderTeacherDashboard();
      break;
    case 'Student':
      html = renderStudentDashboard();
      break;
    case 'Parent':
      html = renderParentDashboard();
      break;
    case 'Finance':
      html = renderFinanceDashboard();
      break;
    case 'Librarian':
      html = renderLibrarianDashboard();
      break;
    default:
      html = renderAdminDashboard();
  }

  content.innerHTML = html;
  attachDashboardEvents();
}

function renderAdminDashboard() {
  const students = Storage.get(Storage.KEYS.STUDENTS, []);
  const teachers = Storage.get(Storage.KEYS.TEACHERS, []);
  const attendance = Storage.get(Storage.KEYS.ATTENDANCE, []);
  const payments = Storage.get(Storage.KEYS.PAYMENTS, []);
  const fees = Storage.get(Storage.KEYS.FEES, []);
  const announcements = Storage.get(Storage.KEYS.ANNOUNCEMENTS, []);
  const events = Storage.get(Storage.KEYS.EVENTS, []);

  const todayAttendance = attendance.filter(a => Utils.isToday(a.date));
  const presentCount = todayAttendance.filter(a => a.status === 'Present').length;
  const attendanceRate = todayAttendance.length > 0 ? Math.round((presentCount / todayAttendance.length) * 100) : 0;

  const totalFees = fees.reduce((sum, f) => sum + (f.amount || 0), 0);
  const totalPaid = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
  const outstanding = totalFees - totalPaid;

  return `
    <div class="dashboard-welcome">
      <h2>Welcome back, ${Auth.currentUser?.name || 'Administrator'} 👋</h2>
      <p>Here's what's happening at Juilliard Academy today.</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-info">
          <h4>Total Students</h4>
          <div class="stat-value">${students.length}</div>
          <div class="stat-change positive">Active enrollment</div>
        </div>
        <div class="stat-icon blue">👨‍🎓</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Total Teachers</h4>
          <div class="stat-value">${teachers.length}</div>
          <div class="stat-change positive">Staff members</div>
        </div>
        <div class="stat-icon green">👩‍🏫</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Attendance Today</h4>
          <div class="stat-value">${attendanceRate}%</div>
          <div class="stat-change ${attendanceRate >= 90 ? 'positive' : 'negative'}">${presentCount} present</div>
        </div>
        <div class="stat-icon yellow">📋</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Outstanding Fees</h4>
          <div class="stat-value">${Utils.formatCurrency(outstanding)}</div>
          <div class="stat-change ${outstanding > 0 ? 'negative' : 'positive'}">${outstanding > 0 ? 'Needs attention' : 'All clear'}</div>
        </div>
        <div class="stat-icon red">💰</div>
      </div>
    </div>

    <div class="quick-actions">
      <button class="quick-action-btn" onclick="Router.navigate('students')">➕ Add Student</button>
      <button class="quick-action-btn" onclick="Router.navigate('teachers')">➕ Add Teacher</button>
      <button class="quick-action-btn" onclick="Router.navigate('finance')">💳 Record Payment</button>
      <button class="quick-action-btn" onclick="Router.navigate('announcements')">📢 Create Announcement</button>
      <button class="quick-action-btn" onclick="Router.navigate('events')">📅 Add Event</button>
    </div>

    <div class="grid grid-cols-2" style="margin-bottom: 24px;">
      <div class="chart-card">
        <h3>Attendance Trend</h3>
        <div class="chart-container">
          ${renderAttendanceChart(attendance)}
        </div>
      </div>
      <div class="chart-card">
        <h3>Academic Performance</h3>
        <div class="chart-container">
          ${renderAcademicChart()}
        </div>
      </div>
    </div>

    <div class="grid grid-cols-2">
      <div class="card">
        <div class="card-header"><h3>Upcoming Events</h3></div>
        <div class="card-body">
          ${events.filter(e => new Date(e.date) >= new Date()).slice(0, 5).map(e => `
            <div style="padding: 10px 0; border-bottom: 1px solid var(--ja-border); display: flex; align-items: center; gap: 12px;">
              <div style="width: 40px; height: 40px; background: var(--ja-red-light); color: var(--ja-red); border-radius: var(--radius); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 12px; flex-shrink: 0;">
                ${new Date(e.date).getDate()}
              </div>
              <div>
                <div style="font-weight: 600; font-size: 14px; color: var(--ja-black);">${Utils.escapeHtml(e.name)}</div>
                <div style="font-size: 12px; color: var(--ja-gray);">${Utils.formatDate(e.date)}</div>
              </div>
            </div>
          `).join('') || '<p style="color: var(--ja-gray); font-size: 14px;">No upcoming events.</p>'}
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h3>Recent Activity</h3></div>
        <div class="card-body">
          ${announcements.slice(0, 5).map(a => `
            <div style="padding: 10px 0; border-bottom: 1px solid var(--ja-border);">
              <div style="font-weight: 600; font-size: 14px; color: var(--ja-black);">${Utils.escapeHtml(a.title)}</div>
              <div style="font-size: 12px; color: var(--ja-gray); margin-top: 2px;">${Utils.formatDate(a.publishDate)}</div>
            </div>
          `).join('') || '<p style="color: var(--ja-gray); font-size: 14px;">No recent activity.</p>'}
        </div>
      </div>
    </div>
  `;
}

function renderAttendanceChart(attendance) {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const dayAtt = attendance.filter(a => a.date === dateStr);
    const present = dayAtt.filter(a => a.status === 'Present').length;
    const rate = dayAtt.length > 0 ? Math.round((present / dayAtt.length) * 100) : 0;
    days.push({ label: d.toLocaleDateString('en-US', { weekday: 'short' }), value: rate });
  }
  const max = 100;
  return `
    <div class="bar-chart">
      ${days.map(d => `
        <div class="bar-group">
          <div class="bar-value">${d.value}%</div>
          <div class="bar" style="height: ${d.value}%;"></div>
          <div class="bar-label">${d.label}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderAcademicChart() {
  const subjects = ['MATH', 'ENG', 'BIO', 'PHY', 'CHEM'];
  const labels = ['Math', 'English', 'Biology', 'Physics', 'Chemistry'];
  const results = Storage.get(Storage.KEYS.RESULTS, []);
  const data = subjects.map(sid => {
    const subjectResults = results.filter(r => r.subjectId === sid);
    if (subjectResults.length === 0) return 0;
    return Math.round(subjectResults.reduce((sum, r) => sum + (r.total || 0), 0) / subjectResults.length);
  });
  const max = 100;
  return `
    <div class="bar-chart">
      ${labels.map((label, i) => `
        <div class="bar-group">
          <div class="bar-value">${data[i] || 0}</div>
          <div class="bar" style="height: ${data[i] || 0}%;"></div>
          <div class="bar-label">${label}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderPrincipalDashboard() {
  const students = Storage.get(Storage.KEYS.STUDENTS, []);
  const attendance = Storage.get(Storage.KEYS.ATTENDANCE, []);
  const results = Storage.get(Storage.KEYS.RESULTS, []);
  const payments = Storage.get(Storage.KEYS.PAYMENTS, []);
  const fees = Storage.get(Storage.KEYS.FEES, []);
  const events = Storage.get(Storage.KEYS.EVENTS, []);

  const todayAttendance = attendance.filter(a => Utils.isToday(a.date));
  const attendanceRate = todayAttendance.length > 0 ? Math.round((todayAttendance.filter(a => a.status === 'Present').length / todayAttendance.length) * 100) : 0;
  const avgScore = results.length > 0 ? Math.round(results.reduce((sum, r) => sum + (r.total || 0), 0) / results.length) : 0;
  const totalFees = fees.reduce((sum, f) => sum + (f.amount || 0), 0);
  const totalPaid = payments.reduce((sum, p) => sum + (p.amount || 0), 0);

  return `
    <div class="dashboard-welcome">
      <h2>Welcome back, ${Auth.currentUser?.name || 'Principal'} 👋</h2>
      <p>School-wide performance overview for Juilliard Academy.</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-info">
          <h4>Total Enrollment</h4>
          <div class="stat-value">${students.length}</div>
        </div>
        <div class="stat-icon blue">👨‍🎓</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Attendance Today</h4>
          <div class="stat-value">${attendanceRate}%</div>
        </div>
        <div class="stat-icon green">📋</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Average Performance</h4>
          <div class="stat-value">${avgScore}%</div>
        </div>
        <div class="stat-icon yellow">📊</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Fee Collection</h4>
          <div class="stat-value">${Utils.formatCurrency(totalPaid)}</div>
          <div class="stat-change">of ${Utils.formatCurrency(totalFees)}</div>
        </div>
        <div class="stat-icon red">💰</div>
      </div>
    </div>

    <div class="grid grid-cols-2">
      <div class="chart-card">
        <h3>Attendance Overview</h3>
        <div class="chart-container">${renderAttendanceChart(attendance)}</div>
      </div>
      <div class="chart-card">
        <h3>Academic Performance</h3>
        <div class="chart-container">${renderAcademicChart()}</div>
      </div>
    </div>
  `;
}

function renderTeacherDashboard() {
  const assignments = Storage.get(Storage.KEYS.ASSIGNMENTS, []);
  const attendance = Storage.get(Storage.KEYS.ATTENDANCE, []);
  const results = Storage.get(Storage.KEYS.RESULTS, []);
  const announcements = Storage.get(Storage.KEYS.ANNOUNCEMENTS, []);
  const timetable = Storage.get(Storage.KEYS.TIMETABLE, {});

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
  const todayClasses = timetable[today] || {};
  const todayClassCount = Object.values(todayClasses).filter(Boolean).length;

  return `
    <div class="dashboard-welcome">
      <h2>Good morning, ${Auth.currentUser?.name || 'Teacher'} 👋</h2>
      <p>Here's your teaching overview for today.</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-info">
          <h4>Today's Classes</h4>
          <div class="stat-value">${todayClassCount}</div>
        </div>
        <div class="stat-icon blue">📅</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Pending Attendance</h4>
          <div class="stat-value">${attendance.length > 0 ? 'Recorded' : 'Pending'}</div>
        </div>
        <div class="stat-icon green">📋</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Assignments</h4>
          <div class="stat-value">${assignments.length}</div>
        </div>
        <div class="stat-icon yellow">📄</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Results Entered</h4>
          <div class="stat-value">${results.length}</div>
        </div>
        <div class="stat-icon red">📝</div>
      </div>
    </div>

    <div class="quick-actions">
      <button class="quick-action-btn" onclick="Router.navigate('attendance')">📋 Take Attendance</button>
      <button class="quick-action-btn" onclick="Router.navigate('results')">📝 Enter Results</button>
      <button class="quick-action-btn" onclick="Router.navigate('assignments')">📄 Create Assignment</button>
    </div>

    <div class="grid grid-cols-2">
      <div class="card">
        <div class="card-header"><h3>Today's Schedule</h3></div>
        <div class="card-body">
          ${Object.entries(todayClasses || {}).slice(0, 4).map(([time, item]) => `
            <div style="padding: 10px 0; border-bottom: 1px solid var(--ja-border); display: flex; align-items: center; gap: 12px;">
              <div style="font-weight: 600; color: var(--ja-red); font-size: 13px; min-width: 50px;">${time}</div>
              <div>
                <div style="font-weight: 600; font-size: 14px;">${item ? getSubjectName(item.subjectId) : 'Free Period'}</div>
                <div style="font-size: 12px; color: var(--ja-gray);">${item ? item.classId : ''} ${item ? '• ' + item.room : ''}</div>
              </div>
            </div>
          `).join('') || '<p style="color: var(--ja-gray);">No classes scheduled today.</p>'}
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h3>Recent Announcements</h3></div>
        <div class="card-body">
          ${announcements.slice(0, 5).map(a => `
            <div style="padding: 10px 0; border-bottom: 1px solid var(--ja-border);">
              <div style="font-weight: 600; font-size: 14px; color: var(--ja-black);">${Utils.escapeHtml(a.title)}</div>
              <div style="font-size: 12px; color: var(--ja-gray); margin-top: 2px;">${Utils.formatDate(a.publishDate)}</div>
            </div>
          `).join('') || '<p style="color: var(--ja-gray);">No announcements.</p>'}
        </div>
      </div>
    </div>
  `;
}

function renderStudentDashboard() {
  const userId = Auth.currentUser?.id;
  const students = Storage.get(Storage.KEYS.STUDENTS, []);
  const student = students.find(s => s.id === userId) || students[0];
  if (!student) return '<div class="empty-state"><h3>No student record found</h3></div>';

  const attendance = Storage.get(Storage.KEYS.ATTENDANCE, []).filter(a => a.studentId === student.id);
  const attendanceRate = Utils.calculateAttendancePercentage(attendance);
  const results = Storage.get(Storage.KEYS.RESULTS, []).filter(r => r.studentId === student.id);
  const assignments = Storage.get(Storage.KEYS.ASSIGNMENTS, []);
  const announcements = Storage.get(Storage.KEYS.ANNOUNCEMENTS, []);
  const timetable = Storage.get(Storage.KEYS.TIMETABLE, {});

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
  const todayClasses = timetable[today] || {};

  return `
    <div class="dashboard-welcome">
      <h2>Good morning, ${student.firstName} 👋</h2>
      <p>Here's your academic overview for today.</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-info">
          <h4>Attendance</h4>
          <div class="stat-value">${attendanceRate}%</div>
        </div>
        <div class="stat-icon green">📋</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Average Score</h4>
          <div class="stat-value">${results.length > 0 ? Math.round(results.reduce((s, r) => s + (r.total || 0), 0) / results.length) : 'N/A'}</div>
        </div>
        <div class="stat-icon blue">📊</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Assignments</h4>
          <div class="stat-value">${assignments.length}</div>
        </div>
        <div class="stat-icon yellow">📄</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Class</h4>
          <div class="stat-value">${student.classId}</div>
        </div>
        <div class="stat-icon red">🏫</div>
      </div>
    </div>

    <div class="grid grid-cols-2">
      <div class="card">
        <div class="card-header"><h3>Today's Schedule</h3></div>
        <div class="card-body">
          ${Object.entries(todayClasses).slice(0, 4).map(([time, item]) => `
            <div style="padding: 10px 0; border-bottom: 1px solid var(--ja-border); display: flex; gap: 12px;">
              <div style="font-weight: 600; color: var(--ja-red); font-size: 13px; min-width: 50px;">${time}</div>
              <div style="font-weight: 600; font-size: 14px;">${item ? getSubjectName(item.subjectId) : 'Free Period'}</div>
            </div>
          `).join('') || '<p style="color: var(--ja-gray);">No classes today.</p>'}
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h3>Recent Results</h3></div>
        <div class="card-body">
          ${results.slice(0, 5).map(r => `
            <div style="padding: 10px 0; border-bottom: 1px solid var(--ja-border); display: flex; justify-content: space-between; align-items: center;">
              <span style="font-weight: 600; font-size: 14px;">${getSubjectName(r.subjectId)}</span>
              <span class="badge ${r.grade === 'A' || r.grade === 'B' ? 'badge-success' : r.grade === 'C' ? 'badge-warning' : 'badge-danger'}">${r.grade}</span>
            </div>
          `).join('') || '<p style="color: var(--ja-gray);">No results yet.</p>'}
        </div>
      </div>
    </div>
  `;
}

function renderParentDashboard() {
  const parents = Storage.get(Storage.KEYS.PARENTS, []);
  const students = Storage.get(Storage.KEYS.STUDENTS, []);
  const parent = parents[0];
  if (!parent) return '<div class="empty-state"><h3>No parent record found</h3></div>';

  const children = students.filter(s => s.parentId === parent.id);
  const announcements = Storage.get(Storage.KEYS.ANNOUNCEMENTS, []);
  const events = Storage.get(Storage.KEYS.EVENTS, []);

  return `
    <div class="dashboard-welcome">
      <h2>Welcome back, ${parent.firstName} ${parent.lastName} 👋</h2>
      <p>View your children's academic progress and school information.</p>
    </div>

    ${children.length > 0 ? `
      <div class="form-group" style="max-width: 400px; margin-bottom: 24px;">
        <label class="form-label">Select Child</label>
        <select id="parent-child-select" class="form-select" onchange="switchParentChild(this.value)">
          ${children.map(c => `<option value="${c.id}">${Utils.escapeHtml(c.firstName + ' ' + c.lastName)} - ${c.classId}</option>`).join('')}
        </select>
      </div>
    ` : '<p style="color: var(--ja-gray);">No children linked to your account.</p>'}

    <div id="parent-children-details">
      ${children.map(child => {
        const attendance = Storage.get(Storage.KEYS.ATTENDANCE, []).filter(a => a.studentId === child.id);
        const attRate = Utils.calculateAttendancePercentage(attendance);
        const results = Storage.get(Storage.KEYS.RESULTS, []).filter(r => r.studentId === child.id);
        const avgScore = results.length > 0 ? Math.round(results.reduce((s, r) => s + (r.total || 0), 0) / results.length) : 0;

        return `
          <div class="parent-child-section" data-child="${child.id}">
            <div class="stats-grid" style="margin-bottom: 24px;">
              <div class="stat-card">
                <div class="stat-info">
                  <h4>${Utils.escapeHtml(child.firstName + ' ' + child.lastName)}</h4>
                  <div class="stat-value" style="font-size: 20px;">${child.classId}</div>
                </div>
                <div class="stat-icon blue">👨‍🎓</div>
              </div>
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
                <div class="stat-icon yellow">📊</div>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <div class="grid grid-cols-2">
      <div class="card">
        <div class="card-header"><h3>Upcoming Events</h3></div>
        <div class="card-body">
          ${events.filter(e => new Date(e.date) >= new Date()).slice(0, 5).map(e => `
            <div style="padding: 10px 0; border-bottom: 1px solid var(--ja-border);">
              <div style="font-weight: 600; font-size: 14px; color: var(--ja-black);">${Utils.escapeHtml(e.name)}</div>
              <div style="font-size: 12px; color: var(--ja-gray);">${Utils.formatDate(e.date)}</div>
            </div>
          `).join('') || '<p style="color: var(--ja-gray);">No upcoming events.</p>'}
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h3>Recent Announcements</h3></div>
        <div class="card-body">
          ${announcements.slice(0, 5).map(a => `
            <div style="padding: 10px 0; border-bottom: 1px solid var(--ja-border);">
              <div style="font-weight: 600; font-size: 14px; color: var(--ja-black);">${Utils.escapeHtml(a.title)}</div>
              <div style="font-size: 12px; color: var(--ja-gray); margin-top: 2px;">${Utils.formatDate(a.publishDate)}</div>
            </div>
          `).join('') || '<p style="color: var(--ja-gray);">No announcements.</p>'}
        </div>
      </div>
    </div>
  `;
}

function switchParentChild(childId) {
  document.querySelectorAll('.parent-child-section').forEach(section => {
    section.style.display = section.dataset.child === childId ? 'block' : 'none';
  });
}

function renderFinanceDashboard() {
  const payments = Storage.get(Storage.KEYS.PAYMENTS, []);
  const fees = Storage.get(Storage.KEYS.FEES, []);
  const students = Storage.get(Storage.KEYS.STUDENTS, []);

  const totalFees = fees.reduce((sum, f) => sum + (f.amount || 0), 0);
  const totalPaid = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
  const outstanding = totalFees - totalPaid;
  const todayPayments = payments.filter(p => p.date === new Date().toISOString().split('T')[0]);
  const todayTotal = todayPayments.reduce((sum, p) => sum + (p.amount || 0), 0);

  return `
    <div class="dashboard-welcome">
      <h2>Welcome back, ${Auth.currentUser?.name || 'Finance Officer'} 👋</h2>
      <p>Financial overview for Juilliard Academy.</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-info">
          <h4>Total Expected</h4>
          <div class="stat-value">${Utils.formatCurrency(totalFees)}</div>
        </div>
        <div class="stat-icon blue">💵</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Total Collected</h4>
          <div class="stat-value">${Utils.formatCurrency(totalPaid)}</div>
        </div>
        <div class="stat-icon green">✅</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Outstanding</h4>
          <div class="stat-value">${Utils.formatCurrency(outstanding)}</div>
        </div>
        <div class="stat-icon red">⚠️</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Payments Today</h4>
          <div class="stat-value">${Utils.formatCurrency(todayTotal)}</div>
        </div>
        <div class="stat-icon yellow">💳</div>
      </div>
    </div>

    <div class="quick-actions">
      <button class="quick-action-btn" onclick="Router.navigate('finance')">💳 Record Payment</button>
      <button class="quick-action-btn" onclick="Router.navigate('reports')">📊 View Reports</button>
    </div>
  `;
}

function renderLibrarianDashboard() {
  const books = Storage.get(Storage.KEYS.BOOKS, []);
  const loans = Storage.get(Storage.KEYS.LOANS, []);
  const borrowed = loans.filter(l => l.status === 'Borrowed');
  const overdue = loans.filter(l => l.status === 'Overdue');
  const available = books.reduce((sum, b) => sum + (b.available || 0), 0);

  return `
    <div class="dashboard-welcome">
      <h2>Welcome back, ${Auth.currentUser?.name || 'Librarian'} 👋</h2>
      <p>Library overview and book management.</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-info">
          <h4>Total Books</h4>
          <div class="stat-value">${books.length}</div>
        </div>
        <div class="stat-icon blue">📚</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Available</h4>
          <div class="stat-value">${available}</div>
        </div>
        <div class="stat-icon green">✅</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Borrowed</h4>
          <div class="stat-value">${borrowed.length}</div>
        </div>
        <div class="stat-icon yellow">📖</div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <h4>Overdue</h4>
          <div class="stat-value">${overdue.length}</div>
        </div>
        <div class="stat-icon red">⚠️</div>
      </div>
    </div>

    <div class="quick-actions">
      <button class="quick-action-btn" onclick="Router.navigate('library')">📚 Manage Books</button>
      <button class="quick-action-btn" onclick="Router.navigate('library')">📋 Record Loan</button>
    </div>
  `;
}

function getSubjectName(subjectId) {
  const subjects = Storage.get(Storage.KEYS.SUBJECTS, []);
  const subject = subjects.find(s => s.id === subjectId);
  return subject ? subject.name : subjectId;
}

function attachDashboardEvents() {
  // Events can be attached here if needed
}
