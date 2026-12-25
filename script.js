// MODERN PORTFOLIO LOGIC

document.addEventListener('DOMContentLoaded', () => {
    // SCROLL REVEAL EFFECT WITH STAGGER
    const observerOptions = {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.08}s`;
        observer.observe(card);
    });

    // HERO ROLE TYPING EFFECT
    const roleEl = document.querySelector('.hero-role');
    if (roleEl) {
        const text = roleEl.textContent;
        roleEl.textContent = '';
        roleEl.style.borderRight = '2px solid var(--accent-cyan)';
        roleEl.style.paddingRight = '0.5rem';
        let i = 0;
        const typeInterval = setInterval(() => {
            roleEl.textContent += text.charAt(i);
            i++;
            if (i >= text.length) {
                clearInterval(typeInterval);
                setTimeout(() => {
                    roleEl.style.borderRight = 'none';
                }, 800);
            }
        }, 90);
    }

    // SMOOTH ANCHOR LINK SCROLLING
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // NAV BACKGROUND CHANGE ON SCROLL
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.padding = '1rem 0';
            nav.style.background = 'rgba(3, 7, 18, 0.95)';
        } else {
            nav.style.padding = '1.5rem 0';
            nav.style.background = 'rgba(3, 7, 18, 0.8)';
        }
    });

    // SPIRAL GALLERY LOGIC
    const carousel = document.getElementById('carousel');
    const items = document.querySelectorAll('.carousel-item');
    let currDegree = 0;
    let autoRotateInterval;

    function setupCarousel() {
        const radius = 650; // Wider radius = more horizontal space between items
        const heightStep = 28; // Vertical offset per item for the spiral/helix effect
        items.forEach((item, index) => {
            const degree = index * (360 / items.length);
            const yOffset = (index - items.length / 2) * heightStep;
            // z-index sorted by depth so items in back paint behind items in front
            const depthZ = Math.cos((degree * Math.PI) / 180);
            item.style.zIndex = Math.round(depthZ * 100 + 100);
            item.style.transform = `rotateY(${degree}deg) translateZ(${radius}px) translateY(${yOffset}px)`;
        });
    }

    function rotateCarousel() {
        carousel.style.transform = `rotateY(${currDegree}deg)`;
    }

    // Auto-rotation
    function startAutoRotate() {
        autoRotateInterval = setInterval(() => {
            currDegree -= 0.2; // Speed of rotation
            rotateCarousel();
        }, 30);
    }

    // Manual rotation via drag/swipe
    let isDragging = false;
    let startX;
    let lastDegree = 0;

    carousel.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.pageX;
        clearInterval(autoRotateInterval);
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const x = e.pageX;
        const walk = (x - startX) * 0.5;
        currDegree = lastDegree + walk;
        rotateCarousel();
    });

    window.addEventListener('mouseup', () => {
        if (isDragging) {
            isDragging = false;
            lastDegree = currDegree;
            startAutoRotate();
        }
    });

    // Hover effect
    carousel.addEventListener('mouseenter', () => clearInterval(autoRotateInterval));
    carousel.addEventListener('mouseleave', () => {
        if (!isDragging) startAutoRotate();
    });

    // Lightbox Logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-lightbox');

    items.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            lightboxImg.src = img.src;
            lightbox.style.display = 'flex';
            // Trigger reflow then add show class for scale animation
            requestAnimationFrame(() => lightbox.classList.add('show'));
        });
    });

    function closeLightbox() {
        lightbox.classList.remove('show');
        setTimeout(() => {
            lightbox.style.display = 'none';
        }, 300);
    }

    closeBtn.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    setupCarousel();
    startAutoRotate();
});
