/* ============================================
   JUILLIARD ACADEMY - AUTH.JS
   Authentication and Permissions
   ============================================ */

const Auth = {
  USERS: [
    { id: 'U001', username: 'admin', password: 'admin123', role: 'Administrator', name: 'Admin User', email: 'admin@juilliard.edu', status: 'active' },
    { id: 'U002', username: 'principal', password: 'principal123', role: 'Principal', name: 'Principal Adeyemi', email: 'principal@juilliard.edu', status: 'active' },
    { id: 'T001', username: 'teacher', password: 'teacher123', role: 'Teacher', name: 'Mrs. Williams', email: 'williams@juilliard.edu', status: 'active' },
    { id: 'JA001', username: 'student', password: 'student123', role: 'Student', name: 'Alex Johnson', email: 'alex@juilliard.edu', status: 'active' },
    { id: 'P001', username: 'parent', password: 'parent123', role: 'Parent', name: 'John Johnson', email: 'john@juilliard.edu', status: 'active' },
    { id: 'U006', username: 'finance', password: 'finance123', role: 'Finance', name: 'Mr. Okonkwo', email: 'finance@juilliard.edu', status: 'active' },
    { id: 'U007', username: 'librarian', password: 'librarian123', role: 'Librarian', name: 'Ms. Bakare', email: 'library@juilliard.edu', status: 'active' }
  ],

  PERMISSIONS: {
    Administrator: [
      'dashboard', 'students.read', 'students.create', 'students.update', 'students.archive',
      'teachers.read', 'teachers.create', 'teachers.update',
      'parents.read', 'parents.create', 'parents.update',
      'classes.read', 'classes.create', 'classes.update',
      'subjects.read', 'subjects.create', 'subjects.update',
      'attendance.read', 'attendance.write',
      'results.read', 'results.create', 'results.update', 'results.approve',
      'assignments.read', 'assignments.create', 'assignments.update',
      'timetable.read', 'timetable.update',
      'exams.read', 'exams.create', 'exams.update',
      'admissions.read', 'admissions.create', 'admissions.update',
      'finance.read', 'finance.write',
      'library.read', 'library.write',
      'announcements.read', 'announcements.create', 'announcements.update',
      'events.read', 'events.create', 'events.update',
      'reports.read', 'reports.export',
      'settings.read', 'settings.update',
      'profile.read'
    ],
    Principal: [
      'dashboard', 'students.read', 'teachers.read', 'parents.read',
      'classes.read', 'subjects.read', 'attendance.read', 'results.read',
      'assignments.read', 'timetable.read', 'exams.read',
      'finance.read', 'library.read', 'announcements.read', 'events.read',
      'reports.read', 'profile.read'
    ],
    Teacher: [
      'dashboard', 'students.read', 'attendance.read', 'attendance.write',
      'results.read', 'results.create', 'results.update',
      'assignments.read', 'assignments.create', 'assignments.update',
      'timetable.read', 'exams.read', 'announcements.read', 'profile.read'
    ],
    Student: [
      'dashboard', 'attendance.read', 'results.read', 'assignments.read',
      'timetable.read', 'announcements.read', 'profile.read'
    ],
    Parent: [
      'dashboard', 'children.read', 'children.attendance', 'children.results',
      'children.assignments', 'children.fees', 'announcements.read', 'events.read', 'profile.read'
    ],
    Finance: [
      'dashboard', 'finance.read', 'finance.write', 'students.read', 'reports.read', 'profile.read'
    ],
    Librarian: [
      'dashboard', 'library.read', 'library.write', 'students.read', 'profile.read'
    ]
  },

  currentUser: null,

  init() {
    const stored = Storage.get(Storage.KEYS.CURRENT_USER, null);
    if (stored) {
      this.currentUser = stored;
    }
  },

  login(username, password) {
    const user = this.USERS.find(u => u.username === username && u.password === password && u.status === 'active');
    if (user) {
      this.currentUser = { id: user.id, username: user.username, role: user.role, name: user.name, email: user.email };
      Storage.set(Storage.KEYS.CURRENT_USER, this.currentUser);
      return { success: true, user: this.currentUser };
    }
    return { success: false, message: 'Invalid username or password' };
  },

  logout() {
    this.currentUser = null;
    Storage.remove(Storage.KEYS.CURRENT_USER);
  },

  isLoggedIn() {
    return this.currentUser !== null;
  },

  hasPermission(permission) {
    if (!this.currentUser) return false;
    const perms = this.PERMISSIONS[this.currentUser.role] || [];
    return perms.includes(permission) || perms.includes('*');
  },

  canAccess(route) {
    const routePermissions = {
      'dashboard': 'dashboard',
      'students': 'students.read',
      'teachers': 'teachers.read',
      'parents': 'parents.read',
      'classes': 'classes.read',
      'subjects': 'subjects.read',
      'attendance': 'attendance.read',
      'results': 'results.read',
      'assignments': 'assignments.read',
      'timetable': 'timetable.read',
      'examinations': 'exams.read',
      'admissions': 'admissions.read',
      'finance': 'finance.read',
      'library': 'library.read',
      'announcements': 'announcements.read',
      'events': 'events.read',
      'reports': 'reports.read',
      'settings': 'settings.read',
      'profile': 'profile.read'
    };
    const required = routePermissions[route] || route;
    return this.hasPermission(required);
  },

  getRoleDisplayName(role) {
    const map = {
      'Administrator': 'Administrator',
      'Principal': 'Principal',
      'Teacher': 'Teacher',
      'Student': 'Student',
      'Parent': 'Parent/Guardian',
      'Finance': 'Finance Officer',
      'Librarian': 'Librarian'
    };
    return map[role] || role;
  }
};
