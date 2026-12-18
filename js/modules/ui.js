// -----------------------------------------------------------------
// 7. NAVEGACIÓN ENTRE VISTAS, ÍNDICE Y CAMBIO DE IDIOMA
// -----------------------------------------------------------------
let currentLang = 'es';
let currentView = 'home';

function isRestaurantOpen() {
    const spainTime = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Madrid' }));
    const day = spainTime.getDay();
    if (day === 1) return false;

    const totalMinutes = spainTime.getHours() * 60 + spainTime.getMinutes();
    return totalMinutes >= (13 * 60) && totalMinutes < (23 * 60);
}

function navigateTo(view, saveHistory = true) {
    document.querySelectorAll('.tap-pop').forEach(el => el.classList.remove('tap-pop'));
    
    // 1. Ocultar todas las vistas
    document.querySelectorAll('.view-section').forEach(section => {
        section.classList.add('hidden');
    });

    // 2. Mostrar la vista solicitada (si no existe, vuelve a 'home')
    const target = document.getElementById(`view-${view}`) || document.getElementById('view-home');
    const resolvedView = target ? target.id.replace('view-', '') : 'home';
    if (target) target.classList.remove('hidden');

    currentView = resolvedView;
    updateHeaderSubtitle();

    // 3. Mostrar u ocultar la flecha "Volver" de la barra superior
    const backBtn = document.getElementById('btn-back-home');
    if (backBtn) {
        if (resolvedView === 'home') {
            backBtn.classList.add('hidden');
            backBtn.classList.remove('flex');
        } else {
            backBtn.classList.remove('hidden');
            backBtn.classList.add('flex');
        }
    }

    // 4. Mostrar el botón flotante del CARRITO solo en "Para llevar"
    const cartBar = document.getElementById('floating-cart-bar');
    if (cartBar) {
        if (resolvedView === 'takeaway') {
            cartBar.classList.remove('hidden');
        } else {
            cartBar.classList.add('hidden');
        }
    }

    // 5. Mostrar el botón flotante de ÍNDICE en "Carta" y "Para llevar"
    const catMenu = document.getElementById('floating-category-menu');
    const catDropdown = document.getElementById('category-dropdown-list');
    if (catDropdown) catDropdown.classList.add('hidden');
    if (catMenu) {
        if (resolvedView === 'carta' || resolvedView === 'takeaway') {
            catMenu.classList.remove('hidden');
        } else {
            catMenu.classList.add('hidden');
        }
    }

    const navBtn = document.getElementById('floating-nav-btn');
    if (navBtn) {
        if (resolvedView === 'carta' || resolvedView === 'takeaway') {
            navBtn.classList.add('hidden');
            navBtn.classList.remove('flex');
        } else {
            navBtn.classList.remove('hidden');
            navBtn.classList.add('flex');
        }
    }

    // 6. Mostrar aviso si entra a "Para llevar" fuera de horario
    if (resolvedView === 'takeaway' && !isRestaurantOpen()) {
        openTakeawayNotice();
    }

    // 7. Guardar en el historial para que el botón "Atrás" del móvil funcione
    if (saveHistory && window.location.hash !== `#${resolvedView}`) {
        history.pushState({ view: resolvedView }, '', `#${resolvedView}`);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    updateHeaderAppearance();
}

function updateHeaderSubtitle() {
    const sub = document.getElementById('header-view-subtitle');
    const dict = I18N[currentLang];
    if (!sub) return;
    if (currentView === 'home') sub.textContent = dict.subtitleHome;
    if (currentView === 'carta') sub.textContent = dict.subtitleCarta;
    if (currentView === 'takeaway') sub.textContent = dict.subtitleTakeaway;
    if (currentView === 'reservar') sub.textContent = dict.subtitleReservar;
}

function updateHeaderAppearance() {
    const header = document.getElementById('main-header');
    const brandTitle = document.getElementById('header-brand-title');
    const brandSub = document.getElementById('header-view-subtitle');
    const langBox = document.getElementById('lang-switcher-box');
    const hero = document.getElementById('hero-banner');
    if (!header) return;

    const heroHeight = hero ? hero.offsetHeight - 64 : 260;
    const isTransparent = (currentView === 'home') && (window.scrollY < heroHeight);

    if (isTransparent) {
        header.className = 'fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-transparent border-b border-transparent';
        brandTitle.className = 'font-serif font-bold text-lg tracking-wide text-white block leading-none transition-colors duration-300';
        brandSub.className = 'text-[11px] font-medium text-white/85 uppercase tracking-wider block mt-0.5 transition-colors duration-300';
        langBox.className = 'relative flex items-center bg-black/35 backdrop-blur-md p-1 rounded-xl border border-white/20 transition-all duration-300';
    } else {
        header.className = 'fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-xs';
        brandTitle.className = 'font-serif font-bold text-lg tracking-wide text-stone-900 block leading-none transition-colors duration-300';
        brandSub.className = 'text-[11px] font-medium text-stone-500 uppercase tracking-wider block mt-0.5 transition-colors duration-300';
        langBox.className = 'relative flex items-center bg-stone-100 p-1 rounded-xl border border-stone-200 transition-all duration-300';
    }

    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.dataset.lang === currentLang) {
            btn.className = 'lang-btn relative z-10 px-2.5 py-1.5 rounded-lg text-xs font-bold text-white transition-colors duration-200';
        } else {
            btn.className = isTransparent
                ? 'lang-btn relative z-10 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-white/90 hover:text-white transition-colors duration-200'
                : 'lang-btn relative z-10 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-stone-600 hover:text-stone-900 transition-colors duration-200';
        }
    });

    updateLangPill();
}

