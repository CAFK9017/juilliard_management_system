/* ============================================
   JUILLIARD ACADEMY - ROUTER.JS
   Hash-based Routing
   ============================================ */

const Router = {
  routes: {},
  currentRoute: null,

  init() {
    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('DOMContentLoaded', () => this.handleRoute());
  },

  register(path, handler) {
    this.routes[path] = handler;
  },

  handleRoute() {
    const hash = window.location.hash.replace('#', '') || 'dashboard';
    const [route, ...params] = hash.split('/');
    this.currentRoute = route;

    if (!Auth.isLoggedIn() && route !== 'login') {
      window.location.hash = 'login';
      return;
    }

    if (Auth.isLoggedIn() && route === 'login') {
      window.location.hash = 'dashboard';
      return;
    }

    if (!Auth.canAccess(route)) {
      window.location.hash = 'dashboard';
      showToast('You do not have permission to access this page.', 'error');
      return;
    }

    const handler = this.routes[route];
    if (handler) {
      handler(params);
    } else {
      this.routes['dashboard'](params);
    }

    this.updateNavState(route);
  },

  updateNavState(route) {
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.route === route);
    });
  },

  navigate(path) {
    window.location.hash = path;
  }
};
