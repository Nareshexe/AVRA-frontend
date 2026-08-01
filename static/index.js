/**
 * Estate Architect - Modern Landing Page JavaScript (2026 Edition)
 * Controls scroll behaviors, glassmorphic headers, parallax backgrounds,
 * Intersection Observer reveals, animated count-ups, and form interactions.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       HEADER SCROLL STATE
       ========================================================================== */
    const header = document.querySelector('.header');
    
    const handleHeaderScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    // Initial check and scroll listener
    handleHeaderScroll();
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });

    /* ==========================================================================
       MOBILE MENU DRAWER TOGGLE
       ========================================================================== */
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const menuClose = document.querySelector('.mobile-menu-close');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    const openMenu = () => {
        mobileNav.classList.add('active');
        mobileNavOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    };

    const closeMenu = () => {
        mobileNav.classList.remove('active');
        mobileNavOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    };

    if (menuToggle && menuClose) {
        menuToggle.addEventListener('click', openMenu);
        menuClose.addEventListener('click', closeMenu);
        mobileNavOverlay.addEventListener('click', closeMenu);
        
        // Close menu drawer when clicking on any link
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }

    /* ==========================================================================
       HERO PARALLAX SCROLL ANIMATION
       ========================================================================== */
    const heroBg = document.querySelector('.hero-bg');
    const heroSection = document.querySelector('.hero-section');
    
    if (heroBg && heroSection) {
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    // Check if hero is still in viewport
                    const heroRect = heroSection.getBoundingClientRect();
                    if (heroRect.bottom > 0 && heroRect.top < window.innerHeight) {
                        // Move background photo down relative to scrolling speed
                        const scrollPos = window.scrollY;
                        heroBg.style.transform = `translate3d(0, ${scrollPos * 0.35}px, 0)`;
                    }
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }

    /* ==========================================================================
       SCROLL REVEAL ENGINE (Intersection Observer)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    
    if (revealElements.length > 0) {
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                    // Stop observing once animated in
                    observer.unobserve(entry.target);
                }
            });
        };
        
        const revealObserver = new IntersectionObserver(revealCallback, {
            root: null, // viewport
            threshold: 0.1, // trigger when 10% visible
            rootMargin: '0px 0px -40px 0px' // offset bottom trigger slightly
        });
        
        revealElements.forEach(el => revealObserver.observe(el));
    }

    /* ==========================================================================
       MARKET STATS ANIMATION (Count-Up)
       ========================================================================== */
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        const originalText = el.innerText;
        // Extract suffix if present (like "+" or "%")
        const suffix = originalText.replace(/[0-9]/g, '');
        const duration = 2000; // 2 seconds animation duration
        const startTime = performance.now();
        
        const updateCount = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // Easing function (easeOutQuad)
            const easeProgress = progress * (2 - progress);
            const currentValue = Math.floor(easeProgress * target);
            
            el.innerText = currentValue + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                el.innerText = target + suffix;
            }
        };
        
        requestAnimationFrame(updateCount);
    };

    if (statNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5 // trigger when half visible
        });
        
        statNumbers.forEach(num => statsObserver.observe(num));
    }

    /* ==========================================================================
       CONTACT FORM SUBMISSION MICRO-INTERACTION
       ========================================================================== */
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalBtnHTML = submitBtn.innerHTML;
            
            // Apply loading state
            submitBtn.style.pointerEvents = 'none';
            submitBtn.innerHTML = '<span>Sending Message...</span>';
            
            // Simulate API request delay
            setTimeout(() => {
                submitBtn.innerHTML = '<span>Message Sent Successfully</span>';
                submitBtn.style.backgroundColor = 'var(--accent-gold)';
                submitBtn.style.borderColor = 'var(--accent-gold)';
                submitBtn.style.color = 'var(--bg-primary)';
                
                contactForm.reset();
                
                // Revert after 3.5 seconds
                setTimeout(() => {
                    submitBtn.style.pointerEvents = '';
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.borderColor = '';
                    submitBtn.style.color = '';
                    submitBtn.innerHTML = originalBtnHTML;
                }, 3500);
            }, 1200);
        });
    }

    /* ==========================================================================
       NEWSLETTER FORM SUBMISSION MICRO-INTERACTION
       ========================================================================== */
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = newsletterForm.querySelector('.newsletter-input');
            const submitBtn = newsletterForm.querySelector('.btn-newsletter-submit');
            
            // Check button icons
            const originalIcon = submitBtn.innerHTML;
            
            // Disable inputs
            emailInput.disabled = true;
            submitBtn.style.pointerEvents = 'none';
            submitBtn.innerHTML = '<span class="material-symbols-outlined">hourglass_empty</span>';
            
            // Simulate delay
            setTimeout(() => {
                // Success state
                emailInput.value = 'Subscribed Successfully!';
                emailInput.style.color = 'var(--accent-gold)';
                submitBtn.innerHTML = '<span class="material-symbols-outlined" style="color: var(--bg-primary)">check</span>';
                submitBtn.style.backgroundColor = 'var(--accent-gold)';
                
                setTimeout(() => {
                    // Revert back
                    emailInput.disabled = false;
                    emailInput.value = '';
                    emailInput.style.color = '';
                    submitBtn.style.pointerEvents = '';
                    submitBtn.style.backgroundColor = '';
                    submitBtn.innerHTML = originalIcon;
                }, 3000);
            }, 1000);
        });
    }

    /* ==========================================================================
       CUSTOM SLOW SMOOTH SCROLLING & ACTIVE STATES (Scroll Spy)
       ========================================================================== */
    const slowSmoothScroll = (target, duration = 1600) => {
        const startPosition = window.scrollY;
        let targetPosition = 0;
        
        if (target !== 0) {
            const targetElement = typeof target === 'string' ? document.querySelector(target) : target;
            if (!targetElement) return;
            
            // Offset for fixed/sticky header height
            const headerHeight = document.querySelector('.header')?.offsetHeight || 90;
            targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;
        }
        
        const distance = targetPosition - startPosition;
        let startTime = null;
        
        // Easing function (easeInOutCubic)
        const ease = (t, b, c, d) => {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t * t + b;
            t -= 2;
            return c / 2 * (t * t * t + 2) + b;
        };
        
        const animation = (currentTime) => {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = ease(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            } else {
                window.scrollTo(0, targetPosition);
            }
        };
        
        requestAnimationFrame(animation);
    };

    // Bind custom smooth scroll to all anchor links
    const localAnchorLinks = document.querySelectorAll('a[href^="#"]');
    localAnchorLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            
            // Skip plain '#' links unless they are intended to go to top
            if (targetId === '#') {
                e.preventDefault();
                slowSmoothScroll(0, 1600);
                return;
            }
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                slowSmoothScroll(targetId, 1600); // 1.6 seconds for premium slow transition
                
                // Update active states manually on click for instant feedback
                document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(l => {
                    l.classList.remove('active');
                });
                link.classList.add('active');
            }
        });
    });

    // Scroll Spy: Update active states based on scroll position
    const spySections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link');
    
    const handleScrollSpy = () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + (document.querySelector('.header')?.offsetHeight || 90) + 150;
        
        spySections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });
        
        if (currentSectionId) {
            navItems.forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('href') === `#${currentSectionId}`) {
                    item.classList.add('active');
                }
            });
        }
    };
    
    window.addEventListener('scroll', handleScrollSpy, { passive: true });

});
