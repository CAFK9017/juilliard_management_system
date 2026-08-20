/* ============================================
   JUILLIARD ACADEMY - APP.JS
   Main Application Initialization
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = Storage.get(Storage.KEYS.THEME, 'light');
  document.body.setAttribute('data-theme', savedTheme);

  Auth.init();
  Data.seed();

  if (Auth.isLoggedIn()) {
    showApp();
  } else {
    showLogin();
  }

  setupLoginForm();
  setupSearch();
  setupDropdowns();
});

function showLogin() {
  document.getElementById('login-screen').classList.remove('hidden');
  document.getElementById('app-container').classList.add('hidden');
  const usernameInput = document.getElementById('login-username');
  if (usernameInput) usernameInput.focus();
}

function showApp() {
  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('app-container').classList.remove('hidden');
  buildSidebar();
  updateUserInfo();
  registerRoutes();
  Router.init();
  Router.handleRoute();
  Notifications.updateBadge();
}

function setupLoginForm() {
  const form = document.getElementById('login-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;

    document.querySelectorAll('.form-error').forEach(el => el.classList.remove('visible'));
    document.querySelectorAll('.form-input').forEach(el => el.classList.remove('error'));

    let hasError = false;
    if (!username) {
      document.getElementById('login-username').classList.add('error');
      document.getElementById('login-username-error').classList.add('visible');
      hasError = true;
    }
    if (!password) {
      document.getElementById('login-password').classList.add('error');
      document.getElementById('login-password-error').classList.add('visible');
      hasError = true;
    }
    if (hasError) return;

    const result = Auth.login(username, password);
    if (result.success) {
      showToast(`Welcome back, ${result.user.name}!`, 'success');
      showApp();
    } else {
      showToast(result.message, 'error');
    }
  });
}

function fillDemo(username) {
  document.getElementById('login-username').value = username;
  const password = username === 'admin' ? 'admin123' :
                   username === 'principal' ? 'principal123' :
                   username === 'teacher' ? 'teacher123' :
                   username === 'student' ? 'student123' :
                   username === 'parent' ? 'parent123' :
                   username === 'finance' ? 'finance123' : 'librarian123';
  document.getElementById('login-password').value = password;
  document.getElementById('login-form').dispatchEvent(new Event('submit'));
}

function togglePasswordVisibility() {
  const input = document.getElementById('login-password');
  input.type = input.type === 'password' ? 'text' : 'password';
}

function handleLogout() {
  Auth.logout();
  showToast('You have been logged out.', 'info');
  showLogin();
}

function updateUserInfo() {
  const user = Auth.currentUser;
  if (!user) return;
  const initials = Utils.getInitials(user.name, '');
  document.getElementById('sidebar-avatar').textContent = initials;
  document.getElementById('sidebar-name').textContent = user.name;
  document.getElementById('sidebar-role').textContent = Auth.getRoleDisplayName(user.role);
  document.getElementById('topbar-avatar').textContent = initials;
  document.getElementById('topbar-name').textContent = user.name;
  document.getElementById('topbar-role').textContent = Auth.getRoleDisplayName(user.role);
}

function buildSidebar() {
  const nav = document.getElementById('sidebar-nav');
  if (!nav) return;

  const role = Auth.currentUser?.role || 'Administrator';
  const sections = getNavSections(role);

  nav.innerHTML = sections.map(section => `
    <div class="nav-section">
      <div class="nav-section-title">${section.title}</div>
      ${section.items.map(item => `
        <a href="#${item.route}" class="nav-item ${item.route === 'dashboard' ? 'active' : ''}" data-route="${item.route}">
          <span class="nav-icon">${item.icon}</span>
          <span>${item.label}</span>
          ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
        </a>
      `).join('')}
    </div>
  `).join('');
}

function getNavSections(role) {
  const isAdmin = role === 'Administrator';
  const isPrincipal = role === 'Principal';
  const isTeacher = role === 'Teacher';
  const isStudent = role === 'Student';
  const isParent = role === 'Parent';
  const isFinance = role === 'Finance';
  const isLibrarian = role === 'Librarian';

  const sections = [];

  if (isAdmin || isPrincipal || isTeacher || isStudent || isParent || isFinance || isLibrarian) {
    sections.push({
      title: 'MAIN',
      items: [{ route: 'dashboard', icon: '📊', label: 'Dashboard' }]
    });
  }

  if (isAdmin || isPrincipal || isTeacher) {
    sections.push({
      title: 'ACADEMIC',
      items: [
        { route: 'students', icon: '👨‍🎓', label: 'Students' },
        { route: 'teachers', icon: '👩‍🏫', label: 'Teachers' },
        { route: 'classes', icon: '🏫', label: 'Classes' },
        { route: 'subjects', icon: '📚', label: 'Subjects' },
        { route: 'attendance', icon: '📋', label: 'Attendance' },
        { route: 'results', icon: '📝', label: 'Results' },
        { route: 'assignments', icon: '📄', label: 'Assignments' },
        { route: 'timetable', icon: '📅', label: 'Timetable' },
        { route: 'examinations', icon: '🎓', label: 'Examinations' }
      ]
    });
  }

  if (isAdmin || isPrincipal) {
    sections.push({
      title: 'ADMINISTRATION',
      items: [
        { route: 'admissions', icon: '📥', label: 'Admissions' },
        { route: 'parents', icon: '👨‍👩‍👧', label: 'Parents' },
        { route: 'announcements', icon: '📢', label: 'Announcements' },
        { route: 'events', icon: '🎉', label: 'Events' }
      ]
    });
  }

  if (isAdmin || isFinance) {
    sections.push({
      title: 'FINANCE',
      items: [
        { route: 'finance', icon: '💰', label: 'Finance' }
      ]
    });
  }

  if (isAdmin || isLibrarian) {
    sections.push({
      title: 'RESOURCES',
      items: [
        { route: 'library', icon: '📖', label: 'Library' }
      ]
    });
  }

  if (isAdmin || isPrincipal) {
    sections.push({
      title: 'REPORTS',
      items: [
        { route: 'reports', icon: '📊', label: 'Reports' }
      ]
    });
  }

  if (isAdmin) {
    sections.push({
      title: 'SYSTEM',
      items: [
        { route: 'settings', icon: '⚙️', label: 'Settings' }
      ]
    });
  }

  return sections;
}

function registerRoutes() {
  Router.register('dashboard', renderDashboard);
  Router.register('students', renderStudents);
  Router.register('teachers', renderTeachers);
  Router.register('parents', renderParents);
  Router.register('classes', renderClasses);
  Router.register('subjects', renderSubjects);
  Router.register('academics', renderAcademics);
  Router.register('attendance', renderAttendance);
  Router.register('results', renderResults);
  Router.register('assignments', renderAssignments);
  Router.register('timetable', renderTimetable);
  Router.register('examinations', renderExaminations);
  Router.register('admissions', renderAdmissions);
  Router.register('finance', renderFinance);
  Router.register('library', renderLibrary);
  Router.register('announcements', renderAnnouncements);
  Router.register('events', renderEvents);
  Router.register('reports', renderReports);
  Router.register('settings', renderSettings);
  Router.register('profile', () => {
    Router.navigate('dashboard');
    showToast('Profile page coming soon.', 'info');
  });
}

function setupSearch() {
  const searchInput = document.getElementById('global-search');
  if (!searchInput) return;

  const debouncedSearch = Utils.debounce((query) => {
    const results = performSearch(query);
    renderSearchResults(results, query);
  }, 300);

  searchInput.addEventListener('input', (e) => {
    debouncedSearch(e.target.value);
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchInput.value = '';
      document.getElementById('search-results').classList.remove('active');
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box')) {
      document.getElementById('search-results').classList.remove('active');
    }
  });
}

function performSearch(query) {
  if (!query || query.trim().length < 2) return [];
  const results = [];

  if (Auth.hasPermission('students.read')) {
    const students = Storage.get(Storage.KEYS.STUDENTS, []);
    const matched = Utils.searchRecords(students, query, ['firstName', 'lastName', 'id', 'admissionNumber']);
    matched.forEach(s => {
      results.push({ type: 'Students', title: `${s.firstName} ${s.lastName}`, subtitle: `${s.id} - ${s.classId}`, route: `students/${s.id}` });
    });
  }

  if (Auth.hasPermission('teachers.read')) {
    const teachers = Storage.get(Storage.KEYS.TEACHERS, []);
    const matched = Utils.searchRecords(teachers, query, ['firstName', 'lastName', 'id', 'staffId']);
    matched.forEach(t => {
      results.push({ type: 'Teachers', title: `${t.firstName} ${t.lastName}`, subtitle: `${t.department}`, route: `teachers/${t.id}` });
    });
  }

  if (Auth.hasPermission('finance.read')) {
    const students = Storage.get(Storage.KEYS.STUDENTS, []);
    const matched = Utils.searchRecords(students, query, ['firstName', 'lastName', 'id', 'admissionNumber']);
    matched.forEach(s => {
      results.push({ type: 'Finance', title: `${s.firstName} ${s.lastName}`, subtitle: `Student Fees`, route: `finance` });
    });
  }

  if (Auth.hasPermission('announcements.read')) {
    const announcements = Storage.get(Storage.KEYS.ANNOUNCEMENTS, []);
    const matched = Utils.searchRecords(announcements, query, ['title', 'message']);
    matched.forEach(a => {
      results.push({ type: 'Announcements', title: a.title, subtitle: a.audience, route: 'announcements' });
    });
  }

  return results.slice(0, 20);
}

function renderSearchResults(results, query) {
  const dropdown = document.getElementById('search-results');
  if (!query || query.trim().length < 2 || results.length === 0) {
    dropdown.classList.remove('active');
    return;
  }

  const grouped = results.reduce((acc, r) => {
    if (!acc[r.type]) acc[r.type] = [];
    acc[r.type].push(r);
    return acc;
  }, {});

  dropdown.innerHTML = Object.entries(grouped).map(([type, items]) => `
    <div class="search-result-group">
      <div class="search-result-group-title">${type}</div>
      ${items.map(item => `
        <div class="search-result-item" onclick="Router.navigate('${item.route}')">
          <div class="result-title">${Utils.escapeHtml(item.title)}</div>
          <div class="result-subtitle">${Utils.escapeHtml(item.subtitle)}</div>
        </div>
      `).join('')}
    </div>
  `).join('');

  dropdown.classList.add('active');
}

function setupDropdowns() {
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.topbar-user') && !e.target.closest('.topbar-dropdown')) {
      const dropdown = document.getElementById('topbar-dropdown');
      if (dropdown) dropdown.classList.remove('active');
    }
  });
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('active');
}

function toggleUserDropdown() {
  const dropdown = document.getElementById('topbar-dropdown');
  if (dropdown) dropdown.classList.toggle('active');
}
