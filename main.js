document.addEventListener('DOMContentLoaded', function() {
    /* ================= HERO / SCROLL ЛОГИКА ================= */

    const hero = document.getElementById('hero');
    const advantagesSection = document.querySelector('.section.advantages') || document.getElementById('why');
    const scrollIndicator = document.querySelector('.scroll-indicator');

    if (hero && advantagesSection) {
        let isHeroVisible = true;
        let hasHeroEverHidden = false;
        let lastScrollY = window.scrollY;
        let ticking = false;

        hero.style.height = window.innerHeight + 'px';

        function hideHeroIfNeeded(scrollY, direction) {
            const HIDE_SCROLL_THRESHOLD = 30;

            if (direction === 'down' && scrollY > HIDE_SCROLL_THRESHOLD && isHeroVisible) {
                hero.classList.add('hidden');
                isHeroVisible = false;
                hasHeroEverHidden = true;

                if (scrollIndicator) scrollIndicator.classList.add('hidden');
            }
        }

        function showHeroIfNeeded(scrollY, direction) {
            if (!hasHeroEverHidden || isHeroVisible) return;
            if (direction !== 'up') return;

            const rect = advantagesSection.getBoundingClientRect();
            const top = rect.top;
            const SNAP_TOLERANCE = 5;

            if (Math.abs(top) <= SNAP_TOLERANCE) {
                hero.classList.remove('hidden');
                isHeroVisible = true;

                if (scrollY < window.innerHeight / 2 && scrollIndicator) {
                    scrollIndicator.classList.remove('hidden');
                }
            }
        }

        function updateHeroState() {
            const scrollY = window.scrollY;
            const direction = scrollY > lastScrollY ? 'down' : 'up';

            hideHeroIfNeeded(scrollY, direction);
            showHeroIfNeeded(scrollY, direction);

            if (scrollY <= 5 && !isHeroVisible) {
                hero.classList.remove('hidden');
                isHeroVisible = true;
                if (scrollIndicator) scrollIndicator.classList.remove('hidden');
            }

            lastScrollY = scrollY;
        }

        function onScroll() {
            if (!ticking) {
                requestAnimationFrame(() => {
                    updateHeroState();
                    ticking = false;
                });
                ticking = true;
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });

        if (scrollIndicator) {
            scrollIndicator.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();

                console.log('✅ Кнопка нажата!'); // для проверки

                // Скрываем Hero
                hero.classList.add('hidden');
                isHeroVisible = false;
                hasHeroEverHidden = true;

                // Даём время на анимацию Hero (0.8s)
                setTimeout(function() {
                    // Скроллим ровно на начало advantages
                    advantagesSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, 400);
            });
        }

        window.addEventListener('resize', function() {
            hero.style.height = window.innerHeight + 'px';
        });

        updateHeroState();
    }

    /* ========== Якорные ссылки ========== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#!') return;

            if (href === '#hero') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    /* ========== Кнопка наверх ========== */

    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', function() {
            const heroHeight = document.getElementById('hero') ? document.getElementById('hero').offsetHeight : window.innerHeight;
            if (window.scrollY > heroHeight * 2) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ========== Анимация при скролле ========== */

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.advantage-card, .service-item, .master-card, .review-card').forEach(el => {
            if (el) observer.observe(el);
        });
    }

    /* ========== Табы ========== */

    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabId = button.getAttribute('data-tab');

                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));

                button.classList.add('active');
                const targetTab = document.getElementById(tabId);
                if (targetTab) targetTab.classList.add('active');
            });
        });
    }

    /* ========== Галерея ========== */

    const galleryItems = document.querySelectorAll('.gallery-item');
    if (galleryItems.length > 0) {
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.style.cssText = 'display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); z-index: 1000; justify-content: center; align-items: center; cursor: pointer;';

        const lightboxImg = document.createElement('img');
        lightboxImg.style.maxWidth = '90%';
        lightboxImg.style.maxHeight = '90%';
        lightboxImg.style.borderRadius = '8px';
        lightbox.appendChild(lightboxImg);

        document.body.appendChild(lightbox);

        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const imgSrc = item.querySelector('img').src;
                lightboxImg.src = imgSrc;
                lightbox.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            });
        });

        lightbox.addEventListener('click', () => {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    /* ========== Видео ========== */

    const videoTrigger = document.getElementById('videoTrigger');
    const videoPlayer = document.getElementById('videoPlayer');

    if (videoTrigger && videoPlayer) {
        videoTrigger.addEventListener('click', () => {
            videoTrigger.style.display = 'none';
            videoPlayer.style.display = 'block';
            const videoSrc = videoPlayer.src;
            videoPlayer.src = videoSrc + '&autoplay=1';
        });
    }

    /* ========== FAQ ========== */

    const faqQuestions = document.querySelectorAll('.faq-question');

    if (faqQuestions.length > 0) {
        faqQuestions.forEach(question => {
            question.addEventListener('click', () => {
                const answer = question.nextElementSibling;
                const isOpen = answer.classList.contains('open');

                document.querySelectorAll('.faq-answer').forEach(ans => {
                    ans.classList.remove('open');
                    ans.previousElementSibling.classList.remove('active');
                });

                if (!isOpen) {
                    answer.classList.add('open');
                    question.classList.add('active');
                }
            });
        });
    }

    /* ========== Модалка записи ========== */

    const bookButtons = document.querySelectorAll('.btn-book, .btn-outline[data-master]');
    const bookingModal = document.getElementById('bookingModal');
    const selectedServiceSpan = document.getElementById('selectedService');
    const closeModal = document.querySelector('.close-modal');

    if (bookButtons.length > 0) {
        bookButtons.forEach(button => {
            button.addEventListener('click', () => {
                const service = button.getAttribute('data-service') || button.getAttribute('data-master');

                if (selectedServiceSpan) selectedServiceSpan.textContent = service || 'услугу';
                if (bookingModal) bookingModal.style.display = 'flex';
            });
        });
    }

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            if (bookingModal) bookingModal.style.display = 'none';
        });
    }

    if (bookingModal) {
        window.addEventListener('click', e => {
            if (e.target === bookingModal) {
                bookingModal.style.display = 'none';
            }
        });
    }

    /* ========== Карусель отзывов ========== */

    const reviewsSlider = document.querySelector('.reviews-slider');
    if (reviewsSlider) {
        let isDown = false;
        let startX;
        let scrollLeft;

        reviewsSlider.style.cursor = 'grab';

        reviewsSlider.addEventListener('mousedown', e => {
            isDown = true;
            startX = e.pageX - reviewsSlider.offsetLeft;
            scrollLeft = reviewsSlider.scrollLeft;
            reviewsSlider.style.cursor = 'grabbing';
        });

        reviewsSlider.addEventListener('mouseleave', () => {
            isDown = false;
            reviewsSlider.style.cursor = 'grab';
        });

        reviewsSlider.addEventListener('mouseup', () => {
            isDown = false;
            reviewsSlider.style.cursor = 'grab';
        });

        reviewsSlider.addEventListener('mousemove', e => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - reviewsSlider.offsetLeft;
            const walk = (x - startX) * 2;
            reviewsSlider.scrollLeft = scrollLeft - walk;
        });

        setInterval(() => {
            if (!isDown) {
                const maxScroll = reviewsSlider.scrollWidth - reviewsSlider.clientWidth;
                if (reviewsSlider.scrollLeft >= maxScroll - 10) {
                    reviewsSlider.scrollLeft = 0;
                } else {
                    reviewsSlider.scrollLeft += 350;
                }
            }
        }, 5000);
    }

    /* ========== yclients ========== */

    if (typeof yclientsWidget !== 'undefined') {
        yclientsWidget.init({
            widgetId: 'n1391347',
            containerId: 'yclients-widget'
        });
    } else {
        const yclientsWidgetContainer = document.getElementById('yclients-widget');
        if (yclientsWidgetContainer) {
            yclientsWidgetContainer.innerHTML = '<a href="#" target="_blank">Для записи перейдите в нашу систему бронирования</a>';
        }
    }
});
