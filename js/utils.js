/* ============================================
   JUILLIARD ACADEMY - UTILS.JS
   Utility Functions
   ============================================ */

const Utils = {
  generateId(prefix) {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 5).toUpperCase();
    return `${prefix}${timestamp}${random}`;
  },

  generateStudentId() {
    const students = Storage.get(Storage.KEYS.STUDENTS, []);
    const maxNum = students.reduce((max, s) => {
      const num = parseInt(s.id.replace('JA', ''), 10);
      return num > max ? num : max;
    }, 0);
    return `JA${String(maxNum + 1).padStart(3, '0')}`;
  },

  generatePaymentId() {
    const payments = Storage.get(Storage.KEYS.PAYMENTS, []);
    const maxNum = payments.reduce((max, p) => {
      const num = parseInt(p.id.replace('PAY', ''), 10);
      return num > max ? num : max;
    }, 0);
    return `PAY${String(maxNum + 1).padStart(3, '0')}`;
  },

  generateResultId() {
    const results = Storage.get(Storage.KEYS.RESULTS, []);
    const maxNum = results.reduce((max, r) => {
      const num = parseInt(r.id.replace('RES', ''), 10);
      return num > max ? num : max;
    }, 0);
    return `RES${String(maxNum + 1).padStart(3, '0')}`;
  },

  generateLoanId() {
    const loans = Storage.get(Storage.KEYS.LOANS, []);
    const maxNum = loans.reduce((max, l) => {
      const num = parseInt(l.id.replace('LOAN', ''), 10);
      return num > max ? num : max;
    }, 0);
    return `LOAN${String(maxNum + 1).padStart(3, '0')}`;
  },

  formatDate(dateStr) {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  },

  formatDateTime(dateStr) {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  },

  formatCurrency(amount) {
    const settings = Storage.get(Storage.KEYS.SETTINGS, {});
    const symbol = settings.currencySymbol || '₦';
    const code = settings.currencyCode || 'NGN';
    const num = parseFloat(amount) || 0;
    if (code === 'USD') return `${symbol}${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    return `${symbol}${num.toLocaleString()}`;
  },

  isToday(dateStr) {
    if (!dateStr) return false;
    const today = new Date();
    const date = new Date(dateStr);
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  },

  isOverdue(dateStr) {
    if (!dateStr) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const date = new Date(dateStr);
    return date < today;
  },

  daysBetween(dateStr1, dateStr2) {
    const d1 = new Date(dateStr1);
    const d2 = new Date(dateStr2);
    const diff = Math.abs(d2 - d1);
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  },

  getMonthName(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'long' });
  },

  getInitials(firstName, lastName) {
    return `${(firstName || '').charAt(0)}${(lastName || '').charAt(0)}`.toUpperCase();
  },

  calculateGrade(total, maxScore = 100) {
    const settings = Storage.get(Storage.KEYS.SETTINGS, {});
    const scale = settings.gradingScale || [
      { min: 80, max: 100, grade: 'A', remark: 'Excellent' },
      { min: 70, max: 79, grade: 'B', remark: 'Very Good' },
      { min: 60, max: 69, grade: 'C', remark: 'Good' },
      { min: 50, max: 59, grade: 'D', remark: 'Pass' },
      { min: 40, max: 49, grade: 'E', remark: 'Weak Pass' },
      { min: 0, max: 39, grade: 'F', remark: 'Fail' }
    ];

    const percentage = (total / maxScore) * 100;
    for (const s of scale) {
      if (percentage >= s.min && percentage <= s.max) {
        return { grade: s.grade, remark: s.remark };
      }
    }
    return { grade: 'F', remark: 'Fail' };
  },

  calculateAttendancePercentage(records) {
    if (!records || records.length === 0) return 0;
    const present = records.filter(r => r.status === 'Present').length;
    return Math.round((present / records.length) * 100);
  },

  calculateAverage(scores) {
    if (!scores || scores.length === 0) return 0;
    const sum = scores.reduce((acc, s) => acc + (s.total || 0), 0);
    return Math.round((sum / scores.length) * 10) / 10;
  },

  getGradeClass(grade) {
    const map = { A: 'grade-a', B: 'grade-b', C: 'grade-c', D: 'grade-d', E: 'grade-e', F: 'grade-f' };
    return map[grade] || 'grade-f';
  },

  searchRecords(records, query, fields) {
    if (!query || !query.trim()) return records;
    const normalized = query.toLowerCase().trim();
    return records.filter(record =>
      fields.some(field =>
        String(record[field] ?? '').toLowerCase().includes(normalized)
      )
    );
  },

  debounce(fn, delay) {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => fn(...args), delay);
    };
  },

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
};
