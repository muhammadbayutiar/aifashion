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

    // Scroll Reveal
    const revealElements = document.querySelectorAll('[data-reveal]');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, index * 100);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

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

    // Navbar shadow on scroll
    const nav = document.querySelector('.primary-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            nav.style.boxShadow = '0 1px 0 var(--hairline-soft)';
        } else {
            nav.style.boxShadow = 'none';
        }
    }, { passive: true });
});
