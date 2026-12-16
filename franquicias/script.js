document.addEventListener('DOMContentLoaded', () => {
    function initSlider(containerSelector, cardSelector, prevBtnSelector, nextBtnSelector) {
        const container = document.querySelector(containerSelector);
        const cards = document.querySelectorAll(cardSelector);
        const prevBtn = document.querySelector(prevBtnSelector);
        const nextBtn = document.querySelector(nextBtnSelector);

        if (!container || !cards.length || !prevBtn || !nextBtn) return;

        let currentIndex = 0;
        const totalCards = cards.length;

        function updateSlider() {
            const cardWidth = cards[0].offsetWidth + (parseFloat(getComputedStyle(cards[0]).marginLeft) * 2);
            const offset = -currentIndex * cardWidth;
            container.style.transform = `translateX(${offset}px)`;
        }

        nextBtn.addEventListener('click', () => {
            if (currentIndex < totalCards - 1) {
                currentIndex++;
            } else {
                currentIndex = 0;
            }
            updateSlider();
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                currentIndex = totalCards - 1;
            }
            updateSlider();
        });

        // Update slider on resize to handle width changes
        window.addEventListener('resize', updateSlider);
    }

    // Initialize all sliders
    initSlider('.services-container', '.services-card', '#services-prev', '#services-next');
    initSlider('.reviews-container', '.review-card', '.reviews #sliders-buttons .prev', '.reviews #sliders-buttons .next');
    initSlider('.carrusel-content', '.carrusel-item', '.carrusel-section .prev', '.carrusel-section .next');

    // Navigation Menu Toggle (Accordion Style)
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu if clicking outside
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // Hover sound/animation effect for buttons (visual only)
    const buttons = document.querySelectorAll('button, .nav-link');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transition = 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
    });

    

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .metric-card, .review-card, .services-card, .graphics-container').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    const graphicsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bars = entry.target.querySelectorAll('.barra');
                bars.forEach(bar => {
                    const targetWidth = getComputedStyle(bar).getPropertyValue('--target-width');
                    bar.style.width = targetWidth;
                });
            }
        });
    }, { threshold: 0.5 });

    const graphicsContainer = document.querySelector('.graphics-barras-container');
    if (graphicsContainer) {
        graphicsObserver.observe(graphicsContainer);
    }

    // Drag to scroll for history timeline
    const historyContent = document.querySelector('.history-content');
    if (historyContent) {
        let isDown = false;
        let startX;
        let scrollLeft;

        historyContent.addEventListener('mousedown', (e) => {
            isDown = true;
            historyContent.style.cursor = 'grabbing';
            startX = e.pageX - historyContent.offsetLeft;
            scrollLeft = historyContent.scrollLeft;
        });

        historyContent.addEventListener('mouseleave', () => {
            isDown = false;
            historyContent.style.cursor = 'grab';
        });

        historyContent.addEventListener('mouseup', () => {
            isDown = false;
            historyContent.style.cursor = 'grab';
        });

        historyContent.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - historyContent.offsetLeft;
            const walk = (x - startX) * 2; // Scroll speed multiplier
            historyContent.scrollLeft = scrollLeft - walk;
        });
    }
});
