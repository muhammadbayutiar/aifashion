document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Portfolio Video Hover Play
    document.querySelectorAll('.portfolio-item.video').forEach(item => {
        const video = item.querySelector('video');
        const playBtn = item.querySelector('.play-btn');

        if (video) {
            item.addEventListener('mouseenter', () => {
                video.play();
                if (playBtn) playBtn.style.opacity = '0';
            });

            item.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
                if (playBtn) playBtn.style.opacity = '1';
            });

            item.addEventListener('click', () => {
                if (video.paused) {
                    video.play();
                    if (playBtn) playBtn.style.opacity = '0';
                } else {
                    video.pause();
                    if (playBtn) playBtn.style.opacity = '1';
                }
            });
        }
    });
});