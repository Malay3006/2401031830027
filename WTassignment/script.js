$(document).ready(function () {

  // ===== NAVBAR SCROLL SHADOW =====
  $(window).on('scroll', function () {
    $('.navbar').toggleClass('scrolled', $(this).scrollTop() > 50);
  });

  // ===== ANIMATE CARDS ON SCROLL =====
  function animateOnScroll() {
    $('.feature-card, .testimonial-card, .about-card, .contact-info-card').each(function () {
      if ($(this).offset().top < $(window).scrollTop() + $(window).height() - 60) {
        $(this).addClass('visible');
      }
    });
  }
  $(window).on('scroll', animateOnScroll);
  animateOnScroll();

  // ===== AUTH STATE =====
  // Check if user is "logged in" via sessionStorage
  const isLoggedIn = sessionStorage.getItem('careerai_user');
  const userName   = sessionStorage.getItem('careerai_name') || 'Rahul';

  // Update navbar based on login state
  function updateNavbar() {
    if (isLoggedIn) {
      // Remove the Sign Up button next sibling too
      $('#nav-auth-area').next('li').remove();
      // Replace Login item with Dashboard + avatar dropdown
      $('#nav-auth-area').replaceWith(`
        <li class="nav-item"><a class="nav-link" href="dashboard.html"><i class="bi bi-speedometer2 me-1"></i>Dashboard</a></li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle d-flex align-items-center gap-2" href="#" data-bs-toggle="dropdown">
            <div class="nav-avatar">${userName.charAt(0).toUpperCase()}</div>
            ${userName}
          </a>
          <ul class="dropdown-menu dropdown-menu-end shadow border-0 rounded-3">
            <li><a class="dropdown-item py-2" href="profile.html"><i class="bi bi-person me-2 text-primary"></i>Profile</a></li>
            <li><a class="dropdown-item py-2" href="dashboard.html"><i class="bi bi-speedometer2 me-2 text-primary"></i>Dashboard</a></li>
            <li><a class="dropdown-item py-2" href="roadmap.html"><i class="bi bi-map me-2 text-primary"></i>Career Roadmap</a></li>
            <li><hr class="dropdown-divider"/></li>
            <li><a class="dropdown-item py-2 text-danger" href="#" id="logoutBtn"><i class="bi bi-box-arrow-right me-2"></i>Logout</a></li>
          </ul>
        </li>
      `);
    }
  }
  updateNavbar();

  // ===== LOGOUT =====
  $(document).on('click', '#logoutBtn', function (e) {
    e.preventDefault();
    sessionStorage.removeItem('careerai_user');
    sessionStorage.removeItem('careerai_name');
    window.location.href = 'index.html';
  });

  // ===== LOGIN FORM =====
  $('#loginForm').on('submit', function (e) {
    e.preventDefault();
    const email    = $('#loginEmail').val().trim();
    const password = $('#loginPassword').val().trim();
    const btn      = $('#loginBtn');

    // Basic validation
    if (!email || !password) {
      showAlert('#loginAlert', 'Please fill in all fields.', 'danger');
      return;
    }
    if (password.length < 6) {
      showAlert('#loginAlert', 'Password must be at least 6 characters.', 'danger');
      return;
    }

    // Loading state
    btn.html('<span class="spinner-border spinner-border-sm me-2"></span>Signing in...').prop('disabled', true);

    setTimeout(function () {
      // Save session
      const name = email.split('@')[0].replace('.', ' ');
      const formatted = name.charAt(0).toUpperCase() + name.slice(1);
      sessionStorage.setItem('careerai_user', email);
      sessionStorage.setItem('careerai_name', formatted);
      window.location.href = 'dashboard.html';
    }, 1200);
  });

  // ===== SIGNUP FORM =====
  $('#signupForm').on('submit', function (e) {
    e.preventDefault();
    const name     = $('#signupName').val().trim();
    const email    = $('#signupEmail').val().trim();
    const password = $('#signupPassword').val().trim();
    const confirm  = $('#signupConfirm').val().trim();
    const btn      = $('#signupBtn');

    if (!name || !email || !password || !confirm) {
      showAlert('#signupAlert', 'Please fill in all fields.', 'danger');
      return;
    }
    if (password.length < 6) {
      showAlert('#signupAlert', 'Password must be at least 6 characters.', 'danger');
      return;
    }
    if (password !== confirm) {
      showAlert('#signupAlert', 'Passwords do not match.', 'danger');
      return;
    }

    btn.html('<span class="spinner-border spinner-border-sm me-2"></span>Creating account...').prop('disabled', true);

    setTimeout(function () {
      sessionStorage.setItem('careerai_user', email);
      sessionStorage.setItem('careerai_name', name);
      window.location.href = 'dashboard.html';
    }, 1200);
  });

  // ===== CONTACT FORM =====
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    showAlert('#contactAlert', 'Message sent successfully! We\'ll get back to you soon.', 'success');
    this.reset();
  });

  // ===== SKILL OPTION TOGGLE (assessment) =====
  $(document).on('click', '.skill-option', function () {
    $(this).toggleClass('selected');
  });

  // ===== FAQ ACCORDION =====
  $(document).on('click', '.faq-question', function () {
    const answer = $(this).next('.faq-answer');
    const icon   = $(this).find('.faq-icon');
    $('.faq-answer').not(answer).removeClass('open').slideUp(200);
    $('.faq-icon').not(icon).text('+');
    answer.toggleClass('open').slideToggle(200);
    icon.text(answer.hasClass('open') ? '−' : '+');
  });

  // ===== ACTIVE NAV HIGHLIGHT =====
  const page = window.location.pathname.split('/').pop() || 'index.html';
  $('.navbar-nav .nav-link').each(function () {
    if ($(this).attr('href') === page) $(this).addClass('active fw-semibold');
  });

  // ===== HELPER: show alert =====
  function showAlert(selector, message, type) {
    $(selector).html(`
      <div class="alert alert-${type} alert-dismissible fade show rounded-3 py-2 px-3 small" role="alert">
        ${message}
        <button type="button" class="btn-close btn-close-sm" data-bs-dismiss="alert"></button>
      </div>
    `).show();
  }

});
