/* ==========================================================================
   NAVIGATION BAR SCROLL EFFECT
   ========================================================================== */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ==========================================================================
   MOBILE MENU TOGGLE
   ========================================================================== */
const menuToggle = document.getElementById('menu-toggle');
const navLinksContainer = document.getElementById('nav-links');
const navLinks = document.querySelectorAll('.nav-links a');

menuToggle.addEventListener('click', () => {
  navLinksContainer.classList.toggle('show');
  
  // Toggle icon between bars and xmark
  const icon = menuToggle.querySelector('i');
  if (navLinksContainer.classList.contains('show')) {
    icon.className = 'fa-solid fa-xmark';
  } else {
    icon.className = 'fa-solid fa-bars';
  }
});

// Close menu when a link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinksContainer.classList.remove('show');
    const icon = menuToggle.querySelector('i');
    icon.className = 'fa-solid fa-bars';
  });
});

/* ==========================================================================
   SCROLL SPY / ACTIVE NAV LINKS
   ========================================================================== */
const sections = document.querySelectorAll('section');

const observerOptions = {
  root: null,
  threshold: 0.3, // Highlight link when 30% of section is visible
  rootMargin: '-70px 0px 0px 0px' // Offset navigation bar height
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const activeId = entry.target.getAttribute('id');
      
      navLinks.forEach(link => {
        if (link.getAttribute('href') === `#${activeId}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  });
}, observerOptions);

sections.forEach(section => {
  sectionObserver.observe(section);
});

/* ==========================================================================
   CONTACT FORM HANDLER
   ========================================================================== */
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Simulate submission
    const submitBtn = document.getElementById('btn-submit-contact');
    const originalContent = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';
    
    setTimeout(() => {
      // Clear form
      contactForm.reset();
      
      // Success response feedback
      submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Sent Successfully!';
      submitBtn.style.background = 'var(--accent-emerald)';
      
      // Reset button after 3 seconds
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalContent;
        submitBtn.style.background = '';
      }, 3000);
      
    }, 1500);
  });
}

/* ==========================================================================
   BACK TO TOP BUTTON CLICK & SCROLL HANDLER
   ========================================================================== */
const backToTopBtn = document.getElementById('back-to-top');

if (backToTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   FADE IN SCROLL ANIMATION OBSERVER
   ========================================================================== */
const fadeElements = document.querySelectorAll('.fade-in-element');

const fadeObserverOptions = {
  root: null,
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, fadeObserverOptions);

fadeElements.forEach(element => {
  fadeObserver.observe(element);
});
