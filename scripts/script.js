// Add this to your existing script just before the closing </body> tag
// Script for scroll animations and stats counter
document.addEventListener('DOMContentLoaded', function() {
    // Navigation scroll effect
    window.addEventListener('scroll', function() {
      const nav = document.querySelector('.main-nav');
      if (window.scrollY > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    });
    
    // Animate elements on scroll
    const animatedElements = document.querySelectorAll('.services-grid .service-card, .stats-item, .about-content, .expertise-item, .team-member, .testimonial, .faq-item');
    
    animatedElements.forEach(function(element, index) {
      element.classList.add('animate');
      element.classList.add('animate--fadeInUp');
      // Add staggered delay based on index
      element.style.transitionDelay = (index * 0.1) + 's';
    });
    
    // Simple intersection observer for animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
        }
      });
    }, {
      threshold: 0.1
    });
    
    animatedElements.forEach(element => {
      observer.observe(element);
    });
    
    // Number counter animation for stats
    const statsNumbers = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const countTo = parseInt(target.getAttribute('data-count'));
          let count = 0;
          const interval = setInterval(() => {
            count += Math.ceil(countTo / 60);
            if (count >= countTo) {
              target.textContent = countTo + (target.textContent.includes('+') ? '+' : '');
              clearInterval(interval);
            } else {
              target.textContent = count + (target.textContent.includes('+') ? '+' : '');
            }
          }, 30);
          statsObserver.unobserve(target);
        }
      });
    }, {
      threshold: 0.5
    });
    
    statsNumbers.forEach(stat => {
      statsObserver.observe(stat);
    });
  });

  