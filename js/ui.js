/* ============================================
   JUILLIARD ACADEMY - UI.JS
   UI Helpers: Modals, Toasts, Confirm
   ============================================ */

const UI = {
  showToast(message, type = 'info', title = '') {
    const container = document.querySelector('.toast-container') || this.createToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ'
    };

    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || 'ℹ'}</span>
      <div class="toast-content">
        ${title ? `<div class="toast-title">${Utils.escapeHtml(title)}</div>` : ''}
        <div class="toast-message">${Utils.escapeHtml(message)}</div>
      </div>
      <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'fadeOut 0.3s ease forwards';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  },

  createToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
  },

  showModal(title, bodyHtml, footerHtml = '') {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal">
        <div class="modal-header">
          <h3>${Utils.escapeHtml(title)}</h3>
          <button class="modal-close" onclick="UI.closeModal()">&times;</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
        ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
      </div>
    `;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('active'));
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) this.closeModal();
    });
    document.addEventListener('keydown', this._escHandler = (e) => {
      if (e.key === 'Escape') this.closeModal();
    });
    return overlay;
  },

  closeModal() {
    const overlay = document.querySelector('.modal-overlay.active');
    if (overlay) {
      overlay.classList.remove('active');
      setTimeout(() => overlay.remove(), 300);
    }
    if (this._escHandler) {
      document.removeEventListener('keydown', this._escHandler);
      this._escHandler = null;
    }
  },

  showConfirm(title, message, onConfirm, confirmText = 'Confirm', isDanger = false) {
    const overlay = document.createElement('div');
    overlay.className = 'confirm-overlay';

    const icon = isDanger ? '🗑️' : '⚠️';
    const btnClass = isDanger ? 'btn-danger' : 'btn-primary';

    overlay.innerHTML = `
      <div class="confirm-dialog">
        <div class="confirm-icon">${icon}</div>
        <div class="confirm-title">${Utils.escapeHtml(title)}</div>
        <div class="confirm-message">${Utils.escapeHtml(message)}</div>
        <div class="confirm-actions">
          <button class="btn btn-secondary" id="confirm-cancel">Cancel</button>
          <button class="btn ${btnClass}" id="confirm-ok">${Utils.escapeHtml(confirmText)}</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('active'));

    overlay.querySelector('#confirm-cancel').addEventListener('click', () => {
      overlay.classList.remove('active');
      setTimeout(() => overlay.remove(), 300);
    });

    overlay.querySelector('#confirm-ok').addEventListener('click', () => {
      overlay.classList.remove('active');
      setTimeout(() => {
        overlay.remove();
        if (onConfirm) onConfirm();
      }, 300);
    });

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        setTimeout(() => overlay.remove(), 300);
      }
    });
  },

  openNotificationPanel() {
    const panel = document.querySelector('.notification-panel');
    if (panel) {
      panel.classList.toggle('active');
      if (panel.classList.contains('active')) {
        Notifications.render();
      }
    }
  },

  toggleUserDropdown() {
    const dropdown = document.querySelector('.topbar-dropdown, .profile-dropdown');
    if (dropdown) dropdown.classList.toggle('active');
  }
};
