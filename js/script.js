document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Portfolio Video Hover Play
    document.querySelectorAll('.portfolio-video').forEach(item => {
        const video = item.querySelector('video');
        const playCircle = item.querySelector('.play-circle');
        const videoSrc = item.getAttribute('data-video');

        if (video && videoSrc) {
            video.src = videoSrc;

            item.addEventListener('mouseenter', () => {
                video.play();
                if (playCircle) playCircle.style.opacity = '0';
            });

            item.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
                if (playCircle) playCircle.style.opacity = '1';
            });
        }
    });
});
