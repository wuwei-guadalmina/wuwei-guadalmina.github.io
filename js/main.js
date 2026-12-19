window.addEventListener('scroll', updateHeaderAppearance, { passive: true });

window.addEventListener('DOMContentLoaded', () => {
    // 1. Inicializar fechas de reserva y estado del carrito
    initReservationDefaults();
    loadCartFromStorage();
    updateCartUI();

    // 2. Recuperar el idioma guardado (o usar 'es' por defecto) sin recalcular aún la cabecera
    const savedLang = localStorage.getItem('wuwei_lang');
    if (savedLang && I18N[savedLang]) {
        setLanguage(savedLang, false);
    } else {
        renderAllMenus();
        updateBannerDishes('es');
    }

    // 3. Recuperar la vista activa y navegar (esto ya actualiza cabecera, subtítulo y pastilla UNA sola vez)
    const initialView = window.location.hash.replace('#', '') || 'home';
    history.replaceState({ view: initialView }, '', `#${initialView}`);
    navigateTo(initialView, false);

    // 4. Precarga de las imágenes del easter egg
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
    if (e.key !== 'Escape') return;

    const dropdown = document.getElementById('category-dropdown-list');
    if (dropdown && !dropdown.classList.contains('hidden')) {
        dropdown.classList.add('hidden');
        return;
    }

    if (!document.getElementById('clear-cart-modal')?.classList.contains('hidden')) {
        closeClearCartModal();
    } else if (isBottomSheetOpen('cart-modal')) {
        closeCartModal();
    } else if (isBottomSheetOpen('legal-modal')) {
        closeLegalModal();
    } else if (isBottomSheetOpen('dish-modal')) {
        closeDishModal();
    } else if (!document.getElementById('closed-modal')?.classList.contains('hidden')) {
        closeTakeawayNotice();
    } else if (isNavMenuOpen()) {
        closeNavMenu();
    } else if (isFortuneModalOpen()) {
        closeFortuneCookie();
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

    const animClass = btn.closest('.bg-wuwei-red.divide-y') ? 'tap-pop-flat' : 'tap-pop';

    btn.classList.remove('tap-pop', 'tap-pop-flat');
    void btn.offsetWidth;
    btn.classList.add(animClass);

    clearTimeout(btn._tapPopTimer);
    btn._tapPopTimer = setTimeout(() => {
        btn.classList.remove('tap-pop', 'tap-pop-flat');
    }, 260);
}, { passive: true });