/* ============================================
   JUILLIARD ACADEMY - EVENTS.JS
   Events Management Module
   ============================================ */

function renderEvents() {
  const content = document.getElementById('page-content');
  if (!content) return;

  const events = Storage.get(Storage.KEYS.EVENTS, []);

  content.innerHTML = `
    <div class="page-header">
      <h1>Events</h1>
      <p>Manage school events and activities.</p>
    </div>

    <div class="page-actions">
      <button class="btn btn-primary" onclick="showAddEventModal()">➕ Create Event</button>
    </div>

    <div>
      ${events.map(e => `
        <div class="event-card">
          <div class="event-date">
            <div class="day">${new Date(e.date).getDate()}</div>
            <div class="month">${new Date(e.date).toLocaleDateString('en-US', { month: 'short' })}</div>
          </div>
          <div class="event-info">
            <h4>${Utils.escapeHtml(e.name)}</h4>
            <p>${Utils.escapeHtml(e.description)}</p>
            <div class="event-meta">
              <span>🕐 ${e.startTime} - ${e.endTime}</span>
              <span>📍 ${Utils.escapeHtml(e.location)}</span>
              <span>👥 ${e.audience}</span>
            </div>
          </div>
        </div>
      `).join('') || '<p style="color: var(--ja-gray);">No events found.</p>'}
    </div>
  `;
}

function showAddEventModal() {
  const body = `
    <form id="add-event-form">
      <div class="settings-form-grid">
        <div class="form-group full-width">
          <label class="form-label">Event Name <span class="required">*</span></label>
          <input type="text" name="name" class="form-input" required>
        </div>
        <div class="form-group full-width">
          <label class="form-label">Description</label>
          <textarea name="description" class="form-textarea"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Date <span class="required">*</span></label>
          <input type="date" name="date" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Location</label>
          <input type="text" name="location" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Start Time</label>
          <input type="time" name="startTime" class="form-input" value="09:00">
        </div>
        <div class="form-group">
          <label class="form-label">End Time</label>
          <input type="time" name="endTime" class="form-input" value="16:00">
        </div>
        <div class="form-group">
          <label class="form-label">Audience</label>
          <select name="audience" class="form-select">
            <option value="Entire School">Entire School</option>
            <option value="Students">Students</option>
            <option value="Parents">Parents</option>
            <option value="Teachers">Teachers</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Organizer</label>
          <input type="text" name="organizer" class="form-input">
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveEvent()">Create Event</button>
  `;

  UI.showModal('Create Event', body, footer);
}

function saveEvent() {
  const form = document.getElementById('add-event-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  if (!data.name || !data.date) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const events = Storage.get(Storage.KEYS.EVENTS, []);
  events.push({
    id: Utils.generateId('EVT'),
    ...data
  });

  Storage.set(Storage.KEYS.EVENTS, events);
  UI.closeModal();
  showToast('Event created successfully.', 'success');
  Notifications.create({ title: 'New Event: ' + data.name, message: `${data.name} scheduled for ${Utils.formatDate(data.date)}.`, type: 'Event' });
  renderEvents();
}
