let excludedAllergens = new Set();

let activeModalDishId = null;

function renderAllergenIcons(ids) {
    if (!ids || ids.length === 0) return '';

    const allergenIds = ids.filter(id => Number(id) < 15);
    const specialIds = ids.filter(id => Number(id) >= 15);

    const renderBadge = (id) => {
        const a = ALLERGENS[id];
        if (!a) return '';

        const isHighlightTag = Number(id) >= 15;
        const sizeClass = isHighlightTag ? 'w-6 h-6' : 'w-6 h-6 bg-white';
        const svgSizeClass = isHighlightTag ? 'w-4 h-4' : 'w-3.5 h-3.5';

        let styleAttr;
        if (isHighlightTag) {
            const bgStyle = a.color2
                ? `background: linear-gradient(135deg, ${a.color} 50%, ${a.color2} 50%);`
                : `background-color: ${a.color};`;
            styleAttr = `${bgStyle} border-color: ${a.color}; color: #FFFFFF;`;
        } else {
            styleAttr = `color: ${a.color}; border-color: ${a.color}40;`;
        }

        return `
                <span class="inline-flex items-center justify-center ${sizeClass} rounded-full border shadow-2xs" style="${styleAttr}">
                    <svg class="${svgSizeClass}" viewBox="0 0 24 24">${a.svg}</svg>
                </span>
                `;
    };

    const allergensHtml = allergenIds.map(renderBadge).join('');
    const specialsHtml = specialIds.map(renderBadge).join('');
    const dividerHtml = (allergenIds.length > 0 && specialIds.length > 0)
        ? `<span class="w-px h-4 bg-stone-300 mx-0.5 shrink-0" aria-hidden="true"></span>`
        : '';

    return `<div class="flex flex-wrap items-center gap-1.5 mt-1.5">${allergensHtml}${dividerHtml}${specialsHtml}</div>`;
}

function toggleAllergenFilter(id) {
    const numId = Number(id);
    if (excludedAllergens.has(numId)) {
        excludedAllergens.delete(numId);
    } else {
        excludedAllergens.add(numId);
    }
    renderAllMenus();
    refreshAllItemLineActions();
}

function clearAllergenFilter() {
    excludedAllergens.clear();
    renderAllMenus();
    refreshAllItemLineActions();
}

function getFilteredMenuCategories() {
    if (excludedAllergens.size === 0) return MENU_CATEGORIES;
    return MENU_CATEGORIES
        .map(cat => ({
            ...cat,
            items: cat.items.filter(item =>
                !(item.allergens || []).some(aId => excludedAllergens.has(aId))
            )
        }))
        .filter(cat => cat.items.length > 0);
}

function renderAllergenLegend() {
    const grids = [
        document.getElementById('carta-allergen-filter-grid'),
        document.getElementById('takeaway-allergen-filter-grid')
    ];

    const count = excludedAllergens.size;
    ['carta', 'takeaway'].forEach(prefix => {
        const badge = document.getElementById(`${prefix}-allergen-active-badge`);
        const clearBtn = document.getElementById(`${prefix}-allergen-clear-btn`);
        if (badge) {
            badge.textContent = count;
            badge.classList.toggle('hidden', count === 0);
        }
        if (clearBtn) {
            clearBtn.classList.toggle('hidden', count === 0);
        }
    });
    const buttonsHtml = Object.entries(ALLERGENS)
        .filter(([id]) => Number(id) < 15) // Excluye "Picante" del filtro
        .map(([id, a]) => {
            const isExcluded = excludedAllergens.has(Number(id));
            const activeClasses = isExcluded
                ? 'bg-red-50 border-wuwei-red text-wuwei-red font-bold ring-1 ring-wuwei-red'
                : 'bg-stone-50 border-stone-200/80 text-stone-700 font-medium hover:bg-stone-100';

            return `
                    <button type="button" onclick="toggleAllergenFilter(${id})" aria-pressed="${isExcluded}"
                        class="flex items-center gap-2 p-2 rounded-xl border text-left transition-all ${activeClasses}">
                        <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white border shrink-0" style="color: ${a.color}; border-color: ${a.color}40;">
                            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24">${a.svg}</svg>
                        </span>
                        <span class="text-xs leading-tight flex-1 truncate">${a.name[currentLang] || a.name.es}</span>
                        ${isExcluded ? `<span class="text-[10px] font-extrabold uppercase shrink-0">✕</span>` : ''}
                    </button>
                `;
        }).join('');

    grids.forEach(grid => {
        if (grid) grid.innerHTML = buttonsHtml;
    });
}