function setLanguage(lang) {
    localStorage.setItem('wuwei_lang', lang);
    if (!I18N[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.dataset.lang === lang) {
            btn.className = 'lang-btn relative z-10 px-2.5 py-1.5 rounded-lg text-xs font-bold text-white transition-colors duration-200';
        } else {
            btn.className = 'lang-btn relative z-10 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-stone-600 hover:text-stone-900 transition-colors duration-200';
        }
    });

    updateLangPill();

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key]) {
            el.placeholder = dict[key];
        }
    });

    updateHeaderAppearance();
    updateHeaderSubtitle();
    updateBannerDishes(lang);
    renderAllMenus();
    refreshAllItemLineActions();
    updateCartUI();
    updateAvailableReservationTimes();
}

function updateLangPill() {
    const pill = document.getElementById('lang-active-pill');
    const activeBtn = document.querySelector(`.lang-btn[data-lang="${currentLang}"]`);
    if (!pill || !activeBtn) return;

    pill.style.width = `${activeBtn.offsetWidth}px`;
    pill.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`; // 4px = p-1 del contenedor
}

function showToast(text) {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;
    toast.textContent = text;
    toast.classList.remove('opacity-0');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.add('opacity-0');
    }, 1800);
}

function toggleCategoryDropdown() {
    const dropdown = document.getElementById('category-dropdown-list');
    dropdown.classList.toggle('hidden');
}

function scrollToCategory(catId) {
    document.getElementById('category-dropdown-list').classList.add('hidden');
    const prefix = currentView === 'takeaway' ? 'takeaway-' : 'carta-';
    const target = document.getElementById(`${prefix}${catId}`);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// -----------------------------------------------------------------
// GESTIÓN CENTRALIZADA DE POP-UPS CON BOTÓN "ATRÁS" DEL NAVEGADOR
// -----------------------------------------------------------------
let closingOverlayFromButton = false;
let toastTimer = null;

window.addEventListener('popstate', () => {
    // 1. Si el cierre vino de pulsar la "X" o "Cancelar" en pantalla, ignorar este popstate
    if (closingOverlayFromButton) {
        closingOverlayFromButton = false;
        return;
    }

    // 2. Cerrar primero cualquier pop-up o menú abierto sin cambiar de vista
    if (!document.getElementById('clear-cart-modal')?.classList.contains('hidden')) {
        closeClearCartModal(true);
        return;
    }
    if (isBottomSheetOpen('cart-modal')) {
        closeCartModal(true);
        return;
    }
    if (isBottomSheetOpen('legal-modal')) {
        closeLegalModal(true);
        return;
    }
    if (isBottomSheetOpen('dish-modal')) {
        closeDishModal(true);
        return;
    }
    if (!document.getElementById('closed-modal')?.classList.contains('hidden')) {
        closeTakeawayNotice(true);
        return;
    }
    if (isNavMenuOpen()) {
        closeNavMenu(true);
        return;
    }
    if (isFortuneModalOpen()) {
        closeFortuneCookie(true);
        return;
    }

    // 3. Si no había pop-ups abiertos, navegar entre vistas normalmente
    const viewFromHash = window.location.hash.replace('#', '') || 'home';
    navigateTo(viewFromHash, false);
});

function pushOverlayHistory(overlayName) {
    if (history.state?.overlay !== overlayName) {
        history.pushState(
            { view: currentView, overlay: overlayName },
            '',
            window.location.hash || `#${currentView}`
        );
    }
}

function popOverlayHistory(overlayName, fromPopstate = false) {
    if (!fromPopstate && history.state?.overlay === overlayName) {
        closingOverlayFromButton = true;
        history.back();
    }
}

