/**
 * Northwind Studio Dashboard - Demo Interactions
 * All data is fictional and stored in memory only.
 * No backend, no persistence, no external API calls.
 */

(() => {
  'use strict';

  // -------------------------------------------------------
  // Mock data (fictional)
  // -------------------------------------------------------
  const projects = [
    {
      id: 'p1',
      name: 'Brand Refresh',
      category: 'Brand Identity',
      client: 'Oak & Miller Co.',
      dueDate: 'Dec 28, 2026',
      dueISO: '2026-12-28',
      value: 4200,
      status: 'In Progress',
      progress: 68,
      notes: 'Visual identity update including logo refinements, color system, and brand guidelines for Q1 launch.'
    },
    {
      id: 'p2',
      name: 'Website Redesign',
      category: 'Web Design',
      client: 'Greenleaf Bakery',
      dueDate: 'Jan 05, 2027',
      dueISO: '2027-01-05',
      value: 6500,
      status: 'Review',
      progress: 84,
      notes: 'Responsive marketing website redesign with updated menu pages, location info, and contact form.'
    },
    {
      id: 'p3',
      name: 'Spring Campaign',
      category: 'Marketing Strategy',
      client: 'Harbor & Co.',
      dueDate: 'Jan 12, 2027',
      dueISO: '2027-01-12',
      value: 3800,
      status: 'Planning',
      progress: 25,
      notes: 'Seasonal campaign planning covering social content, email outlines, and promotional landing page.'
    },
    {
      id: 'p4',
      name: 'SEO Audit',
      category: 'SEO & Content',
      client: 'Summit Legal Group',
      dueDate: 'Dec 24, 2026',
      dueISO: '2026-12-24',
      value: 2100,
      status: 'In Progress',
      progress: 52,
      notes: 'Technical SEO audit with content recommendations and a prioritized action plan for the firm website.'
    },
    {
      id: 'p5',
      name: 'Product Launch Kit',
      category: 'Brand Identity',
      client: 'Luma Wellness',
      dueDate: 'Dec 18, 2026',
      dueISO: '2026-12-18',
      value: 5400,
      status: 'Completed',
      progress: 100,
      notes: 'Launch collateral package including packaging mockups, social templates, and product one-pager.'
    },
    {
      id: 'p6',
      name: 'Monthly Analytics Report',
      category: 'SEO & Content',
      client: 'Bluepeak Consulting',
      dueDate: 'Dec 30, 2026',
      dueISO: '2026-12-30',
      value: 1200,
      status: 'In Progress',
      progress: 45,
      notes: 'Monthly performance summary with traffic insights, keyword tracking, and next-step recommendations.'
    }
  ];

  const customers = [
    { name: 'Maya Patel', email: 'maya.patel@oakmiller.co', company: 'Oak & Miller Co.', service: 'Brand Identity', added: 'Dec 18, 2026' },
    { name: 'Tom Henderson', email: 'tom@greenleafbakery.com', company: 'Greenleaf Bakery', service: 'Web Design', added: 'Dec 16, 2026' },
    { name: 'Sara Lin', email: 'sara.lin@harborandco.com', company: 'Harbor & Co.', service: 'Marketing Strategy', added: 'Dec 14, 2026' },
    { name: 'Daniel Brooks', email: 'd.brooks@summitlegal.com', company: 'Summit Legal Group', service: 'SEO & Content', added: 'Dec 12, 2026' }
  ];

  const activities = [
    { icon: 'bi-check2-circle', tone: 'teal', text: '<strong>Project completed:</strong> Product Launch Kit for Luma Wellness was marked as completed.', time: '2 hours ago' },
    { icon: 'bi-person-plus', tone: 'blue', text: '<strong>New client added:</strong> Maya Patel (Oak & Miller Co.) was added to the customer list.', time: 'Yesterday' },
    { icon: 'bi-chat-left-text', tone: 'amber', text: '<strong>Review requested:</strong> Greenleaf Bakery website redesign is ready for feedback.', time: 'Yesterday' },
    { icon: 'bi-folder-plus', tone: 'neutral', text: '<strong>Project created:</strong> Monthly Analytics Report scheduled for Bluepeak Consulting.', time: 'Dec 17, 2026' },
    { icon: 'bi-arrow-repeat', tone: 'teal', text: '<strong>Status updated:</strong> SEO Audit moved to In Progress.', time: 'Dec 16, 2026' }
  ];

  // -------------------------------------------------------
  // State
  // -------------------------------------------------------
  let currentPage = 'dashboard';
  let currentStatusFilter = 'all';
  let currentSearch = '';
  let activeProjectId = null;

  // -------------------------------------------------------
  // DOM helpers
  // -------------------------------------------------------
  const $ = (id) => document.getElementById(id);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatCurrency(amount) {
    return '$' + Number(amount).toLocaleString('en-US');
  }

  function getInitials(name) {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(part => part[0].toUpperCase())
      .join('');
  }

  function formatDateShort(dateStr) {
    // Expecting "Dec 18, 2026" or similar; return as-is for demo.
    return dateStr;
  }

  // -------------------------------------------------------
  // Toast notifications
  // -------------------------------------------------------
  function showToast({ title, message, type = 'info' }) {
    const area = $('toastArea');
    const iconMap = {
      success: 'bi-check-circle-fill',
      info: 'bi-info-circle-fill',
      warn: 'bi-exclamation-circle-fill',
      error: 'bi-x-circle-fill'
    };
    const icon = iconMap[type] || iconMap.info;

    const el = document.createElement('div');
    el.className = 'toast-msg';
    el.innerHTML = `
      <span class="toast-msg-icon ${type}"><i class="bi ${icon}" aria-hidden="true"></i></span>
      <div class="toast-msg-body">
        <p class="toast-msg-title">${escapeHTML(title)}</p>
        ${message ? `<p class="toast-msg-text">${escapeHTML(message)}</p>` : ''}
      </div>
      <button type="button" class="toast-msg-close" aria-label="Dismiss notification"><i class="bi bi-x" aria-hidden="true"></i></button>
    `;

    const close = () => {
      if (el.classList.contains('toast-out')) return;
      el.classList.add('toast-out');
      el.addEventListener('animationend', () => el.remove(), { once: true });
    };

    el.querySelector('.toast-msg-close').addEventListener('click', close);
    area.appendChild(el);
    setTimeout(close, 3600);
  }

  // -------------------------------------------------------
  // Navigation / page switching
  // -------------------------------------------------------
  const pageMeta = {
    dashboard: {
      title: 'Dashboard',
      desc: "Overview of your studio's clients, projects, and recent activity."
    },
    customers: {
      title: 'Customers',
      desc: 'Manage client relationships and contact details.'
    },
    projects: {
      title: 'Projects',
      desc: 'Track active projects, timelines, and deliverables.'
    },
    reports: {
      title: 'Reports',
      desc: 'Review performance summaries and business insights.'
    },
    settings: {
      title: 'Settings',
      desc: 'Configure workspace preferences and notifications.'
    }
  };

  function showPage(page, options = {}) {
    const target = pageMeta[page] ? page : 'dashboard';
    currentPage = target;

    // Panels
    $$('.page-panel').forEach(panel => {
      const isActive = panel.id === `page-${target}`;
      panel.hidden = !isActive;
    });

    // Nav buttons
    $$('.nav-item-btn[data-page]').forEach(btn => {
      const isActive = btn.dataset.page === target;
      btn.classList.toggle('active', isActive);
      if (isActive) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    // Header
    const meta = pageMeta[target];
    $('pageTitle').textContent = meta.title;
    $('pageDesc').textContent = meta.desc;
    document.title = `Northwind Studio | ${meta.title}`;

    // Close mobile sidebar on navigation
    closeSidebar();

    // Scroll main content area into view on small screens
    if (options.scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function setupNavigation() {
    $$('.nav-item-btn[data-page]').forEach(btn => {
      btn.addEventListener('click', () => {
        showPage(btn.dataset.page, { scrollTop: true });
      });
    });

    $$('.go-dashboard-btn[data-target]').forEach(btn => {
      btn.addEventListener('click', () => {
        showPage(btn.dataset.target || 'dashboard', { scrollTop: true });
      });
    });
  }

  // -------------------------------------------------------
  // Sidebar (mobile)
  // -------------------------------------------------------
  function openSidebar() {
    $('sidebar').classList.add('open');
    $('sidebarOverlay').classList.add('show');
    $('sidebarOpen').setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    $('sidebar').classList.remove('open');
    $('sidebarOverlay').classList.remove('show');
    $('sidebarOpen').setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function setupSidebar() {
    $('sidebarOpen').addEventListener('click', openSidebar);
    $('sidebarClose').addEventListener('click', closeSidebar);
    $('sidebarOverlay').addEventListener('click', closeSidebar);

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && $('sidebar').classList.contains('open')) {
        closeSidebar();
        $('sidebarOpen').focus();
      }
    });

    // Reset sidebar state when resizing to desktop
    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth >= 992) {
          closeSidebar();
        }
      }, 100);
    });
  }

  // -------------------------------------------------------
  // KPI rendering
  // -------------------------------------------------------
  function renderKPIs() {
    const activeClients = 20 + customers.length; // base + added in-session
    const openProjects = projects.filter(p => p.status !== 'Completed').length;
    const inProgress = projects.filter(p => p.status === 'In Progress').length;
    const totalRevenue = projects.reduce((sum, p) => sum + p.value, 0);
    const tasksDue = projects.filter(p => p.status !== 'Completed').length + 3; // demo figure

    $('kpiClients').textContent = String(activeClients);
    $('kpiClientsBadge').textContent = `+${Math.max(1, customers.length - 1)} this month`;

    $('kpiProjects').textContent = String(openProjects);
    $('kpiProjectsBadge').textContent = `${inProgress} in progress`;

    $('kpiRevenue').textContent = formatCurrency(totalRevenue);
    // keep badge static as a sample indicator

    $('kpiTasks').textContent = String(tasksDue);
    $('kpiTasksBadge').textContent = tasksDue > 6 ? '5 due soon' : 'On track';
    $('kpiTasksBadge').className = 'kpi-badge ' + (tasksDue > 6 ? 'kpi-badge-warn' : 'kpi-badge-up');
  }

  // -------------------------------------------------------
  // Projects table
  // -------------------------------------------------------
  function getFilteredProjects() {
    const q = currentSearch.trim().toLowerCase();
    return projects.filter(p => {
      const matchesStatus = currentStatusFilter === 'all' || p.status === currentStatusFilter;
      const haystack = `${p.name} ${p.client} ${p.category} ${p.status}`.toLowerCase();
      const matchesSearch = !q || haystack.includes(q);
      return matchesStatus && matchesSearch;
    });
  }

  function statusClass(status) {
    const map = {
      'In Progress': 'status-progress',
      'Review': 'status-review',
      'Planning': 'status-planning',
      'Completed': 'status-completed'
    };
    return map[status] || 'status-planning';
  }

  function renderProjectsTable() {
    const tbody = $('projectsTableBody');
    const empty = $('tableEmpty');
    const rows = getFilteredProjects();

    if (rows.length === 0) {
      tbody.innerHTML = '';
      empty.hidden = false;
      $('tableCount').textContent = 'Showing 0 projects';
      return;
    }

    empty.hidden = true;
    tbody.innerHTML = rows.map(p => {
      const isCompleted = p.status === 'Completed';
      return `
        <tr data-project-id="${escapeHTML(p.id)}">
          <td>
            <span class="project-name">${escapeHTML(p.name)}</span>
            <span class="project-category">${escapeHTML(p.category)}</span>
          </td>
          <td><span class="client-cell">${escapeHTML(p.client)}</span></td>
          <td><span class="date-cell">${escapeHTML(p.dueDate)}</span></td>
          <td><span class="value-cell">${formatCurrency(p.value)}</span></td>
          <td><span class="status-badge ${statusClass(p.status)}">${escapeHTML(p.status)}</span></td>
          <td class="text-end">
            <div class="action-group">
              <button type="button" class="action-btn action-btn-view" data-action="view" data-id="${escapeHTML(p.id)}" aria-label="View ${escapeHTML(p.name)} details">
                <i class="bi bi-eye" aria-hidden="true"></i>
              </button>
              <button type="button" class="action-btn action-btn-complete" data-action="advance" data-id="${escapeHTML(p.id)}" aria-label="Advance status for ${escapeHTML(p.name)}" ${isCompleted ? 'disabled' : ''}>
                <i class="bi bi-check2-circle" aria-hidden="true"></i>
              </button>
              <button type="button" class="action-btn action-btn-delete" data-action="delete" data-id="${escapeHTML(p.id)}" aria-label="Remove ${escapeHTML(p.name)} from list">
                <i class="bi bi-trash3" aria-hidden="true"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    const totalLabel = rows.length === 1 ? 'project' : 'projects';
    $('tableCount').textContent = `Showing ${rows.length} ${totalLabel}`;
  }

  function setupProjectFilters() {
    const searchInput = $('globalSearch');
    const statusFilter = $('statusFilter');
    const clearBtn = $('clearFiltersBtn');

    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
      window.clearTimeout(debounceTimer);
      const value = e.target.value;
      debounceTimer = window.setTimeout(() => {
        currentSearch = value;
        renderProjectsTable();
        // If user searches from a placeholder page, bring them to dashboard
        if (currentPage !== 'dashboard' && value.trim()) {
          showPage('dashboard');
        }
      }, 180);
    });

    // Allow Enter to focus results context naturally (no form submit)
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        searchInput.value = '';
        currentSearch = '';
        renderProjectsTable();
        searchInput.blur();
      }
    });

    statusFilter.addEventListener('change', (e) => {
      currentStatusFilter = e.target.value;
      renderProjectsTable();
    });

    clearBtn.addEventListener('click', () => {
      currentSearch = '';
      currentStatusFilter = 'all';
      $('globalSearch').value = '';
      $('statusFilter').value = 'all';
      renderProjectsTable();
      $('globalSearch').focus();
    });
  }

  // -------------------------------------------------------
  // Project actions (view / advance / delete)
  // -------------------------------------------------------
  function nextStatus(status) {
    const order = ['Planning', 'In Progress', 'Review', 'Completed'];
    const idx = order.indexOf(status);
    if (idx === -1 || idx === order.length - 1) return status;
    return order[idx + 1];
  }

  function getProjectById(id) {
    return projects.find(p => p.id === id) || null;
  }

  function openProjectModal(projectId) {
    const project = getProjectById(projectId);
    if (!project) return;
    activeProjectId = projectId;

    $('projectModalLabel').textContent = project.name;
    $('modalClient').textContent = project.client;
    $('modalDue').textContent = project.dueDate;
    $('modalValue').textContent = formatCurrency(project.value);
    $('modalStatus').innerHTML = `<span class="status-badge ${statusClass(project.status)}">${escapeHTML(project.status)}</span>`;
    $('modalNotes').textContent = project.notes;

    const advanceBtn = $('modalAdvanceBtn');
    const isCompleted = project.status === 'Completed';
    advanceBtn.disabled = isCompleted;
    advanceBtn.textContent = isCompleted ? 'Completed' : 'Advance status';

    const modal = bootstrap.Modal.getOrCreateInstance($('projectModal'));
    modal.show();
  }

  function advanceProjectStatus(projectId, options = {}) {
    const project = getProjectById(projectId);
    if (!project) return;
    if (project.status === 'Completed') {
      showToast({ title: 'Already completed', message: `${project.name} is already marked as completed.`, type: 'info' });
      return;
    }

    const previous = project.status;
    project.status = nextStatus(project.status);
    if (project.status === 'Completed') {
      project.progress = 100;
    } else if (project.progress < 90) {
      project.progress = Math.min(90, project.progress + 15);
    }

    renderProjectsTable();
    renderKPIs();
    renderProgress();

    if (options.updateModal && activeProjectId === projectId) {
      // Refresh modal content
      $('modalStatus').innerHTML = `<span class="status-badge ${statusClass(project.status)}">${escapeHTML(project.status)}</span>`;
      const advanceBtn = $('modalAdvanceBtn');
      const isCompleted = project.status === 'Completed';
      advanceBtn.disabled = isCompleted;
      advanceBtn.textContent = isCompleted ? 'Completed' : 'Advance status';
    }

    showToast({
      title: 'Status updated',
      message: `${project.name} moved from ${previous} to ${project.status}.`,
      type: 'success'
    });

    prependActivity({
      icon: 'bi-arrow-repeat',
      tone: 'teal',
      text: `<strong>Status updated:</strong> ${escapeHTML(project.name)} moved to ${escapeHTML(project.status)}.`,
      time: 'Just now'
    });
  }

  function deleteProject(projectId) {
    const idx = projects.findIndex(p => p.id === projectId);
    if (idx === -1) return;
    const [removed] = projects.splice(idx, 1);

    // If modal is open for this project, close it
    if (activeProjectId === projectId) {
      const modalEl = $('projectModal');
      const instance = bootstrap.Modal.getInstance(modalEl);
      if (instance) instance.hide();
      activeProjectId = null;
    }

    renderProjectsTable();
    renderKPIs();
    renderProgress();

    showToast({
      title: 'Project removed',
      message: `${removed.name} was removed from this demo list.`,
      type: 'info'
    });

    prependActivity({
      icon: 'bi-trash3',
      tone: 'neutral',
      text: `<strong>Project removed:</strong> ${escapeHTML(removed.name)} was removed from the demo list.`,
      time: 'Just now'
    });
  }

  function setupProjectActions() {
    $('projectsTableBody').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const id = btn.getAttribute('data-id');
      const action = btn.getAttribute('data-action');
      if (!id || !action) return;

      if (action === 'view') {
        openProjectModal(id);
      } else if (action === 'advance') {
        advanceProjectStatus(id);
      } else if (action === 'delete') {
        deleteProject(id);
      }
    });

    $('modalAdvanceBtn').addEventListener('click', () => {
      if (activeProjectId) {
        advanceProjectStatus(activeProjectId, { updateModal: true });
      }
    });

    // Clear active project when modal closes
    $('projectModal').addEventListener('hidden.bs.modal', () => {
      activeProjectId = null;
    });
  }

  // -------------------------------------------------------
  // Customers
  // -------------------------------------------------------
  function renderCustomers() {
    const tbody = $('customersTableBody');
    const empty = $('customersEmpty');
    const count = customers.length;

    $('customerCountPill').textContent = `${count} ${count === 1 ? 'customer' : 'customers'}`;

    if (count === 0) {
      tbody.innerHTML = '';
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    tbody.innerHTML = customers.map(c => `
      <tr>
        <td>
          <div class="customer-cell">
            <div class="customer-avatar" aria-hidden="true">${escapeHTML(getInitials(c.name))}</div>
            <div class="customer-meta">
              <span class="customer-name">${escapeHTML(c.name)}</span>
              <span class="customer-email">${escapeHTML(c.email)}</span>
            </div>
          </div>
        </td>
        <td>${escapeHTML(c.company)}</td>
        <td><span class="service-pill">${escapeHTML(c.service)}</span></td>
        <td><span class="date-cell">${escapeHTML(c.added)}</span></td>
      </tr>
    `).join('');
  }

  // -------------------------------------------------------
  // Activity
  // -------------------------------------------------------
  function renderActivity() {
    const list = $('activityList');
    list.innerHTML = activities.map(a => `
      <li class="activity-item">
        <div class="activity-icon ${escapeHTML(a.tone)}" aria-hidden="true">
          <i class="bi ${escapeHTML(a.icon)}"></i>
        </div>
        <div class="activity-body">
          <p class="activity-text">${a.text}</p>
          <span class="activity-time">${escapeHTML(a.time)}</span>
        </div>
      </li>
    `).join('');
  }

  function prependActivity(item) {
    activities.unshift(item);
    // Keep the list compact
    if (activities.length > 8) activities.length = 8;
    renderActivity();
  }

  // -------------------------------------------------------
  // Progress overview
  // -------------------------------------------------------
  function renderProgress() {
    const container = $('progressList');
    // Show up to 4 active/recent projects
    const display = projects.slice(0, 4);
    const toneMap = ['teal', 'blue', 'amber', 'slate'];

    if (display.length === 0) {
      container.innerHTML = `
        <div class="col-12">
          <p class="text-muted mb-0" style="font-size:14px;">No projects to display. Add or restore projects to see progress.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = display.map((p, i) => {
      const tone = toneMap[i % toneMap.length];
      const safeWidth = Math.max(0, Math.min(100, p.progress));
      return `
        <div class="col-12 col-md-6">
          <div class="progress-item">
            <div class="progress-item-header">
              <div>
                <span class="progress-item-name">${escapeHTML(p.name)}</span>
                <span class="progress-item-meta">${escapeHTML(p.client)} &middot; ${escapeHTML(p.status)}</span>
              </div>
              <span class="progress-item-value">${safeWidth}%</span>
            </div>
            <div class="progress-track" role="progressbar" aria-label="${escapeHTML(p.name)} progress" aria-valuenow="${safeWidth}" aria-valuemin="0" aria-valuemax="100">
              <div class="progress-fill ${tone}" style="width: ${safeWidth}%"></div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // -------------------------------------------------------
  // Form: Add customer
  // -------------------------------------------------------
  function getFormElements() {
    return {
      form: $('customerForm'),
      name: $('customerName'),
      email: $('customerEmail'),
      company: $('customerCompany'),
      service: $('customerService'),
      notes: $('customerNotes'),
      notesCount: $('notesCount'),
      success: $('formSuccess'),
      successText: $('formSuccessText'),
      resetBtn: $('customerFormReset'),
      addAnotherBtn: $('addAnotherBtn')
    };
  }

  function setFieldError(input, message) {
    const errorEl = document.getElementById(`${input.id}Error`);
    if (errorEl) errorEl.textContent = message;
    if (message) {
      input.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.classList.remove('is-invalid');
      input.removeAttribute('aria-invalid');
    }
  }

  function clearErrors() {
    const { name, email, company } = getFormElements();
    [name, email, company].forEach(input => setFieldError(input, ''));
  }

  function validateName(value) {
    const trimmed = value.trim();
    if (!trimmed) return 'Full name is required.';
    if (trimmed.length < 2) return 'Please enter a full name.';
    return '';
  }

  function validateEmail(value) {
    const trimmed = value.trim();
    if (!trimmed) return 'Email address is required.';
    // Simple, practical email check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) return 'Please enter a valid email address (e.g. name@company.com).';
    return '';
  }

  function validateCompany(value) {
    const trimmed = value.trim();
    if (!trimmed) return 'Company name is required.';
    if (trimmed.length < 2) return 'Please enter a company name.';
    return '';
  }

  function validateForm(showAll = true) {
    const { name, email, company } = getFormElements();
    const errors = {
      name: validateName(name.value),
      email: validateEmail(email.value),
      company: validateCompany(company.value)
    };

    if (showAll) {
      setFieldError(name, errors.name);
      setFieldError(email, errors.email);
      setFieldError(company, errors.company);
    }

    return {
      ok: !errors.name && !errors.email && !errors.company,
      errors
    };
  }

  function showFormSuccess(customerName) {
    const { form, success, successText } = getFormElements();
    form.hidden = true;
    form.style.display = 'none';
    successText.textContent = `${customerName} was added to the customer list for this demo session.`;
    success.classList.add('show');
    success.setAttribute('aria-hidden', 'false');
  }

  function resetFormView() {
    const { form, success, notesCount } = getFormElements();
    form.reset();
    clearErrors();
    notesCount.textContent = '0';
    form.hidden = false;
    form.style.display = '';
    success.classList.remove('show');
    success.setAttribute('aria-hidden', 'true');
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    const { name, email, company, service, notes } = getFormElements();

    const result = validateForm(true);
    if (!result.ok) {
      // Focus the first invalid field
      const firstInvalid = [name, email, company].find(input => input.classList.contains('is-invalid'));
      if (firstInvalid) firstInvalid.focus();
      showToast({
        title: 'Please check the form',
        message: 'Some fields need your attention before submitting.',
        type: 'error'
      });
      return;
    }

    const newCustomer = {
      name: name.value.trim(),
      email: email.value.trim(),
      company: company.value.trim(),
      service: service.value,
      added: 'Dec 21, 2026'
    };

    // Add to in-memory list (newest first)
    customers.unshift(newCustomer);

    // Update UI
    renderCustomers();
    renderKPIs();

    prependActivity({
      icon: 'bi-person-plus',
      tone: 'blue',
      text: `<strong>New client added:</strong> ${escapeHTML(newCustomer.name)} (${escapeHTML(newCustomer.company)}) was added to the customer list.`,
      time: 'Just now'
    });

    // Show success state
    showFormSuccess(newCustomer.name);

    showToast({
      title: 'Customer added',
      message: `${newCustomer.name} was added to the demo list.`,
      type: 'success'
    });
  }

  function setupForm() {
    const { form, name, email, company, notes, notesCount, resetBtn, addAnotherBtn } = getFormElements();

    form.addEventListener('submit', handleFormSubmit);

    // Real-time validation on blur/input after first touch
    name.addEventListener('blur', () => setFieldError(name, validateName(name.value)));
    name.addEventListener('input', () => { if (name.classList.contains('is-invalid')) setFieldError(name, validateName(name.value)); });

    email.addEventListener('blur', () => setFieldError(email, validateEmail(email.value)));
    email.addEventListener('input', () => { if (email.classList.contains('is-invalid')) setFieldError(email, validateEmail(email.value)); });

    company.addEventListener('blur', () => setFieldError(company, validateCompany(company.value)));
    company.addEventListener('input', () => { if (company.classList.contains('is-invalid')) setFieldError(company, validateCompany(company.value)); });

    // Notes counter
    notes.addEventListener('input', () => {
      notesCount.textContent = String(notes.value.length);
    });

    // Reset
    resetBtn.addEventListener('click', () => {
      // Let the native reset happen, then clear errors/counter
      window.setTimeout(() => {
        clearErrors();
        notesCount.textContent = '0';
      }, 0);
    });

    addAnotherBtn.addEventListener('click', () => {
      resetFormView();
      name.focus();
    });
  }

  // -------------------------------------------------------
  // Notifications button (demo)
  // -------------------------------------------------------
  function setupNotifications() {
    $('notificationBtn').addEventListener('click', () => {
      showToast({
        title: 'Notifications',
        message: 'You have 3 updates: 1 project review pending, 1 task due soon, and 1 new customer added.',
        type: 'info'
      });
      // Remove dot after first view (simple demo behavior)
      const dot = document.querySelector('.notification-dot');
      if (dot) dot.style.display = 'none';
    });
  }

  // -------------------------------------------------------
  // Init
  // -------------------------------------------------------
  function init() {
    setupSidebar();
    setupNavigation();
    setupProjectFilters();
    setupProjectActions();
    setupForm();
    setupNotifications();

    renderKPIs();
    renderProjectsTable();
    renderCustomers();
    renderActivity();
    renderProgress();

    // Default page
    showPage('dashboard');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
