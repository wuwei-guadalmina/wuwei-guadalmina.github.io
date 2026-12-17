// -----------------------------------------------------------------
// 5. CARRITO DE COMPRA & ENVÍO A WHATSAPP EN ESPAÑOL
// -----------------------------------------------------------------
const CART_STORAGE_KEY = 'wuwei_cart';
let cart = [];

function saveCartToStorage() {
    try {
        sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
        console.warn('No se pudo guardar el carrito en sessionStorage:', e);
    }
}

function loadCartFromStorage() {
    try {
        const raw = sessionStorage.getItem(CART_STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return;

        // Reconstruir y validar contra MENU_CATEGORIES actual para evitar precios desactualizados
        cart = parsed.reduce((acc, savedEntry) => {
            const item = findMenuItem(savedEntry.itemId);
            const variantIdx = Number.isInteger(savedEntry.variantIdx) ? savedEntry.variantIdx : 0;
            const variant = item?.variants?.[variantIdx];
            const qty = parseInt(savedEntry.qty, 10);

            if (item && variant && qty > 0) {
                acc.push({
                    key: `${item.id}__${variantIdx}`,
                    itemId: item.id,
                    variantIdx: variantIdx,
                    nameEs: variant.labelEs ? `${item.nameEs} (${variant.labelEs})` : item.nameEs,
                    unitPrice: variant.price,
                    qty: qty
                });
            }
            return acc;
        }, []);
    } catch (e) {
        console.warn('Error leyendo el carrito guardado:', e);
        cart = [];
    }
}

function addToCart(itemId) {
    const item = findMenuItem(itemId);
    if (!item) return;

    const variantIdx = getSelectedVariantIdx(itemId);
    const variant = item.variants[variantIdx];
    const cartKey = `${item.id}__${variantIdx}`;

    const existing = cart.find(entry => entry.key === cartKey);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            key: cartKey,
            itemId: item.id,
            variantIdx: variantIdx,
            nameEs: variant.labelEs ? `${item.nameEs} (${variant.labelEs})` : item.nameEs,
            unitPrice: variant.price,
            qty: 1
        });
    }

    saveCartToStorage();
    updateCartUI();
    bounceCartButton();
    refreshItemLineAction(itemId);
    showToast(I18N[currentLang].addedToast);
}

function changeCartQty(cartKey, delta) {
    const idx = cart.findIndex(entry => entry.key === cartKey);
    if (idx === -1) return;
    const affectedItemId = cart[idx].itemId;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
        cart.splice(idx, 1);
    }

    saveCartToStorage();
    updateCartUI();
    if (delta > 0) bounceCartButton();
    refreshItemLineAction(affectedItemId);
    renderCartModalItems();
}

function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);

    const badgeCount = document.getElementById('cart-badge-count');
    const badgeTotal = document.getElementById('cart-badge-total');
    const modalTotal = document.getElementById('cart-modal-total');

    if (badgeCount) badgeCount.textContent = totalQty;
    if (badgeTotal) badgeTotal.textContent = `${totalPrice.toFixed(2)} €`;
    if (modalTotal) modalTotal.textContent = `${totalPrice.toFixed(2)} €`;

    const confirmBtn = document.getElementById('btn-confirm-whatsapp');
    if (confirmBtn) {
        confirmBtn.disabled = cart.length === 0;
    }

    if (activeModalDishId && isBottomSheetOpen('dish-modal')) {
        renderDishModalFooter(activeModalDishId);
    }
}

let pendingWhatsappClear = false;

function confirmClearCart() {
    cart = [];
    pendingWhatsappClear = false;
    const notesInput = document.getElementById('cart-notes');
    if (notesInput) notesInput.value = '';
    saveCartToStorage();
    updateCartUI();
    refreshAllItemLineActions();
    renderCartModalItems();
    closeClearCartModal();
}

