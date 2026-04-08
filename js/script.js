/* ========================================
   Ubagar Super Market - Premium JavaScript
   ======================================== */

(function() {
    'use strict';

    // === DOM READY ===
    document.addEventListener('DOMContentLoaded', function() {
        initLoader();
        initNavbar();
        initMobileMenu();
        initScrollAnimations();
        initCounters();
        initSmoothScroll();
        initStickyBar();
    });

    // === LOADING SCREEN ===
    function initLoader() {
        const loader = document.getElementById('loader');
        
        // Minimum display time for smooth experience
        setTimeout(function() {
            loader.classList.add('hidden');
            // Remove from DOM after transition
            setTimeout(function() {
                loader.remove();
            }, 600);
        }, 2000);
    }

    // === NAVBAR SCROLL EFFECT ===
    function initNavbar() {
        const navbar = document.getElementById('navbar');
        let lastScroll = 0;
        
        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            lastScroll = currentScroll;
        }, { passive: true });
    }

    // === MOBILE MENU TOGGLE ===
    function initMobileMenu() {
        const navToggle = document.getElementById('navToggle');
        const navLinks = document.querySelector('.nav-links');
        
        if (!navToggle || !navLinks) return;
        
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(function(link) {
            link.addEventListener('click', function() {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // === SCROLL ANIMATIONS (Intersection Observer) ===
    function initScrollAnimations() {
        const fadeElements = document.querySelectorAll('.fade-in');
        
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });
            
            fadeElements.forEach(function(el) {
                observer.observe(el);
            });
        } else {
            // Fallback for older browsers
            fadeElements.forEach(function(el) {
                el.classList.add('visible');
            });
        }
    }

    // === ANIMATED COUNTERS ===
    function initCounters() {
        const counters = document.querySelectorAll('.stat-number[data-target]');
        
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.5
            });
            
            counters.forEach(function(counter) {
                observer.observe(counter);
            });
        } else {
            counters.forEach(function(counter) {
                animateCounter(counter);
            });
        }
    }

    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000;
        const startTime = performance.now();
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            
            element.textContent = current.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target.toLocaleString() + '+';
            }
        }
        
        requestAnimationFrame(updateCounter);
    }

    // === SMOOTH SCROLL FOR ANCHOR LINKS ===
    function initSmoothScroll() {
        const anchorLinks = document.querySelectorAll('a[href^="#"]');
        
        anchorLinks.forEach(function(link) {
            link.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    
                    const navHeight = document.getElementById('navbar').offsetHeight;
                    const targetPosition = targetElement.offsetTop - navHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // === STICKY BAR VISIBILITY ===
    function initStickyBar() {
        const stickyBar = document.getElementById('stickyBar');
        const heroSection = document.getElementById('hero');
        
        if (!stickyBar || !heroSection) return;
        
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (!entry.isIntersecting) {
                        stickyBar.classList.add('visible');
                    } else {
                        stickyBar.classList.remove('visible');
                    }
                });
            }, {
                threshold: 0.3
            });
            
            observer.observe(heroSection);
        } else {
            window.addEventListener('scroll', function() {
                const heroBottom = heroSection.getBoundingClientRect().bottom;
                
                if (heroBottom < 0) {
                    stickyBar.classList.add('visible');
                } else {
                    stickyBar.classList.remove('visible');
                }
            }, { passive: true });
        }
    }

    // === PERFORMANCE: Debounce utility ===
    function debounce(func, wait) {
        let timeout;
        return function executedFunction() {
            const context = this;
            const args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(function() {
                func.apply(context, args);
            }, wait);
        };
    }

    // === ACCESSIBILITY: Keyboard navigation enhancement ===
    document.addEventListener('keydown', function(e) {
        // Escape key closes mobile menu
        if (e.key === 'Escape') {
            const navToggle = document.getElementById('navToggle');
            const navLinks = document.querySelector('.nav-links');
            
            if (navLinks && navLinks.classList.contains('active')) {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
                navToggle.focus();
            }
        }
    });

    // === CONSOLE BRANDING ===
    console.log('%c Ubagar Super Market ', 'background: linear-gradient(135deg, #10B981, #059669); color: white; font-size: 16px; font-weight: bold; padding: 10px 20px; border-radius: 8px;');
    console.log('%c Fresh Groceries. Trusted Quality. Everyday. ', 'color: #059669; font-size: 12px;');
    console.log('%c Urapakkam, Chennai | Call: 099626 14111 ', 'color: #6B7280; font-size: 11px;');

})();