// Helper reutilizable para ambos modales deslizables desde abajo
function isBottomSheetOpen(modalId) {
    const modal = document.getElementById(modalId);
    return modal && !modal.classList.contains('pointer-events-none');
}

function showBottomSheet(modalId, panelId, overlayName) {
    const modal = document.getElementById(modalId);
    const panel = document.getElementById(panelId);
    if (!modal || isBottomSheetOpen(modalId)) return;

    modal.classList.remove('opacity-0', 'pointer-events-none');
    if (panel) panel.classList.remove('translate-y-full', 'sm:translate-y-8');
    document.body.classList.add('overflow-hidden');
    pushOverlayHistory(overlayName);
}

function hideBottomSheet(modalId, panelId, overlayName, fromPopstate = false) {
    const modal = document.getElementById(modalId);
    const panel = document.getElementById(panelId);
    if (!modal || !isBottomSheetOpen(modalId)) return;

    modal.classList.add('opacity-0', 'pointer-events-none');
    if (panel) panel.classList.add('translate-y-full', 'sm:translate-y-8');
    document.body.classList.remove('overflow-hidden');
    popOverlayHistory(overlayName, fromPopstate);
}


// 1. Pop-up del Carrito (#cart-modal)
function openCartModal() {
    renderCartModalItems();
    showBottomSheet('cart-modal', 'cart-modal-panel', 'cart');
}

function closeCartModal(fromPopstate = false) {
    hideBottomSheet('cart-modal', 'cart-modal-panel', 'cart', fromPopstate);
}

// 2. Pop-up de Confirmación de Vaciar Carrito (#clear-cart-modal)
function openClearCartModal() {
    const modal = document.getElementById('clear-cart-modal');
    if (modal && modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        pushOverlayHistory('clear-cart');
    }
}

function closeClearCartModal(fromPopstate = false) {
    const modal = document.getElementById('clear-cart-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    popOverlayHistory('clear-cart', fromPopstate);
}

// 3. Pop-up de Aviso Legal (#legal-modal)
function openLegalModal() {
    const contentEl = document.getElementById('legal-modal-content');
    if (contentEl) {
        contentEl.innerHTML = LEGAL_TEXTS[currentLang] || LEGAL_TEXTS.es;
    }
    showBottomSheet('legal-modal', 'legal-modal-panel', 'legal');
}

function closeLegalModal(fromPopstate = false) {
    hideBottomSheet('legal-modal', 'legal-modal-panel', 'legal', fromPopstate);
}

// 4. Pop-up de Cerrado en Para Llevar (#closed-modal)
function openTakeawayNotice() {
    const modal = document.getElementById('closed-modal');
    if (modal && modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        pushOverlayHistory('closed');
    }
}

function closeTakeawayNotice(fromPopstate = false) {
    const modal = document.getElementById('closed-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    popOverlayHistory('closed', fromPopstate);
}

// 5. Menú Hamburguesa (#fullscreen-nav-menu)
function isNavMenuOpen() {
    const menu = document.getElementById('fullscreen-nav-menu');
    return menu && !menu.classList.contains('pointer-events-none');
}

function openNavMenu() {
    const menu = document.getElementById('fullscreen-nav-menu');
    const content = document.getElementById('fullscreen-nav-content');
    if (!menu || isNavMenuOpen()) return;

    menu.classList.remove('opacity-0', 'pointer-events-none');
    if (content) content.classList.remove('translate-y-4');
    document.body.classList.add('overflow-hidden');
    pushOverlayHistory('nav-menu');
}

function closeNavMenu(fromPopstate = false) {
    const menu = document.getElementById('fullscreen-nav-menu');
    const content = document.getElementById('fullscreen-nav-content');
    if (!menu || !isNavMenuOpen()) return;

    menu.classList.add('opacity-0', 'pointer-events-none');
    if (content) content.classList.add('translate-y-4');
    document.body.classList.remove('overflow-hidden');
    popOverlayHistory('nav-menu', fromPopstate);
}

function navigateFromMenu(view) {
    const menu = document.getElementById('fullscreen-nav-menu');
    const content = document.getElementById('fullscreen-nav-content');
    if (menu) {
        menu.classList.add('opacity-0', 'pointer-events-none');
        if (content) content.classList.add('translate-y-4');
        document.body.classList.remove('overflow-hidden');
    }

    if (history.state?.overlay === 'nav-menu') {
        history.replaceState({ view: view }, '', `#${view}`);
        navigateTo(view, false);
    } else {
        navigateTo(view, true);
    }
}





