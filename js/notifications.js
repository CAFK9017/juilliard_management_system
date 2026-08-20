/* ============================================
   JUILLIARD ACADEMY - NOTIFICATIONS.JS
   Notification System
   ============================================ */

const Notifications = {
  create(data) {
    const notifications = Storage.get(Storage.KEYS.NOTIFICATIONS, []);
    const notification = {
      id: Utils.generateId('NOTIF'),
      ...data,
      timestamp: new Date().toISOString(),
      read: false
    };
    notifications.unshift(notification);
    Storage.set(Storage.KEYS.NOTIFICATIONS, notifications);
    return notification;
  },

  getUnreadCount() {
    const notifications = Storage.get(Storage.KEYS.NOTIFICATIONS, []);
    return notifications.filter(n => !n.read).length;
  },

  markAllRead() {
    const notifications = Storage.get(Storage.KEYS.NOTIFICATIONS, []);
    notifications.forEach(n => n.read = true);
    Storage.set(Storage.KEYS.NOTIFICATIONS, notifications);
    this.updateBadge();
    this.render();
  },

  markRead(id) {
    const notifications = Storage.get(Storage.KEYS.NOTIFICATIONS, []);
    const notif = notifications.find(n => n.id === id);
    if (notif) {
      notif.read = true;
      Storage.set(Storage.KEYS.NOTIFICATIONS, notifications);
      this.updateBadge();
      this.render();
    }
  },

  updateBadge() {
    const badge = document.querySelector('.notification-badge');
    if (badge) {
      const count = this.getUnreadCount();
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  },

  render() {
    const list = document.querySelector('.notification-list');
    if (!list) return;
    const notifications = Storage.get(Storage.KEYS.NOTIFICATIONS, []).slice(0, 50);

    if (notifications.length === 0) {
      list.innerHTML = `
        <div class="empty-state" style="padding: 40px 20px;">
          <div class="empty-icon">🔔</div>
          <h3>No notifications</h3>
          <p>You're all caught up!</p>
        </div>
      `;
      return;
    }

    list.innerHTML = notifications.map(n => `
      <div class="notification-item ${n.read ? '' : 'unread'}" data-id="${n.id}">
        <div class="notification-title">${Utils.escapeHtml(n.title || 'Notification')}</div>
        <div class="notification-text">${Utils.escapeHtml(n.message || '')}</div>
        <div class="notification-time">${Utils.formatDateTime(n.timestamp)}</div>
      </div>
    `).join('');

    list.querySelectorAll('.notification-item').forEach(item => {
      item.addEventListener('click', () => {
        const id = item.dataset.id;
        this.markRead(id);
        if (item.dataset.route) {
          Router.navigate(item.dataset.route);
        }
      });
    });
  }
};
