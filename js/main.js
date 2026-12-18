window.addEventListener('scroll', updateHeaderAppearance, { passive: true });

window.addEventListener('DOMContentLoaded', () => {
    // 1. Inicializar fechas de reserva, estado del carrito y la pastilla de idioma
    initReservationDefaults();
    loadCartFromStorage();
    updateCartUI();
    updateLangPill();

    // 2. Recuperar el idioma guardado (o usar 'es' por defecto) y renderizar la carta una sola vez
    const savedLang = localStorage.getItem('wuwei_lang');
    if (savedLang && I18N[savedLang]) {
        setLanguage(savedLang);
    } else {
        renderAllMenus();
        updateBannerDishes('es');
    }

    // 3. Recuperar la vista activa según el hash de la URL (#carta, #takeaway, etc.)
    const initialView = window.location.hash.replace('#', '') || 'home';
    history.replaceState({ view: initialView }, '', `#${initialView}`);
    navigateTo(initialView, false);

    // 4. Precarga de las imagenes del easter egg
    if ('requestIdleCallback' in window) {
        requestIdleCallback(preloadFortuneCookieAssets);
    } else {
        setTimeout(preloadFortuneCookieAssets, 1500);
    }
});

window.addEventListener('resize', updateLangPill, { passive: true });

let activeSlide = 0;

function rotateHeroSlides() {
    if (currentView !== 'home') return;
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length < 2) return;

    slides[activeSlide].classList.remove('opacity-100');
    slides[activeSlide].classList.add('opacity-0', 'pointer-events-none');

    activeSlide = (activeSlide + 1) % slides.length;

    slides[activeSlide].classList.remove('opacity-0', 'pointer-events-none');
    slides[activeSlide].classList.add('opacity-100');
}

// Listener globar para mayor accesibilidad
setInterval(rotateHeroSlides, 6000);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeFortuneCookie();
        closeCartModal();
        closeLegalModal();
        closeDishModal();
        closeNavMenu();
        closeTakeawayNotice();
        closeClearCartModal();
        document.getElementById('category-dropdown-list')?.classList.add('hidden');
    }
});

document.addEventListener('click', (e) => {
    const categoryMenu = document.getElementById('floating-category-menu');
    const dropdown = document.getElementById('category-dropdown-list');

    // Si el desplegable está abierto y el clic no fue dentro del menú ni de su botón
    if (categoryMenu && dropdown && !dropdown.classList.contains('hidden')) {
        if (!categoryMenu.contains(e.target)) {
            dropdown.classList.add('hidden');
        }
    }
});

// Para que active: funcione correctamente en iOS
document.addEventListener('touchstart', () => {}, { passive: true });

document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('button');
    if (
        !btn ||
        btn.classList.contains('pan-fortune-trigger') ||
        btn.closest('#fullscreen-nav-menu') ||
        btn.id === 'floating-nav-btn'
    ) {
        return;
    }

    btn.classList.remove('tap-pop');
    void btn.offsetWidth;
    btn.classList.add('tap-pop');

    // Limpieza garantizada aunque el botón se oculte antes de terminar los 200ms
    clearTimeout(btn._tapPopTimer);
    btn._tapPopTimer = setTimeout(() => {
        btn.classList.remove('tap-pop');
    }, 220);
}, { passive: true });