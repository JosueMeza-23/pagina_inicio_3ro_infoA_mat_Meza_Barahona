document.addEventListener("DOMContentLoaded", () => {
    // Seleccionar los bloques de imágenes de la izquierda y de la derecha
    const leftSlides = document.querySelectorAll("#carousel-left .slide");
    const rightSlides = document.querySelectorAll("#carousel-right .slide");
    
    let currentSlideIndex = 0;
    const totalSlides = leftSlides.length; // Es 3
    const timeInterval = 6000; // 6 segundos

    function rotateBanner() {
        // --- Cambiar lado Izquierdo ---
        leftSlides[currentSlideIndex].classList.remove("active");
        
        // --- Cambiar lado Derecho ---
        rightSlides[currentSlideIndex].classList.remove("active");

        // Calcular el siguiente índice (0 -> 1 -> 2 y vuelve a 0)
        currentSlideIndex = (currentSlideIndex + 1) % totalSlides;

        // Activar la nueva imagen y leyenda de ambos lados
        leftSlides[currentSlideIndex].classList.add("active");
        rightSlides[currentSlideIndex].classList.add("active");
    }

    // Ejecutar el cambio automático cada 6 segundos
    setInterval(rotateBanner, timeInterval);
});