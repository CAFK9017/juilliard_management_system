/* ============================================
   JUILLIARD ACADEMY - ANNOUNCEMENTS.JS
   Announcements Module
   ============================================ */

function renderAnnouncements() {
  const content = document.getElementById('page-content');
  if (!content) return;

  const announcements = Storage.get(Storage.KEYS.ANNOUNCEMENTS, []);

  content.innerHTML = `
    <div class="page-header">
      <h1>Announcements</h1>
      <p>View and manage school announcements.</p>
    </div>

    <div class="page-actions">
      ${Auth.hasPermission('announcements.create') ? '<button class="btn btn-primary" onclick="showAddAnnouncementModal()">➕ Create Announcement</button>' : ''}
    </div>

    <div>
      ${announcements.map(a => `
        <div class="announcement-card priority-${a.priority.toLowerCase()}">
          <h4>${Utils.escapeHtml(a.title)}</h4>
          <p>${Utils.escapeHtml(a.message)}</p>
          <div class="announcement-meta">
            <span>Audience: ${a.audience}</span>
            <span>Published: ${Utils.formatDate(a.publishDate)}</span>
            <span>Priority: ${a.priority}</span>
          </div>
        </div>
      `).join('') || '<p style="color: var(--ja-gray);">No announcements found.</p>'}
    </div>
  `;
}

function showAddAnnouncementModal() {
  const body = `
    <form id="add-announcement-form">
      <div class="settings-form-grid">
        <div class="form-group full-width">
          <label class="form-label">Title <span class="required">*</span></label>
          <input type="text" name="title" class="form-input" required>
        </div>
        <div class="form-group full-width">
          <label class="form-label">Message <span class="required">*</span></label>
          <textarea name="message" class="form-textarea" required></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Audience</label>
          <select name="audience" class="form-select">
            <option value="Entire School">Entire School</option>
            <option value="Students">Students</option>
            <option value="Parents">Parents</option>
            <option value="Teachers">Teachers</option>
            <option value="Staff">Staff</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Priority</label>
          <select name="priority" class="form-select">
            <option value="Normal">Normal</option>
            <option value="Important">Important</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Publish Date</label>
          <input type="date" name="publishDate" class="form-input" value="${new Date().toISOString().split('T')[0]}">
        </div>
        <div class="form-group">
          <label class="form-label">Expiry Date</label>
          <input type="date" name="expiryDate" class="form-input">
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveAnnouncement()">Publish Announcement</button>
  `;

  UI.showModal('Create Announcement', body, footer);
}

function saveAnnouncement() {
  const form = document.getElementById('add-announcement-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  if (!data.title || !data.message) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const announcements = Storage.get(Storage.KEYS.ANNOUNCEMENTS, []);
  announcements.unshift({
    id: Utils.generateId('ANN'),
    ...data,
    createdBy: Auth.currentUser?.id || ''
  });

  Storage.set(Storage.KEYS.ANNOUNCEMENTS, announcements);
  UI.closeModal();
  showToast('Announcement published successfully.', 'success');
  Notifications.create({ title: data.title, message: data.message, type: 'Announcement' });
  renderAnnouncements();
}
