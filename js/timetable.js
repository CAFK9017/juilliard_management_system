/* ============================================
   JUILLIARD ACADEMY - TIMETABLE.JS
   Weekly Timetable Module
   ============================================ */

function renderTimetable() {
  const content = document.getElementById('page-content');
  if (!content) return;

  const timetable = Storage.get(Storage.KEYS.TIMETABLE, {});
  const classes = Storage.get(Storage.KEYS.CLASSES, []);
  const subjects = Storage.get(Storage.KEYS.SUBJECTS, []);
  const teachers = Storage.get(Storage.KEYS.TEACHERS, []);

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
  const times = ['08:00', '09:00', '10:00', '11:00', '12:00'];
  const dayLabels = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  content.innerHTML = `
    <div class="page-header">
      <h1>Timetable</h1>
      <p>Weekly class schedule for Grade 8A.</p>
    </div>

    <div class="page-actions">
      <button class="btn btn-primary" onclick="showEditTimetableModal()">✏️ Edit Timetable</button>
    </div>

    <div class="table-container" style="overflow-x: auto;">
      <table class="data-table" style="min-width: 800px;">
        <thead>
          <tr>
            <th>Time</th>
            ${dayLabels.map(d => `<th>${d}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${times.map(time => `
            <tr>
              <td><strong>${time}</strong></td>
              ${days.map(day => {
                const slot = timetable[day]?.[time];
                const subject = slot ? subjects.find(s => s.id === slot.subjectId) : null;
                const teacher = slot ? teachers.find(t => t.id === slot.teacherId) : null;
                return `
                  <td style="min-width: 140px;">
                    ${slot ? `
                      <div style="font-weight: 600; font-size: 13px; color: var(--ja-black);">${subject ? subject.name : slot.subjectId}</div>
                      <div style="font-size: 11px; color: var(--ja-gray);">${teacher ? Utils.escapeHtml(teacher.firstName + ' ' + teacher.lastName) : ''}</div>
                      <div style="font-size: 11px; color: var(--ja-gray);">${slot.room || ''}</div>
                    ` : '<span style="color: var(--ja-gray); font-size: 12px;">-</span>'}
                  </td>
                `;
              }).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function showEditTimetableModal() {
  const timetable = Storage.get(Storage.KEYS.TIMETABLE, {});
  const subjects = Storage.get(Storage.KEYS.SUBJECTS, []);
  const teachers = Storage.get(Storage.KEYS.TEACHERS, []);
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
  const times = ['08:00', '09:00', '10:00', '11:00', '12:00'];

  const body = `
    <div style="max-height: 500px; overflow-y: auto;">
      ${times.map(time => `
        <div style="margin-bottom: 16px; padding: 12px; background: var(--ja-gray-light); border-radius: var(--radius);">
          <strong style="font-size: 14px;">${time}</strong>
          ${days.map(day => {
            const slot = timetable[day]?.[time];
            return `
              <div style="display: flex; align-items: center; gap: 8px; margin-top: 8px; padding: 8px; background: var(--ja-white); border-radius: var(--radius-sm);">
                <span style="font-size: 12px; font-weight: 600; color: var(--ja-gray); min-width: 70px;">${day.charAt(0).toUpperCase() + day.slice(1, 3)}</span>
                <select class="timetable-slot-select" data-day="${day}" data-time="${time}" style="flex: 1; padding: 6px; border: 1px solid var(--ja-border); border-radius: var(--radius-sm); font-size: 13px;">
                  <option value="">-</option>
                  ${subjects.map(s => `<option value="${s.id}" ${slot?.subjectId === s.id ? 'selected' : ''}>${Utils.escapeHtml(s.name)}</option>`).join('')}
                </select>
              </div>
            `;
          }).join('')}
        </div>
      `).join('')}
    </div>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveTimetable()">Save Timetable</button>
  `;

  UI.showModal('Edit Timetable', body, footer);
}

function saveTimetable() {
  const timetable = {};
  const selects = document.querySelectorAll('.timetable-slot-select');

  selects.forEach(select => {
    const day = select.dataset.day;
    const time = select.dataset.time;
    const subjectId = select.value;

    if (!timetable[day]) timetable[day] = {};
    if (subjectId) {
      timetable[day][time] = {
        classId: 'G8A',
        subjectId,
        teacherId: 'T001',
        room: 'Room 201'
      };
    } else {
      timetable[day][time] = null;
    }
  });

  Storage.set(Storage.KEYS.TIMETABLE, timetable);
  UI.closeModal();
  showToast('Timetable updated successfully.', 'success');
  renderTimetable();
}
