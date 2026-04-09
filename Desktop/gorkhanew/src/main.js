        const menuBtn = document.getElementById("menuBtn");
        const closeBtn = document.getElementById("closeBtn");
        const mobileMenu = document.querySelector("[data-menu]");
        const mobileOverlay = document.querySelector("[data-overlay]");

        function openMenu() {
            mobileMenu.classList.remove("translate-x-full");
            mobileOverlay.classList.remove("opacity-0", "invisible");
            document.body.style.overflow = "hidden";
        }

        function closeMenu() {
            mobileMenu.classList.add("translate-x-full");
            mobileOverlay.classList.add("opacity-0", "invisible");
            document.body.style.overflow = "";
        }

        menuBtn.addEventListener("click", openMenu);
        closeBtn.addEventListener("click", closeMenu);
        mobileOverlay.addEventListener("click", closeMenu);

        document.querySelectorAll(".mobile-nav-toggle").forEach((toggle) => {
            toggle.addEventListener("click", function () {
                const wrapper = this.closest(".mobile-nav-wrapper");
                const navItem = wrapper.querySelector(".mobile-nav-item");
                const chevron = this.querySelector(".fa-chevron-down");
                navItem.classList.toggle("max-h-0");
                navItem.classList.toggle("!max-h-96");
                chevron.classList.toggle("rotate-180");
            });
        });

        var swiper = new Swiper(".heroSwiper", {
            loop: true,
            speed: 1000,
            autoplay: {
                delay: 6000,
                disableOnInteraction: false,
            },
            on: {
                slideChangeTransitionStart: function () {
                    var slides = document.querySelectorAll('.heroSwiper .swiper-slide-active');
                    slides.forEach(function(slide) {
                        var elements = slide.querySelectorAll('.animate-fade-in-up, .hero-title, .hero-subtitle');
                        elements.forEach(function(el) {
                            el.classList.remove('opacity-0');
                            el.style.animation = 'none';
                        });
                    });
                },
                slideChangeTransitionEnd: function () {
                    var activeSlide = document.querySelector('.heroSwiper .swiper-slide-active');
                    if (activeSlide) {
                        var animatedElements = activeSlide.querySelectorAll('.animate-fade-in-up');
                        animatedElements.forEach(function(el, index) {
                            el.style.animationDelay = (index * 0.2) + 's';
                            el.style.animation = 'fadeInUp 0.8s ease-out forwards';
                        });
                    }
                }
            }
        });

        document.getElementById('sliderPrev').addEventListener('click', function() {
            swiper.slidePrev();
        });

        document.getElementById('sliderNext').addEventListener('click', function() {
            swiper.slideNext();
        });

        var destinationSwiper = new Swiper(".destinationSwiper", {
            slidesPerView: 1,
            spaceBetween: 30,
            centeredSlides: true,
            speed: 800,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".destination-pagination",
                clickable: true,
            },
            breakpoints: {
                640: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 40,
                },
            },
            on: {
                init: function() {
                    updateActiveCard(this);
                },
                slideChange: function() {
                    updateActiveCard(this);
                }
            }
        });

        function updateActiveCard(swiper) {
            document.querySelectorAll('.destination-card').forEach(card => {
                card.classList.remove('is-active');
            });
            var activeSlide = swiper.slides[swiper.activeIndex];
            if (activeSlide) {
                activeSlide.classList.add('is-active');
            }
        }

        document.querySelector('.destinationPrev').addEventListener('click', function(e) {
            e.preventDefault();
            destinationSwiper.slidePrev();
        });

        document.querySelector('.destinationNext').addEventListener('click', function(e) {
            e.preventDefault();
            destinationSwiper.slideNext();
        });

        var trendingSwiper = new Swiper(".trendingSwiper", {
            slidesPerView: 3,
            spaceBetween: 24,
            speed: 800,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".trending-pagination",
                clickable: true,
            }
        });

        document.querySelector('.trendingPrev').addEventListener('click', function(e) {
            e.preventDefault();
            trendingSwiper.slidePrev();
        });

        document.querySelector('.trendingNext').addEventListener('click', function(e) {
            e.preventDefault();
            trendingSwiper.slideNext();
        });

        var testimonialSwiper = new Swiper(".testimonialSwiper", {
            slidesPerView: 2,
            spaceBetween: 24,
            speed: 800,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".testimonial-pagination",
                clickable: true,
            }
        });

        document.querySelector('.testimonialPrev').addEventListener('click', function(e) {
            e.preventDefault();
            testimonialSwiper.slidePrev();
        });

        document.querySelector('.testimonialNext').addEventListener('click', function(e) {
            e.preventDefault();
            testimonialSwiper.slideNext();
        });

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal-on-scroll').forEach(el => {
            observer.observe(el);
        });

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href !== '#') {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });