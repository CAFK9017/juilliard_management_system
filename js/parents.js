/* ============================================
   JUILLIARD ACADEMY - PARENTS.JS
   Parent Management Module
   ============================================ */

function renderParents() {
  const content = document.getElementById('page-content');
  if (!content) return;

  const parents = Storage.get(Storage.KEYS.PARENTS, []);
  const students = Storage.get(Storage.KEYS.STUDENTS, []);

  content.innerHTML = `
    <div class="page-header">
      <h1>Parents & Guardians</h1>
      <p>Manage parent and guardian information.</p>
    </div>

    <div class="page-actions">
      <button class="btn btn-primary" onclick="showAddParentModal()">➕ Add Parent</button>
    </div>

    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Parent/Guardian</th>
            <th>ID</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Linked Students</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${parents.map(p => {
            const linked = students.filter(s => s.parentId === p.id);
            return `
              <tr>
                <td>
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <div style="width: 36px; height: 36px; border-radius: 50%; background: var(--success-light); color: var(--success); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px; flex-shrink: 0;">
                      ${Utils.getInitials(p.firstName, p.lastName)}
                    </div>
                    <span style="font-weight: 600;">${Utils.escapeHtml(p.firstName + ' ' + p.lastName)}</span>
                  </div>
                </td>
                <td><code style="background: var(--ja-gray-light); padding: 2px 8px; border-radius: 4px; font-size: 12px;">${p.id}</code></td>
                <td>${Utils.escapeHtml(p.email || '-')}</td>
                <td>${Utils.escapeHtml(p.phone || '-')}</td>
                <td>${linked.map(s => `${s.firstName} ${s.lastName} (${s.classId})`).join('<br>') || '-'}</td>
                <td><span class="badge ${p.status === 'Active' ? 'badge-success' : 'badge-gray'}">${p.status}</span></td>
                <td>
                  <button class="btn btn-sm btn-secondary" onclick="showEditParentModal('${p.id}')">Edit</button>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function showAddParentModal() {
  const body = `
    <form id="add-parent-form">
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
          <label class="form-label">Relationship</label>
          <select name="relationship" class="form-select">
            <option value="Father">Father</option>
            <option value="Mother">Mother</option>
            <option value="Guardian">Guardian</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Address</label>
          <input type="text" name="address" class="form-input">
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveParent()">Save Parent</button>
  `;

  UI.showModal('Add Parent', body, footer);
}

function saveParent() {
  const form = document.getElementById('add-parent-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  if (!data.firstName || !data.lastName) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const parents = Storage.get(Storage.KEYS.PARENTS, []);
  const maxNum = parents.reduce((max, p) => {
    const num = parseInt(p.id.replace('P', ''), 10);
    return num > max ? num : max;
  }, 0);

  parents.push({
    id: `P${String(maxNum + 1).padStart(3, '0')}`,
    ...data,
    status: 'Active'
  });

  Storage.set(Storage.KEYS.PARENTS, parents);
  UI.closeModal();
  showToast('Parent added successfully.', 'success');
  renderParents();
}

function showEditParentModal(parentId) {
  const parents = Storage.get(Storage.KEYS.PARENTS, []);
  const parent = parents.find(p => p.id === parentId);
  if (!parent) return;

  const body = `
    <form id="edit-parent-form">
      <div class="settings-form-grid">
        <div class="form-group">
          <label class="form-label">First Name <span class="required">*</span></label>
          <input type="text" name="firstName" class="form-input" value="${Utils.escapeHtml(parent.firstName || '')}" required>
        </div>
        <div class="form-group">
          <label class="form-label">Last Name <span class="required">*</span></label>
          <input type="text" name="lastName" class="form-input" value="${Utils.escapeHtml(parent.lastName || '')}" required>
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input type="email" name="email" class="form-input" value="${Utils.escapeHtml(parent.email || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Phone</label>
          <input type="text" name="phone" class="form-input" value="${Utils.escapeHtml(parent.phone || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Relationship</label>
          <select name="relationship" class="form-select">
            ${['Father', 'Mother', 'Guardian', 'Other'].map(s => `<option value="${s}" ${parent.relationship === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Address</label>
          <input type="text" name="address" class="form-input" value="${Utils.escapeHtml(parent.address || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">Status</label>
          <select name="status" class="form-select">
            ${['Active', 'Inactive'].map(s => `<option value="${s}" ${parent.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="updateParent('${parentId}')">Update Parent</button>
  `;

  UI.showModal('Edit Parent', body, footer);
}

function updateParent(parentId) {
  const form = document.getElementById('edit-parent-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  const parents = Storage.get(Storage.KEYS.PARENTS, []);
  const index = parents.findIndex(p => p.id === parentId);
  if (index !== -1) {
    parents[index] = { ...parents[index], ...data };
    Storage.set(Storage.KEYS.PARENTS, parents);
    UI.closeModal();
    showToast('Parent updated successfully.', 'success');
    renderParents();
  }
}
