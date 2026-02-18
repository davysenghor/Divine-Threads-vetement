// ============================================
// DIVINE THREADS - Main JavaScript
// Mobile-First Interactions
// ============================================

// ============================================
// NAVIGATION & MENU
// ============================================
class Navigation {
  constructor() {
    this.header = document.querySelector('.header');
    this.menuToggle = document.querySelector('.menu-toggle');
    this.navMenu = document.querySelector('.nav-menu');
    this.navOverlay = document.querySelector('.nav-overlay');
    this.navLinks = document.querySelectorAll('.nav-menu a');
    
    this.init();
  }
  
  init() {
    // Scroll effect
    window.addEventListener('scroll', () => this.handleScroll());
    
    // Menu toggle
    if (this.menuToggle) {
      this.menuToggle.addEventListener('click', () => this.toggleMenu());
    }
    
    // Close menu on overlay click
    if (this.navOverlay) {
      this.navOverlay.addEventListener('click', () => this.closeMenu());
    }
    
    // Close menu on link click
    this.navLinks.forEach(link => {
      link.addEventListener('click', () => this.closeMenu());
    });
    
    // Active link on scroll
    this.updateActiveLink();
    window.addEventListener('scroll', () => this.updateActiveLink());
  }
  
  handleScroll() {
    if (window.scrollY > 100) {
      this.header?.classList.add('scrolled');
    } else {
      this.header?.classList.remove('scrolled');
    }
  }
  
  toggleMenu() {
    this.menuToggle?.classList.toggle('active');
    this.navMenu?.classList.toggle('active');
    this.navOverlay?.classList.toggle('active');
    document.body.style.overflow = this.navMenu?.classList.contains('active') ? 'hidden' : '';
  }
  
  closeMenu() {
    this.menuToggle?.classList.remove('active');
    this.navMenu?.classList.remove('active');
    this.navOverlay?.classList.remove('active');
    document.body.style.overflow = '';
  }
  
  updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        this.navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
}

// ============================================
// SMOOTH SCROLL
// ============================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================
class ScrollReveal {
  constructor() {
    this.elements = document.querySelectorAll('.reveal');
    this.init();
  }
  
  init() {
    // Initial check
    this.checkElements();
    
    // Check on scroll
    window.addEventListener('scroll', () => this.checkElements());
    
    // Check on resize
    window.addEventListener('resize', () => this.checkElements());
  }
  
  checkElements() {
    this.elements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const elementBottom = element.getBoundingClientRect().bottom;
      const windowHeight = window.innerHeight;
      
      if (elementTop < windowHeight * 0.85 && elementBottom > 0) {
        element.classList.add('active');
      }
    });
  }
}

// ============================================
// TYPING EFFECT
// ============================================
class TypingEffect {
  constructor(element, text, speed = 100) {
    this.element = element;
    this.text = text;
    this.speed = speed;
    this.index = 0;
  }
  
  type() {
    if (this.index < this.text.length) {
      this.element.textContent += this.text.charAt(this.index);
      this.index++;
      setTimeout(() => this.type(), this.speed);
    }
  }
  
  start() {
    this.element.textContent = '';
    this.type();
  }
}

// ============================================
// MODAL
// ============================================
class Modal {
  constructor() {
    this.modals = document.querySelectorAll('.modal');
    this.init();
  }
  
  init() {
    // Close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const modal = e.target.closest('.modal');
        this.close(modal);
      });
    });
    
    // Close on overlay click
    this.modals.forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          this.close(modal);
        }
      });
    });
    
    // Close on ESC key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeAll();
      }
    });
  }
  
  open(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }
  
  close(modal) {
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
  
  closeAll() {
    this.modals.forEach(modal => this.close(modal));
  }
}

// ============================================
// PRODUCT FILTER
// ============================================
class ProductFilter {
  constructor() {
    this.filterButtons = document.querySelectorAll('[data-filter]');
    this.products = document.querySelectorAll('[data-category]');
    this.init();
  }
  
  init() {
    this.filterButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        const filter = e.target.dataset.filter;
        this.filter(filter);
        this.updateActiveButton(e.target);
      });
    });
  }
  
  filter(category) {
    this.products.forEach(product => {
      if (category === 'all' || product.dataset.category === category) {
        product.style.display = 'block';
        setTimeout(() => {
          product.style.opacity = '1';
          product.style.transform = 'scale(1)';
        }, 10);
      } else {
        product.style.opacity = '0';
        product.style.transform = 'scale(0.8)';
        setTimeout(() => {
          product.style.display = 'none';
        }, 300);
      }
    });
  }
  
  updateActiveButton(activeButton) {
    this.filterButtons.forEach(button => {
      button.classList.remove('active');
    });
    activeButton.classList.add('active');
  }
}

// ============================================
// TESTIMONIAL CAROUSEL
// ============================================
class Carousel {
  constructor(element) {
    this.carousel = element;
    this.items = element.querySelectorAll('.carousel-item');
    this.prevBtn = element.querySelector('.carousel-prev');
    this.nextBtn = element.querySelector('.carousel-next');
    this.currentIndex = 0;
    this.autoplayInterval = null;
    
    this.init();
  }
  
