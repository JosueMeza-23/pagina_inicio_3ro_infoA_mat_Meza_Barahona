document.addEventListener("DOMContentLoaded", function () {
    
    // ==========================================
    // 1. PESTAÑAS INTERACTIVAS DEL MEGA DROPDOWN (COMERCIALES)
    // ==========================================
    const megaTabs = document.querySelectorAll(".mega-tab");
    const megaCards = document.querySelectorAll(".mega-product-card");

    megaTabs.forEach(tab => {
        tab.addEventListener("click", function (e) {
            e.stopPropagation(); 
            
            megaTabs.forEach(t => t.classList.remove("active"));
            this.classList.add("active");

            const filterValue = this.getAttribute("data-mega-filter");

            megaCards.forEach(card => {
                if (filterValue === "all" || card.getAttribute("data-mega-cat") === filterValue) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // ==========================================
    // 2. FILTRADO DEL SLIDER INFERIOR
    // ==========================================
    const filterTabs = document.querySelectorAll(".filter-tabs .tab");
    const modelCards = document.querySelectorAll(".model-item-card");
    const sliderContainer = document.querySelector(".models-slider-container");

    filterTabs.forEach(tab => {
        tab.addEventListener("click", function () {
            filterTabs.forEach(t => t.classList.remove("active"));
            this.classList.add("active");

            const filter = this.getAttribute("data-filter");

            modelCards.forEach(card => {
                if (filter === "all" || card.getAttribute("data-category") === filter) {
                    card.style.display = "flex"; // Se ajusta a flex para no romper su alineación interna
                } else {
                    card.style.display = "none";
                }
            });

            if (sliderContainer) {
                sliderContainer.scrollTo({ left: 0, behavior: 'instant' });
            }
        });
    });

    // ==========================================
    // 3. NAVEGACIÓN POR FLECHAS (SLIDER)
    // ==========================================
    const prevBtn = document.querySelector(".prev-arrow");
    const nextBtn = document.querySelector(".next-arrow");

    if (sliderContainer && prevBtn && nextBtn) {
        prevBtn.addEventListener("click", () => {
            sliderContainer.scrollBy({ left: -304, behavior: 'smooth' }); // Ancho de tarjeta + gap
        });

        nextBtn.addEventListener("click", () => {
            sliderContainer.scrollBy({ left: 304, behavior: 'smooth' });
        });
    }

    // ==========================================================================
    // 4. LÓGICA DEL HERO BANNER (CARRUSEL PRINCIPAL)
    // ==========================================================================
    const slides = document.querySelectorAll(".carousel-slide");
    const dots = document.querySelectorAll(".carousel-dot");
    const playPauseBtn = document.getElementById("carousel-play-pause");
    
    let currentIndex = 0;
    let isPlaying = true;
    let slideInterval;

    function goToSlide(index) {
        if (slides.length === 0 || dots.length === 0) return;

        slides[currentIndex].classList.remove("active");
        dots[currentIndex].classList.remove("active");
        
        currentIndex = index;
        
        slides[currentIndex].classList.add("active");
        dots[currentIndex].classList.add("active");
    }

    function nextSlide() {
        let nextIndex = (currentIndex + 1) % slides.length;
        goToSlide(nextIndex);
    }

    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(slideInterval);
    }

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            goToSlide(index);
            if (isPlaying) {
                stopAutoSlide();
                startAutoSlide();
            }
        });
    });

    if (playPauseBtn) {
        playPauseBtn.addEventListener("click", () => {
            if (isPlaying) {
                stopAutoSlide();
                playPauseBtn.innerHTML = "<span>▶</span>"; 
                isPlaying = false;
            } else {
                startAutoSlide();
                playPauseBtn.innerHTML = "<span>║</span>"; 
                isPlaying = true;
            }
        });
    }

    if (slides.length > 0) {
        startAutoSlide();
    }
});