function renderCartModalItems() {
    const listEl = document.getElementById('cart-items-list');
    if (!listEl) return;
    if (cart.length === 0) {
        listEl.innerHTML = `<p class="text-sm text-stone-500 text-center py-10">${I18N[currentLang].emptyCart}</p>`;
        return;
    }

    // Banner opcional si el usuario acaba de abrir WhatsApp pero aún no confirmó limpieza
    const whatsappBannerHtml = pendingWhatsappClear ? `
                <div class="mb-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
                    <span class="text-emerald-900 font-medium">${I18N[currentLang].whatsappSentBanner}</span>
                    <button type="button" onclick="confirmClearCart()" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold shrink-0 transition-colors">
                        ${I18N[currentLang].whatsappClearNowBtn}
                    </button>
                </div>
            ` : '';

    // Botón rojo con letra blanca en el tope de la lista de platos
    const topClearBarHtml = `
                <div class="pb-3 flex justify-end">
                    <button type="button" onclick="openClearCartModal()" class="w-full py-3.5 px-6 rounded-xl bg-wuwei-red hover:bg-wuwei-redDark disabled:opacity-40 disabled:pointer-events-none text-white font-bold text-base shadow-md transition-all flex items-center justify-center gap-2.5">
                        <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                        </svg>
                        <span>${I18N[currentLang].clearCartBtn}</span>
                    </button>
                </div>
            `;

    const itemsHtml = cart.map(entry => {
        const item = findMenuItem(entry.itemId);
        const variant = item.variants[entry.variantIdx];
        const localizedName = variant.labelEs
            ? `${item.name[currentLang] || item.name.es} (${variant.label[currentLang] || variant.label.es})`
            : (item.name[currentLang] || item.name.es);
        const lineSubtotal = (entry.unitPrice * entry.qty).toFixed(2);

        return `
                    <div class="py-3.5 flex items-center justify-between gap-3">
                        <div class="min-w-0 flex-1">
                            <p class="font-bold text-sm text-stone-900 leading-snug">${localizedName}</p>
                            <p class="text-xs text-stone-500 mt-0.5">${entry.unitPrice.toFixed(2)} € / ud.</p>
                        </div>

                        <div class="flex items-center gap-2">
                            <button onclick="changeCartQty('${entry.key}', -1)" class="w-7 h-7 rounded-lg bg-stone-100 hover:bg-stone-200 font-bold text-stone-800 flex items-center justify-center">−</button>
                            <span class="w-6 text-center text-sm font-bold text-stone-900">${entry.qty}</span>
                            <button onclick="changeCartQty('${entry.key}', 1)" class="w-7 h-7 rounded-lg bg-stone-100 hover:bg-stone-200 font-bold text-stone-800 flex items-center justify-center">+</button>
                        </div>

                        <div class="w-16 text-right font-bold text-sm text-wuwei-red shrink-0">
                            ${lineSubtotal} €
                        </div>
                    </div>
                `;
    }).join('');

    listEl.innerHTML = whatsappBannerHtml + topClearBarHtml + itemsHtml;
}

function confirmOrderWhatsApp() {
    if (cart.length === 0) return;

    const lines = cart.map(entry => {
        const linePrice = (entry.unitPrice * entry.qty).toFixed(2);
        return `${entry.qty}x ${entry.nameEs} (${linePrice} €)`;
    });

    const totalPrice = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0).toFixed(2);
    const notesVal = (document.getElementById('cart-notes')?.value || '').trim();

    const messageParts = [
        "Hola, me gustaría hacer el siguiente pedido:\n",
        ...lines,
        `Total: ${totalPrice} €`
    ];

    if (notesVal) {
        messageParts.push(`* Notas: ${notesVal}`);
    }

    const phone = "34690284370";
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(messageParts.join("\n"))}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    // Marca que se abrió WhatsApp y muestra el banner dentro del carrito sin borrar los platos aún
    pendingWhatsappClear = true;
    renderCartModalItems();
}

// Animación para que el boton del carrito rebote
let cartBounceTimer = null;

function bounceCartButton() {
    const btn = document.getElementById('floating-cart-btn');
    if (!btn) return;
    btn.classList.remove('scale-110');
    void btn.offsetWidth; // Reinicia el flujo si el usuario pulsa varias veces seguidas
    btn.classList.add('scale-110');
    clearTimeout(cartBounceTimer);
    cartBounceTimer = setTimeout(() => {
        btn.classList.remove('scale-110');
    }, 150);
}