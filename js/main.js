document.querySelectorAll('.radial').forEach(el => {
    const target = Math.max(0, Math.min(100, Number(el.dataset.value || 0)));
    const duration = 900;
    const start = performance.now();

    function frame(now) {
        const t = Math.min(1, (now - start) / duration);
        const current = Math.round(t * target);
        el.style.setProperty('--percent', current + '%');
        el.querySelector('.center span').textContent = current + '%';
        if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
});


const projects = [
    {
        title: "E-COMMERCE",
        description: "Plataforma de comercio electrónico moderna con diseño minimalista y experiencia de usuario optimizada.",
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=900&fit=crop",
        icon: "🛒"
    },
    {
        title: "FITNESS APP",
        description: "Aplicación móvil para seguimiento de ejercicios y nutrición con sistema de gamificación integrado.",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=900&fit=crop",
        icon: "💪"
    },
    {
        title: "BRANDING",
        description: "Identidad visual completa para startup tecnológica incluyendo logo, colores y guía de marca.",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=900&fit=crop",
        icon: "🎨"
    },
    {
        title: "DASHBOARD",
        description: "Panel de control interactivo con visualización de datos en tiempo real y análisis avanzado.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=900&fit=crop",
        icon: "📊"
    },
    {
        title: "UI/UX DESIGN",
        description: "Sistema de diseño completo para aplicación bancaria con enfoque en accesibilidad y usabilidad.",
        image: "https://images.unsplash.com/photo-1561070791-36c11767b26a?w=800&h=900&fit=crop",
        icon: "✨"
    },
    {
        title: "3D PORTFOLIO",
        description: "Sitio web interactivo con elementos 3D y animaciones inmersivas usando WebGL.",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=900&fit=crop",
        icon: "🎮"
    }
];

let currentIndex = 0;

// =========================
// FUNCIONES DEL CARRUSEL
// =========================
function renderCarousel() {
    const track = document.getElementById('carouselTrack');
    const indicators = document.getElementById('indicators');
    
    if (!track || !indicators) return;
    
    track.innerHTML = '';
    indicators.innerHTML = '';

    projects.forEach((project, index) => {
        // Crear item del carrusel
        const item = document.createElement('div');
        item.className = 'carousel-item';
        
        let itemClass = 'hidden';
        if (index === currentIndex) {
            itemClass = 'active';
        } else if (index === getPrevIndex(currentIndex)) {
            itemClass = 'prev';
        } else if (index === getNextIndex(currentIndex)) {
            itemClass = 'next';
        }
        
        item.classList.add(itemClass);
        
        item.innerHTML = `
            <img class="item-image" src="${project.image}" alt="${project.title}">
            <div class="item-content">
                <div class="item-icon">${project.icon}</div>
                <h2 class="item-title">${project.title}</h2>
                <p class="item-description">${project.description}</p>
            </div>
        `;
        
        track.appendChild(item);

        // Crear indicador
        const indicator = document.createElement('div');
        indicator.className = 'indicator';
        if (index === currentIndex) {
            indicator.classList.add('active');
        }
        indicator.onclick = () => goToSlide(index);
        indicators.appendChild(indicator);
    });
}

function getPrevIndex(current) {
    return current === 0 ? projects.length - 1 : current - 1;
}

function getNextIndex(current) {
    return current === projects.length - 1 ? 0 : current + 1;
}

function nextSlide() {
    currentIndex = getNextIndex(currentIndex);
    renderCarousel();
}

function prevSlide() {
    currentIndex = getPrevIndex(currentIndex);
    renderCarousel();
}

function goToSlide(index) {
    currentIndex = index;
    renderCarousel();
}

// =========================
// NAVEGACIÓN CON TECLADO
// =========================
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
});

// =========================
// SOPORTE TÁCTIL (SWIPE)
// =========================
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (touchEndX < touchStartX - 50) nextSlide();
    if (touchEndX > touchStartX + 50) prevSlide();
}

// =========================
// INICIALIZAR AL CARGAR
// =========================
document.addEventListener('DOMContentLoaded', function() {
    renderCarousel();
});