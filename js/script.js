document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 56;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        const scrollY = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop - 80;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });

    // Scroll Reveal with stagger
    const revealElements = document.querySelectorAll('[data-reveal]');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const parent = entry.target.parentElement;
                const siblings = parent.querySelectorAll('[data-reveal]');
                let delay = 0;
                siblings.forEach((sib, i) => {
                    if (sib === entry.target) delay = i * 80;
                });
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, delay);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // Mobile menu
    const hamburger = document.querySelector('.nav-hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Hero headline animation
    const heroHeadline = document.querySelector('.hero-campaign-overlay .display-headline');
    if (heroHeadline) {
        heroHeadline.style.opacity = '0';
        heroHeadline.style.transform = 'translateY(20px)';
        setTimeout(() => {
            heroHeadline.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            heroHeadline.style.opacity = '1';
            heroHeadline.style.transform = 'translateY(0)';
        }, 200);
    }

    // Hero sub text animation
    const heroSub = document.querySelector('.hero-campaign-sub');
    if (heroSub) {
        heroSub.style.opacity = '0';
        setTimeout(() => {
            heroSub.style.transition = 'opacity 0.6s ease';
            heroSub.style.opacity = '1';
        }, 500);
    }

    // Hero buttons animation
    const heroActions = document.querySelector('.hero-campaign-actions');
    if (heroActions) {
        heroActions.style.opacity = '0';
        setTimeout(() => {
            heroActions.style.transition = 'opacity 0.6s ease';
            heroActions.style.opacity = '1';
        }, 700);
    }

    // Hero parallax on scroll
    const heroImages = document.querySelector('.hero-images');
    if (heroImages) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < 800) {
                heroImages.style.transform = `translateY(${scrolled * 0.15}px)`;
            }
        }, { passive: true });
    }

    // Portfolio Video Hover Play
    document.querySelectorAll('.portfolio-video').forEach(item => {
        const video = item.querySelector('video');
        const playCircle = item.querySelector('.play-circle');
        const videoSrc = item.getAttribute('data-video');

        if (video && videoSrc) {
            video.src = videoSrc;

            item.addEventListener('mouseenter', () => {
                video.play().catch(() => {});
                if (playCircle) playCircle.style.opacity = '0';
            });

            item.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
                if (playCircle) playCircle.style.opacity = '1';
            });
        }
    });

    // Portfolio image hover overlay
    document.querySelectorAll('.portfolio-img').forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transition = 'transform 0.3s ease';
        });
    });

    // Navbar shadow on scroll
    const nav = document.querySelector('.primary-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            nav.style.boxShadow = '0 1px 0 var(--hairline-soft)';
        } else {
            nav.style.boxShadow = 'none';
        }
    }, { passive: true });

    // CTA section reveal
    const ctaSection = document.querySelector('.cta-section');
    if (ctaSection) {
        const ctaObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('cta-visible');
                    ctaObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        ctaObserver.observe(ctaSection);
    }

    // Price items reveal stagger
    const priceItems = document.querySelectorAll('.price-item');
    priceItems.forEach((item, i) => {
        item.style.transitionDelay = `${i * 100}ms`;
    });

    // Service items reveal stagger
    const serviceItems = document.querySelectorAll('.service-item');
    serviceItems.forEach((item, i) => {
        item.style.transitionDelay = `${i * 100}ms`;
    });

    // Benefit items reveal stagger
    const benefitItems = document.querySelectorAll('.benefit-item');
    benefitItems.forEach((item, i) => {
        item.style.transitionDelay = `${i * 100}ms`;
    });
});
