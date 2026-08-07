document.addEventListener("DOMContentLoaded", function () {
    
    // ==========================================
    // 1. PESTAÑAS INTERACTIVAS DEL MEGA DROPDOWN
    // ==========================================
    const megaTabs = document.querySelectorAll(".mega-tab");
    const megaCards = document.querySelectorAll(".mega-product-card");

    megaTabs.forEach(tab => {
        tab.addEventListener("click", function (e) {
            e.stopPropagation(); // Evita cierres accidentales del menú superior
            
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
    // 2. FILTRADO Y REINICIO DEL SLIDER INFERIOR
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
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });

            // FIX: Reinicia el scroll al inicio para evitar huecos en blanco al cambiar de pestaña
            if (sliderContainer) {
                sliderContainer.scrollTo({ left: 0, behavior: 'instant' });
            }
        });
    });

    // ==========================================
    // 3. NAVEGACIÓN POR FLECHAS (DESPLAZAMIENTO)
    // ==========================================
    const prevBtn = document.querySelector(".prev-arrow");
    const nextBtn = document.querySelector(".next-arrow");

    // Aplicamos el scroll directamente al contenedor con 'overflow: hidden'
    if (sliderContainer && prevBtn && nextBtn) {
        prevBtn.addEventListener("click", () => {
            sliderContainer.scrollBy({ left: -320, behavior: 'smooth' }); // Ajustado a 320px aproximados por tarjeta + gap
        });

        nextBtn.addEventListener("click", () => {
            sliderContainer.scrollBy({ left: 320, behavior: 'smooth' });
        });
    }

    // ==========================================================================
    // 4. LÓGICA DEL HERO BANNER DINÁMICO (CARRUSEL PRINCIPAL)
    // ==========================================================================
    const slides = document.querySelectorAll(".carousel-slide");
    const dots = document.querySelectorAll(".carousel-dot");
    const playPauseBtn = document.getElementById("carousel-play-pause");
    
    let currentIndex = 0;
    let isPlaying = true;
    let slideInterval;

    // Función para cambiar de diapositiva de forma segura
    function goToSlide(index) {
        if (slides.length === 0 || dots.length === 0) return;

        // Quitar la clase activa de la diapositiva y punto actual
        slides[currentIndex].classList.remove("active");
        dots[currentIndex].classList.remove("active");
        
        // Actualizar el índice
        currentIndex = index;
        
        // Añadir la clase activa a la nueva diapositiva y punto
        slides[currentIndex].classList.add("active");
        dots[currentIndex].classList.add("active");
    }

    // Avanzar automáticamente a la siguiente diapositiva
    function nextSlide() {
        let nextIndex = (currentIndex + 1) % slides.length;
        goToSlide(nextIndex);
    }

    // Iniciar el temporizador automático (cambia cada 5 segundos)
    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    // Detener el temporizador automático
    function stopAutoSlide() {
        clearInterval(slideInterval);
    }

    // Evento para los puntos indicadores (Dots)
    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            goToSlide(index);
            // Si está reproduciendo, reiniciamos el tiempo para que no salte inmediatamente
            if (isPlaying) {
                stopAutoSlide();
                startAutoSlide();
            }
        });
    });

    // Evento para el botón de Play / Pause
    if (playPauseBtn) {
        playPauseBtn.addEventListener("click", () => {
            if (isPlaying) {
                stopAutoSlide();
                playPauseBtn.innerHTML = "<span>▶</span>"; // Icono de Play
                isPlaying = false;
            } else {
                startAutoSlide();
                playPauseBtn.innerHTML = "<span>║</span>"; // Icono de Pause
                isPlaying = true;
            }
        });
    }

    // Inicializar el carrusel automático si existen elementos
    if (slides.length > 0) {
        startAutoSlide();
    }
});