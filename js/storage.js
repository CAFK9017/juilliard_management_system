/* ============================================
   JUILLIARD ACADEMY - STORAGE.JS
   localStorage Utility Layer
   ============================================ */

const Storage = {
  KEYS: {
    USERS: 'ja_users',
    STUDENTS: 'ja_students',
    PARENTS: 'ja_parents',
    TEACHERS: 'ja_teachers',
    CLASSES: 'ja_classes',
    SUBJECTS: 'ja_subjects',
    ENROLLMENTS: 'ja_enrollments',
    ATTENDANCE: 'ja_attendance',
    RESULTS: 'ja_results',
    ASSIGNMENTS: 'ja_assignments',
    TIMETABLE: 'ja_timetable',
    EXAMS: 'ja_exams',
    ADMISSIONS: 'ja_admissions',
    FEES: 'ja_fees',
    PAYMENTS: 'ja_payments',
    ANNOUNCEMENTS: 'ja_announcements',
    EVENTS: 'ja_events',
    BOOKS: 'ja_books',
    LOANS: 'ja_loans',
    ACHIEVEMENTS: 'ja_achievements',
    NOTIFICATIONS: 'ja_notifications',
    SETTINGS: 'ja_settings',
    AUDIT_LOGS: 'ja_audit_logs',
    CURRENT_USER: 'ja_current_user',
    THEME: 'ja_theme',
    ACADEMIC_YEAR: 'ja_academic_year',
    ACADEMIC_TERM: 'ja_academic_term'
  },

  get(key, fallback = []) {
    try {
      const stored = localStorage.getItem(key);
      if (!stored) return fallback;
      return JSON.parse(stored);
    } catch (error) {
      console.error(`Failed to parse ${key}`, error);
      return fallback;
    }
  },

  set(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error(`Failed to save ${key}`, error);
      showToast('Storage error. Browser storage may be full.', 'error');
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Failed to remove ${key}`, error);
    }
  },

  clear() {
    try {
      Object.values(this.KEYS).forEach(key => {
        if (key !== this.KEYS.CURRENT_USER) {
          localStorage.removeItem(key);
        }
      });
    } catch (error) {
      console.error('Failed to clear storage', error);
    }
  },

  exportAll() {
    const data = {};
    Object.entries(this.KEYS).forEach(([name, key]) => {
      data[key] = this.get(key, null);
    });
    return data;
  },

  importAll(data) {
    Object.entries(data).forEach(([key, value]) => {
      if (value !== null) {
        this.set(key, value);
      }
    });
  }
};