  init() {
    if (this.items.length === 0) return;
    
    // Show first item
    this.showItem(0);
    
    // Navigation buttons
    this.prevBtn?.addEventListener('click', () => this.prev());
    this.nextBtn?.addEventListener('click', () => this.next());
    
    // Touch swipe
    this.initSwipe();
    
    // Autoplay
    this.startAutoplay();
    
    // Pause on hover
    this.carousel.addEventListener('mouseenter', () => this.stopAutoplay());
    this.carousel.addEventListener('mouseleave', () => this.startAutoplay());
  }
  
  showItem(index) {
    this.items.forEach((item, i) => {
      item.classList.remove('active');
      if (i === index) {
        item.classList.add('active');
      }
    });
    this.currentIndex = index;
  }
  
  next() {
    const nextIndex = (this.currentIndex + 1) % this.items.length;
    this.showItem(nextIndex);
  }
  
  prev() {
    const prevIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
    this.showItem(prevIndex);
  }
  
  startAutoplay() {
    this.autoplayInterval = setInterval(() => this.next(), 5000);
  }
  
  stopAutoplay() {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
    }
  }
  
  initSwipe() {
    let startX = 0;
    let endX = 0;
    
    this.carousel.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    });
    
    this.carousel.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          this.next();
        } else {
          this.prev();
        }
      }
    });
  }
}

// ============================================
// FORM VALIDATION
// ============================================
class FormValidator {
  constructor(form) {
    this.form = form;
    this.init();
  }
  
  init() {
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
  }
  
  handleSubmit(e) {
    e.preventDefault();
    
    if (this.validate()) {
      this.showSuccess();
      this.form.reset();
    }
  }
  
  validate() {
    let isValid = true;
    const inputs = this.form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
      if (input.hasAttribute('required') && !input.value.trim()) {
        this.showError(input, 'Ce champ est requis');
        isValid = false;
      } else if (input.type === 'email' && !this.isValidEmail(input.value)) {
        this.showError(input, 'Email invalide');
        isValid = false;
      } else {
        this.clearError(input);
      }
    });
    
    return isValid;
  }
  
  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  
  showError(input, message) {
    const formGroup = input.closest('.form-group');
    let errorElement = formGroup.querySelector('.form-error');
    
    if (!errorElement) {
      errorElement = document.createElement('div');
      errorElement.className = 'form-error';
      formGroup.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    input.style.borderColor = '#ff4444';
  }
  
  clearError(input) {
    const formGroup = input.closest('.form-group');
    const errorElement = formGroup.querySelector('.form-error');
    
    if (errorElement) {
      errorElement.remove();
    }
    
    input.style.borderColor = '';
  }
  
  showSuccess() {
    const successMessage = document.createElement('div');
    successMessage.className = 'form-success';
    successMessage.textContent = 'Message envoyé avec succès! ✓';
    successMessage.style.cssText = `
      position: fixed;
      top: 100px;
      left: 50%;
      transform: translateX(-50%);
      background: linear-gradient(135deg, #d4af37, #ffd700);
      color: #1a1a2e;
      padding: 1rem 2rem;
      border-radius: 50px;
      font-weight: 600;
      z-index: 1000;
      animation: fadeInDown 0.5s ease-out;
    `;
    
    document.body.appendChild(successMessage);
    
    setTimeout(() => {
      successMessage.style.animation = 'fadeInUp 0.5s ease-out';
      setTimeout(() => successMessage.remove(), 500);
    }, 3000);
  }
}

// ============================================
// PARTICLES EFFECT (Hero Background)
// ============================================
class ParticlesEffect {
  constructor(container) {
    this.container = container;
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.particleCount = 50;
    
    this.init();
  }
  
  init() {
    this.canvas.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      opacity: 0.3;
    `;
    
    this.container.appendChild(this.canvas);
    this.resize();
    this.createParticles();
    this.animate();
    
    window.addEventListener('resize', () => this.resize());
  }
  
  resize() {
    this.canvas.width = this.container.offsetWidth;
    this.canvas.height = this.container.offsetHeight;
  }
  
  createParticles() {
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.2
      });
    }
  }
  
  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.particles.forEach(particle => {
      // Update position
      particle.x += particle.speedX;
      particle.y += particle.speedY;
      
      // Wrap around edges
      if (particle.x < 0) particle.x = this.canvas.width;
      if (particle.x > this.canvas.width) particle.x = 0;
      if (particle.y < 0) particle.y = this.canvas.height;
      if (particle.y > this.canvas.height) particle.y = 0;
      
      // Draw particle
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(212, 175, 55, ${particle.opacity})`;
      this.ctx.fill();
    });
    
    requestAnimationFrame(() => this.animate());
  }
}

// ============================================
// INITIALIZE ON DOM READY
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Navigation
  new Navigation();
  
  // Smooth scroll
  initSmoothScroll();
  
  // Scroll reveal
  new ScrollReveal();
  
  // Modal
  const modalManager = new Modal();
  window.modalManager = modalManager; // Make it globally accessible
  
  // Product filter
  if (document.querySelector('[data-filter]')) {
    new ProductFilter();
  }
  
  // Carousels
  document.querySelectorAll('.carousel').forEach(carousel => {
    new Carousel(carousel);
  });
  
  // Forms
  document.querySelectorAll('form').forEach(form => {
    new FormValidator(form);
  });
  
  // Hero particles
  const hero = document.querySelector('.hero');
  if (hero) {
    new ParticlesEffect(hero);
  }
  
  console.log('🙏 Divine Threads - Site chargé avec succès');
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}