function findMenuItem(itemId) {
    for (const cat of MENU_CATEGORIES) {
        const found = cat.items.find(i => i.id === itemId);
        if (found) return found;
    }
    return null;
}

function formatDishName(text) {
    if (!text) return '';
    return text.replace(/\([^)]+\)/g, '<span class="whitespace-nowrap">$&</span>');
}

function renderDishImage(item) {
    const altText = (item.name[currentLang] || item.name.es).replace(/"/g, '&quot;');
    if (item.img) {
        return `
                    <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 flex items-center justify-center">
                        <img src="${item.img}" alt="${altText}" loading="lazy" decoding="async"
                            class="w-full h-full object-contain">
                    </div>
                `;
    }
    return `
                <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-stone-100 border border-dashed border-stone-300 flex flex-col items-center justify-center text-stone-400 shrink-0 select-none">
                    <svg class="w-6 h-6 mb-0.5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5z"/></svg>
                    <span class="text-[10px] font-medium">${I18N[currentLang].photoPlaceholder}</span>
                </div>
            `;
}

function getHighResDishImg(standardPath) {
    if (!standardPath) return '';
    return standardPath
        .replace('Imagenes/Platos/', 'Imagenes/Platos/HD/')
        .replace(/\.png$/i, '.webp');
}

function updateBannerDishes(lang) {
    document.querySelectorAll('[data-dish-id]').forEach(el => {
        const dish = DISHES_BY_ID[el.getAttribute('data-dish-id')];
        if (dish && dish.name) {
            el.textContent = dish.name[lang] || dish.name.es;
        }
        // Cambia a 1rem solo en el texto de la etiqueta cuando el idioma es chino
        el.style.fontSize = (lang === 'zh') ? '1rem' : '';
    });
}

function renderAllMenus() {
    renderAllergenLegend();
    renderCategoryDropdown();
    renderCartaView();
    renderTakeawayView();
}

function renderCategoryDropdown() {
    const container = document.getElementById('category-links-container');
    if (!container) return;
    const categories = getFilteredMenuCategories();
    container.innerHTML = categories.map(cat => `
                <button onclick="scrollToCategory('${cat.id}')" class="w-full text-left px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50 hover:text-wuwei-red transition-colors flex items-center justify-between">
                    <span>${cat.title[currentLang] || cat.title.es}</span>
                    <span class="text-xs text-stone-400">→</span>
                </button>
            `).join('');
}





function renderCartaView() {
    const container = document.getElementById('carta-container');
    if (!container) return;
    const categories = getFilteredMenuCategories();
    if (categories.length === 0) {
        container.innerHTML = `<div class="bg-white rounded-2xl p-8 border border-stone-200 text-center text-sm text-stone-500">${I18N[currentLang].noDishesAllergenMsg}</div>`;
        return;
    }
    container.innerHTML = categories.map(cat => `
                <div id="carta-${cat.id}" class="scroll-mt-24 space-y-3">
                    <div class="flex items-center gap-3 border-b-2 border-wuwei-red/20 pb-2">
                        <h3 class="font-serif text-xl sm:text-2xl font-bold text-stone-900">${cat.title[currentLang] || cat.title.es}</h3>
                        <span class="text-xs font-semibold text-stone-400">(${cat.items.length})</span>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        ${cat.items.map(item => `
                            <div onclick="openDishModal('${item.id}')" class="bg-white rounded-2xl p-4 border border-stone-200/90 hover:border-stone-300 active:scale-[0.99] shadow-2xs flex gap-3.5 items-start cursor-pointer transition-all">
                                ${renderDishImage(item)}

                                <div class="flex-1 min-w-0">
                                    ${item.variants.length === 1 ? `
                                        <div class="flex items-start justify-between gap-2">
                                            <h4 class="font-bold text-black text-sm sm:text-base leading-snug">
                                                ${formatDishName(item.name[currentLang] || item.name.es)}
                                            </h4>
                                            <span class="font-extrabold text-wuwei-red text-sm sm:text-base shrink-0">${item.variants[0].price.toFixed(2)} €</span>
                                        </div>
                                    ` : `
                                        <h4 class="font-bold text-black text-sm sm:text-base leading-snug">
                                            ${formatDishName(item.name[currentLang] || item.name.es)}
                                        </h4>
                                        <div class="mt-1.5 space-y-1">
                                            ${item.variants.map(v => `
                                                <div class="flex items-center justify-between gap-2 text-xs font-semibold text-stone-700">
                                                    <span>${v.label[currentLang] || v.label.es}</span>
                                                    <strong class="text-wuwei-red shrink-0">${v.price.toFixed(2)} €</strong>
                                                </div>
                                            `).join('')}
                                        </div>
                                    `}
                                    <p class="text-xs text-stone-500 mt-2 pt-2 border-t border-stone-300/70 leading-snug">${item.desc[currentLang] || item.desc.es}</p>
                                    ${renderAllergenIcons(item.allergens)}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `).join('');
}

function renderTakeawayView() {
    const container = document.getElementById('takeaway-container');
    if (!container) return;
    const categories = getFilteredMenuCategories();
    if (categories.length === 0) {
        container.innerHTML = `<div class="bg-white rounded-2xl p-8 border border-stone-200 text-center text-sm text-stone-500">${I18N[currentLang].noDishesAllergenMsg}</div>`;
        return;
    }
    container.innerHTML = categories.map(cat => `
        <div id="takeaway-${cat.id}" class="scroll-mt-24 space-y-3">
            <div class="flex items-center gap-3 border-b-2 border-wuwei-red/20 pb-2">
                <h3 class="font-serif text-xl sm:text-2xl font-bold text-stone-900">${cat.title[currentLang] || cat.title.es}</h3>
                <span class="text-xs font-semibold text-stone-400">(${cat.items.length})</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                ${cat.items.map(item => `
                    <div onclick="openDishModal('${item.id}')" class="bg-white rounded-2xl p-4 border border-stone-200/90 hover:border-stone-300 shadow-2xs flex gap-3.5 items-start cursor-pointer transition-all">
                        ${renderDishImage(item)}

                        <div class="flex-1 min-w-0">
                            <div class="flex items-start justify-between gap-2">
                                <h4 class="font-bold text-black text-sm sm:text-base leading-snug">
                                    ${formatDishName(item.name[currentLang] || item.name.es)}
                                </h4>
                                <span id="price-display-${item.id}" class="font-extrabold text-wuwei-red text-sm sm:text-base shrink-0">
                                    ${item.variants[0].price.toFixed(2)} €
                                </span>
                            </div>

                            <p class="text-xs text-stone-500 mt-1.5 pt-1.5 border-t border-stone-300/70 leading-snug">
                                ${item.desc[currentLang] || item.desc.es}
                            </p>
                                                                        
                            ${item.variants.length > 1 ? `
                                <div class="mt-2" onclick="event.stopPropagation()">
                                    <select id="variant-select-${item.id}" onchange="handleVariantChange('${item.id}')" class="text-xs font-medium bg-stone-100 border border-stone-300 rounded-lg px-2.5 py-1.5 text-stone-800 focus:outline-none focus:border-wuwei-red w-full">
                                        ${item.variants.map((v, idx) => `
                                        <option value="${idx}">${v.label[currentLang] || v.label.es} — ${v.price.toFixed(2)} €</option>
                                        `).join('')}
                                    </select>
                                </div>
                            ` : ''}

                            <div class="mt-2.5 flex items-center justify-between gap-2">
                                <div class="min-w-0 [&>div]:mt-0">
                                    ${renderAllergenIcons(item.allergens)}
                                </div>
                                <div id="action-control-${item.id}" onclick="event.stopPropagation()" class="shrink-0 ml-auto">
                                    ${renderItemActionControl(item.id, 0)}
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// -----------------------------------------------------------------
// 4. RENDERIZADO DE CARTA Y PARA LLEVAR
// -----------------------------------------------------------------


function renderItemActionControl(itemId, variantIdx) {
    const cartKey = `${itemId}__${variantIdx}`;
    const entry = cart.find(e => e.key === cartKey);
    const qty = entry ? entry.qty : 0;

    if (qty <= 0) {
        return `
            <button type="button" onclick="addToCart('${itemId}')" class="h-8 inline-flex items-center justify-center gap-1 px-3.5 rounded-xl bg-wuwei-red hover:bg-wuwei-redDark active:bg-wuwei-redDark active:scale-95 text-white text-xs font-bold shadow-xs transition-all">
                <span>+</span>
                <span>${I18N[currentLang].addBtn}</span>
            </button>
        `;
    }

    return `
        <div class="h-8 inline-flex items-center justify-between bg-wuwei-red text-white rounded-xl px-1 shadow-xs overflow-hidden">
            <button type="button" onclick="changeCartQty('${cartKey}', -1)" class="w-7 h-6 rounded-lg hover:bg-wuwei-redDark active:bg-wuwei-redDark active:scale-95 flex items-center justify-center font-bold text-sm transition-colors" aria-label="Disminuir cantidad">−</button>
            <span class="min-w-[1.5rem] text-center text-xs font-bold select-none">${qty}</span>
            <button type="button" onclick="changeCartQty('${cartKey}', 1)" class="w-7 h-6 rounded-lg hover:bg-wuwei-redDark active:bg-wuwei-redDark active:scale-95 flex items-center justify-center font-bold text-sm transition-colors" aria-label="Aumentar cantidad">+</button>
        </div>
    `;
}

function getSelectedVariantIdx(itemId) {
    const selectEl = document.getElementById(`variant-select-${itemId}`);
    return selectEl ? parseInt(selectEl.value, 10) : 0;
}

function refreshItemLineAction(itemId) {
    const container = document.getElementById(`action-control-${itemId}`);
    if (container) {
        const variantIdx = getSelectedVariantIdx(itemId);
        container.innerHTML = renderItemActionControl(itemId, variantIdx);
    }
}

function refreshAllItemLineActions() {
    MENU_CATEGORIES.forEach(cat => {
        cat.items.forEach(item => refreshItemLineAction(item.id));
    });
}

function handleVariantChange(itemId) {
    const item = findMenuItem(itemId);
    const variantIdx = getSelectedVariantIdx(itemId);
    const priceEl = document.getElementById(`price-display-${itemId}`);
    if (item && priceEl) {
        const variant = item.variants[variantIdx];
        priceEl.textContent = `${variant.price.toFixed(2)} €`;
    }
    refreshItemLineAction(itemId);
}

function changeItemLineQty(itemId, delta) {
    const variantIdx = getSelectedVariantIdx(itemId);
    const cartKey = `${itemId}__${variantIdx}`;
    changeCartQty(cartKey, delta);
}

// Ficha ampliada

function openDishModal(itemId) {
    const item = findMenuItem(itemId);
    if (!item) return;

    activeModalDishId = itemId;

    const imgBox = document.getElementById('dish-modal-img-box');
    const imgEl = document.getElementById('dish-modal-img');
    const titleEl = document.getElementById('dish-modal-title');
    const priceEl = document.getElementById('dish-modal-price');
    const variantsEl = document.getElementById('dish-modal-variants');
    const descEl = document.getElementById('dish-modal-desc');
    const allergensSection = document.getElementById('dish-modal-allergens-section');
    const allergensLabel = document.getElementById('dish-modal-allergens-label');
    const allergensEl = document.getElementById('dish-modal-allergens');
    const footerEl = document.getElementById('dish-modal-footer');

    // 1. Mostrar miniatura ya cargada al instante y cambiar a HD en segundo plano
    if (item.img) {
        imgBox.classList.remove('hidden');
        imgEl.alt = item.name[currentLang] || item.name.es;

        const scale = item.modalScale ?? 1;
        const offsetY = item.modalOffsetY ?? 0;
        imgEl.style.transform = `translateY(${offsetY}px) scale(${scale}) translateZ(0)`;
        imgEl.style.opacity = '1';

        const hdSrc = getHighResDishImg(item.img);
        imgEl.setAttribute('data-current-src', hdSrc);

        // Paso A: Ponemos al instante la imagen normal que YA está en caché
        // (No hay espera, ni foto del plato anterior, ni aparición de golpe)
        imgEl.src = item.img;

        // Paso B: Cargamos la versión HD .webp en memoria y la cambiamos al estar lista
        const hdLoader = new Image();
        hdLoader.onload = () => {
            // Solo cambiamos si el usuario sigue viendo este mismo plato
            if (imgEl.getAttribute('data-current-src') === hdSrc) {
                imgEl.src = hdSrc;
            }
        };
        hdLoader.src = hdSrc;
    } else {
        imgBox.classList.add('hidden');
        imgEl.style.transform = '';
        imgEl.removeAttribute('data-current-src');
        imgEl.removeAttribute('src');
    }

    // 2. Título y descripción
    titleEl.textContent = item.name[currentLang] || item.name.es;
    descEl.textContent = item.desc[currentLang] || item.desc.es;

    // 3. Precio o listado de variantes
    if (item.variants.length === 1) {
        priceEl.textContent = `${item.variants[0].price.toFixed(2)} €`;
        priceEl.classList.remove('hidden');
        variantsEl.classList.add('hidden');
    } else if (currentView === 'takeaway') {
        const selectedIdx = getSelectedVariantIdx(itemId);
        const selectedVariant = item.variants[selectedIdx] || item.variants[0];

        priceEl.textContent = `${selectedVariant.price.toFixed(2)} €`;
        priceEl.classList.remove('hidden');
        variantsEl.classList.remove('hidden');

        variantsEl.innerHTML = `
            <select id="dish-modal-variant-select" onchange="handleModalVariantChange('${item.id}')"
                class="w-full text-sm font-semibold bg-white border border-stone-300 rounded-xl px-3 py-2.5 text-stone-800 focus:outline-none focus:border-wuwei-red transition-colors">
                ${item.variants.map((v, idx) => `
                    <option value="${idx}" ${idx === selectedIdx ? 'selected' : ''}>
                        ${v.label[currentLang] || v.label.es} — ${v.price.toFixed(2)} €
                    </option>
                `).join('')}
            </select>
        `;
    } else {
        // En "Carta" (solo lectura) se sigue mostrando la lista completa de opciones
        priceEl.classList.add('hidden');
        variantsEl.classList.remove('hidden');
        variantsEl.innerHTML = item.variants.map(v => `
            <div class="flex items-center justify-between text-sm">
                <span class="font-medium text-stone-700">${v.label[currentLang] || v.label.es}</span>
                <span class="font-bold text-wuwei-red">${v.price.toFixed(2)} €</span>
            </div>
        `).join('');
    }

    // 4. Alérgenos y etiquetas dietéticas con texto visible
    const ids = item.allergens || [];
    if (ids.length > 0) {
        allergensSection.classList.remove('hidden');
        const sectionTitles = {
            es: 'Información y alérgenos',
            en: 'Allergens & dietary info',
            fr: 'Allergènes et régime',
            zh: '过敏原与饮食标签'
        };
        allergensLabel.textContent = sectionTitles[currentLang] || sectionTitles.es;

        allergensEl.innerHTML = ids.map(id => {
            const a = ALLERGENS[id];
            if (!a) return '';
            const label = a.name[currentLang] || a.name.es;
            const isSpecial = Number(id) >= 15;
            const badgeBg = isSpecial
                ? (a.color2 ? `background: linear-gradient(135deg, ${a.color} 50%, ${a.color2} 50%); color: #fff;` : `background-color: ${a.color}; color: #fff;`)
                : `background-color: #fff; color: ${a.color}; border: 1px solid ${a.color}40;`;

            return `
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stone-100 border border-stone-200/80 text-xs font-semibold text-stone-800">
                    <span class="inline-flex items-center justify-center w-5 h-5 rounded-full shrink-0" style="${badgeBg}">
                        <svg class="w-3 h-3" viewBox="0 0 24 24">${a.svg}</svg>
                    </span>
                    <span>${label}</span>
                </span>
            `;
        }).join('');
    } else {
        allergensSection.classList.add('hidden');
    }

    // 5. Botones inferiores según vista activa
    renderDishModalFooter(itemId);

    showBottomSheet('dish-modal', 'dish-modal-panel', 'dish');
}

function closeDishModal(fromPopstate = false) {
    hideBottomSheet('dish-modal', 'dish-modal-panel', 'dish', fromPopstate);
    activeModalDishId = null;
}

function renderDishModalFooter(itemId) {
    const footerEl = document.getElementById('dish-modal-footer');
    if (!footerEl) return;

    const item = findMenuItem(itemId);
    if (!item) return;

    if (currentView !== 'takeaway') {
        footerEl.innerHTML = `
                    <button type="button" onclick="closeDishModal()" class="w-full h-11 px-5 rounded-xl bg-stone-900 hover:bg-stone-800 active:bg-stone-800 active:scale-95 text-white font-semibold text-sm transition-colors flex items-center justify-center">
                        ${I18N[currentLang].legalCloseBtn}
                    </button>
                `;
        return;
    }

    const variantIdx = getSelectedVariantIdx(itemId);
    const cartKey = `${itemId}__${variantIdx}`;
    const entry = cart.find(e => e.key === cartKey);
    const currentQty = entry ? entry.qty : 0;

    const actionHtml = currentQty === 0
        ? `<button type="button" onclick="addToCart('${itemId}')" class="flex-1 min-w-0 h-11 px-4 rounded-xl bg-wuwei-red hover:bg-wuwei-redDark active:bg-wuwei-redDark active:scale-95 text-white font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap">
            <span>+</span>
            <span>${I18N[currentLang].addBtn}</span>
        </button>`
        : `<div class="flex-1 min-w-0 h-11 flex items-center justify-between bg-wuwei-red text-white rounded-xl px-2 shadow-sm">
            <button type="button" onclick="changeCartQty('${cartKey}', -1)" class="w-9 h-8 rounded-lg hover:bg-wuwei-redDark active:bg-wuwei-redDark active:scale-95 flex items-center justify-center font-bold text-lg transition-colors" aria-label="Disminuir cantidad">−</button>
            <span class="font-bold text-base px-2 select-none">${currentQty}</span>
            <button type="button" onclick="changeCartQty('${cartKey}', 1)" class="w-9 h-8 rounded-lg hover:bg-wuwei-redDark active:bg-wuwei-redDark active:scale-95 flex items-center justify-center font-bold text-lg transition-colors" aria-label="Aumentar cantidad">+</button>
        </div>`;

    footerEl.innerHTML = `
        <button type="button" onclick="closeDishModal()" class="h-11 px-5 rounded-xl bg-stone-900 hover:bg-stone-800 active:bg-stone-800 active:scale-95 text-white font-semibold text-sm transition-colors flex items-center justify-center shrink-0">
            ${I18N[currentLang].legalCloseBtn}
        </button>
        ${actionHtml}
    `;
}

function handleModalVariantChange(itemId) {
    const modalSelect = document.getElementById('dish-modal-variant-select');
    if (!modalSelect) return;

    const newIdx = parseInt(modalSelect.value, 10);
    const item = findMenuItem(itemId);
    if (!item) return;

    // 1. Sincronizar el desplegable de la tarjeta en la lista
    const cardSelect = document.getElementById(`variant-select-${itemId}`);
    if (cardSelect) {
        cardSelect.value = String(newIdx);
        handleVariantChange(itemId);
    }

    // 2. Actualizar el precio grande en la cabecera del modal
    const priceEl = document.getElementById('dish-modal-price');
    const variant = item.variants[newIdx];
    if (priceEl && variant) {
        priceEl.textContent = `${variant.price.toFixed(2)} €`;
    }

    // 3. Actualizar el botón inferior (+ Añadir o contador - X +) para esa variante
    renderDishModalFooter(itemId);
}
