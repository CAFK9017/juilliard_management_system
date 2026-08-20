/* ============================================
   JUILLIARD ACADEMY - ATTENDANCE.JS
   Attendance Management Module
   ============================================ */

function renderAttendance() {
  const content = document.getElementById('page-content');
  if (!content) return;

  const classes = Storage.get(Storage.KEYS.CLASSES, []);

  content.innerHTML = `
    <div class="page-header">
      <h1>Attendance</h1>
      <p>Record and manage student attendance.</p>
    </div>

    <div class="filters-bar">
      <div class="filter-group">
        <label>Class</label>
        <select id="attendance-class-select" onchange="loadAttendanceRoster()">
          <option value="">Select Class</option>
          ${classes.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
        </select>
      </div>
      <div class="filter-group">
        <label>Date</label>
        <input type="date" id="attendance-date" value="${new Date().toISOString().split('T')[0]}" onchange="loadAttendanceRoster()">
      </div>
    </div>

    <div id="attendance-container"></div>
  `;
}

function loadAttendanceRoster() {
  const classId = document.getElementById('attendance-class-select')?.value;
  const date = document.getElementById('attendance-date')?.value;
  const container = document.getElementById('attendance-container');

  if (!classId || !date) {
    container.innerHTML = '<div class="empty-state"><h3>Select a class and date to take attendance.</h3></div>';
    return;
  }

  const students = Storage.get(Storage.KEYS.STUDENTS, []).filter(s => s.classId === classId && s.status === 'Active');
  const existing = Storage.get(Storage.KEYS.ATTENDANCE, []).filter(a => a.classId === classId && a.date === date);

  if (students.length === 0) {
    container.innerHTML = '<div class="empty-state"><h3>No students in this class.</h3></div>';
    return;
  }

  const attendanceMap = {};
  existing.forEach(a => { attendanceMap[a.studentId] = a.status; });

  container.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h3>Take Attendance - ${date}</h3>
        <div style="display: flex; gap: 8px;">
          <button class="btn btn-sm btn-secondary" onclick="markAllPresent('${classId}', '${date}')">Mark All Present</button>
          <button class="btn btn-sm btn-primary" onclick="saveAttendance('${classId}', '${date}')">Save Attendance</button>
        </div>
      </div>
      <div class="card-body">
        <div class="attendance-grid" id="attendance-roster">
          ${students.map(s => {
            const current = attendanceMap[s.id] || '';
            return `
              <div class="attendance-student-card" data-student="${s.id}">
                <div class="student-name">${Utils.escapeHtml(s.firstName + ' ' + s.lastName)}</div>
                <div class="student-id">${s.id}</div>
                <div class="status-btns">
                  <button class="status-btn present ${current === 'Present' ? 'selected' : ''}" onclick="setAttendanceStatus(this, 'Present')">P</button>
                  <button class="status-btn absent ${current === 'Absent' ? 'selected' : ''}" onclick="setAttendanceStatus(this, 'Absent')">A</button>
                  <button class="status-btn late ${current === 'Late' ? 'selected' : ''}" onclick="setAttendanceStatus(this, 'Late')">L</button>
                  <button class="status-btn excused ${current === 'Excused' ? 'selected' : ''}" onclick="setAttendanceStatus(this, 'Excused')">E</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function setAttendanceStatus(btn, status) {
  const card = btn.closest('.attendance-student-card');
  card.querySelectorAll('.status-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function markAllPresent(classId, date) {
  document.querySelectorAll('#attendance-roster .attendance-student-card').forEach(card => {
    card.querySelectorAll('.status-btn').forEach(b => b.classList.remove('selected'));
    card.querySelector('.status-btn.present').classList.add('selected');
  });
}

function saveAttendance(classId, date) {
  const cards = document.querySelectorAll('#attendance-roster .attendance-student-card');
  const attendance = Storage.get(Storage.KEYS.ATTENDANCE, []);
  const today = new Date().toISOString();

  cards.forEach(card => {
    const studentId = card.dataset.student;
    const selected = card.querySelector('.status-btn.selected');
    const status = selected ? selected.textContent === 'P' ? 'Present' : selected.textContent === 'A' ? 'Absent' : selected.textContent === 'L' ? 'Late' : 'Excused' : 'Present';

    const existing = attendance.find(a => a.studentId === studentId && a.classId === classId && a.date === date);
    if (existing) {
      existing.status = status;
      existing.note = '';
    } else {
      attendance.push({
        id: Utils.generateId('ATT'),
        studentId,
        classId,
        date,
        status,
        note: ''
      });
    }
  });

  Storage.set(Storage.KEYS.ATTENDANCE, attendance);
  showToast('Attendance saved successfully.', 'success');
  Notifications.create({ title: 'Attendance Recorded', message: `Attendance for ${classId} on ${date} has been saved.`, type: 'Attendance' });
}
