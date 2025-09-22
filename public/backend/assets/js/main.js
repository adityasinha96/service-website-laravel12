document.addEventListener('DOMContentLoaded', () => {
  /* ==============================
     Sidebar: mobile & desktop
  ============================== */
  const sidebar = document.querySelector('.sidebar');
  const toggleBtn = document.getElementById('sidebarToggle');

  const isMobile = () => window.matchMedia('(max-width: 640px)').matches;

  function toggleSidebar() {
    if (!sidebar || !toggleBtn) return;
    if (isMobile()) {
      // Slide in/out on mobile
      sidebar.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', sidebar.classList.contains('open'));
    } else {
      // Collapse/expand on desktop
      document.body.classList.toggle('sidebar-collapsed');
      const expanded = !document.body.classList.contains('sidebar-collapsed');
      toggleBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      // (Optional) persist:
      // localStorage.setItem('sidebarCollapsed', expanded ? '0' : '1');
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleSidebar);
  }

  // Click outside closes mobile sidebar
  document.addEventListener('click', (e) => {
    if (isMobile() && sidebar?.classList.contains('open')) {
      const clickedInside = sidebar.contains(e.target) || toggleBtn.contains(e.target);
      if (!clickedInside) {
        sidebar.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Ensure correct state on resize switch
  window.addEventListener('resize', () => {
    if (!isMobile()) sidebar?.classList.remove('open');
  });

  /* ==============================
     Profile dropdown
  ============================== */
  const profile = document.getElementById('profileMenu');
  const profileBtn = document.getElementById('profileBtn');

  function closeProfileMenu() {
    if (!profile || !profileBtn) return;
    profile.classList.remove('open');
    profileBtn.setAttribute('aria-expanded', 'false');
  }
  function toggleProfileMenu() {
    if (!profile || !profileBtn) return;
    const willOpen = !profile.classList.contains('open');
    profile.classList.toggle('open');
    profileBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  }

  if (profile && profileBtn) {
    profileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleProfileMenu();
    });
    document.addEventListener('click', (e) => {
      if (!profile.contains(e.target)) closeProfileMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeProfileMenu();
    });

    // Optional: wire Manage Profile route
    const manageProfileLink = document.getElementById('manageProfileLink');
    if (manageProfileLink) {
      manageProfileLink.addEventListener('click', (e) => {
        e.preventDefault();
        // Change this to your real route:
        // window.location.href = '/admin/profile';
        alert('Navigate to Manage Profile page…');
        closeProfileMenu();
      });
    }
  }

  /* ==============================
     Stat counters (animated)
  ============================== */
  function animateCounters() {
    document.querySelectorAll('.stat').forEach(card => {
      const valueEl = card.querySelector('.stat__value');
      const target = Number(card.getAttribute('data-target')) || 0;
      const duration = 1200;
      const start = performance.now();

      function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        const current = Math.floor(eased * target);
        if (valueEl) valueEl.textContent = current.toLocaleString('en-IN');
        if (progress < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }
  animateCounters();

  /* ==============================
     Charts (modernized)
  ============================== */
  function initCharts() {
    if (typeof Chart === 'undefined') return;

    // Global defaults
    Chart.defaults.font.family = '"Inter", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif';
    Chart.defaults.color = '#6b7280';
    Chart.defaults.plugins.legend.labels.boxWidth = 14;
    Chart.defaults.plugins.tooltip.cornerRadius = 8;

    // Helper: gradient fill (vertical)
    function makeGradient(ctx, from, to) {
      const g = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
      g.addColorStop(0, from);
      g.addColorStop(1, to);
      return g;
    }

    /* ----- Bookings Line Chart ----- */
    const bookingsEl = document.getElementById('bookingsChart');
    let bookingsChart = null;

    // Example datasets for toolbar chips
    const bookingsDataSets = {
      '7d':  { labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], data: [85,112,96,140,172,156,189] },
      '30d': { labels: Array.from({length: 30}, (_,i) => `${i+1}`), data: Array.from({length:30}, () => Math.floor(80 + Math.random()*120)) },
      '90d': { labels: Array.from({length: 12}, (_,i) => `W${i+1}`), data: Array.from({length:12}, () => Math.floor(500 + Math.random()*500)) }
    };

    function renderBookingsChart(rangeKey = '7d') {
      if (!bookingsEl) return;
      const ctx = bookingsEl.getContext('2d');
      const gradient = makeGradient(ctx, 'rgba(37,99,235,0.35)', 'rgba(37,99,235,0.03)');
      const set = bookingsDataSets[rangeKey] || bookingsDataSets['7d'];

      if (bookingsChart) bookingsChart.destroy();
      bookingsChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: set.labels,
          datasets: [{
            label: 'Bookings',
            data: set.data,
            fill: true,
            backgroundColor: gradient,
            borderColor: '#2563eb',
            borderWidth: 2,
            pointRadius: 0,
            tension: 0.35
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,  // let CSS control height
          plugins: {
            legend: { display: false },
            tooltip: { mode: 'index', intersect: false }
          },
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: {
              grid: { display: false },
              ticks: { padding: 8 }
            },
            y: {
              grid: { color: 'rgba(0,0,0,0.05)' },
              ticks: { padding: 8 }
            }
          }
        }
      });
    }

    renderBookingsChart('7d');

    // Toolbar chips for bookings (if present)
    const bookingsToolbar = document.querySelectorAll('.chart-card .card__header .chart-toolbar .chip');
    if (bookingsToolbar.length) {
      bookingsToolbar.forEach(chip => {
        chip.addEventListener('click', () => {
          bookingsToolbar.forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          const key = chip.textContent.trim().toLowerCase(); // "7d" | "30d" | "90d"
          renderBookingsChart(key);
        });
      });
    }

    /* ----- Category Doughnut ----- */
    const catEl = document.getElementById('categoryChart');
    if (catEl) {
      const cctx = catEl.getContext('2d');
      new Chart(cctx, {
        type: 'doughnut',
        data: {
          labels: ['Home Cleaning','AC Repair','Plumbing','Salon','Electrical'],
          datasets: [{
            data: [32, 24, 18, 16, 10],
            borderWidth: 0,
            hoverOffset: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,   // equal height with CSS
          cutout: '62%',
          plugins: {
            legend: { position: 'bottom', labels: { padding: 14 } },
            tooltip: { callbacks: { label: (ctx) => `${ctx.label}: ${ctx.raw}%` } }
          }
        }
      });
    }
  }
  initCharts();
});
