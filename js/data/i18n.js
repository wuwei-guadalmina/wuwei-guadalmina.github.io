// -----------------------------------------------------------------
// 1. DICCIONARIO DE TRADUCCIONES (ES por defecto, EN, FR, ZH)
// -----------------------------------------------------------------

const I18N = {
    es: {
        subtitleHome: "San Pedro Alcántara",
        subtitleCarta: "Carta",
        subtitleTakeaway: "Para llevar",
        subtitleReservar: "Reservar",
        hoursLabel: "Horario",
        hoursValue: "Martes a Domingo · 13:00 – 23:00",
        btnMenu: "Carta",
        btnMenuSub: "Platos y alérgenos",
        btnTakeaway: "Para llevar",
        btnTakeawaySub: "Pedir para recoger",
        closedTitle: "Actualmente estamos cerrados",
        closedMsg: "Nuestro horario de pedidos para llevar es de martes a domingo de 13:00 a 23:00. Puedes consultar los platos disponibles, pero los pedidos se atienden dentro de ese horario.",
        closedBtn: "Entendido, ver carta para llevar",
        btnReserve: "Reservar",
        btnReserveSub: "Reserva tu mesa",
        phoneLabel: "Teléfono y WhatsApp",
        tapToCall: "Pulsa para llamar",
        addressLabel: "Dirección",
        openMaps: "Abrir en Google Maps ↗",
        menuTitle: "Nuestra Carta",
        menuSubtitle: "Consulta todos nuestros platos, variantes e información de alérgenos.",
        goOrderTakeaway: "Hacer pedido para recoger",
        allergenFilterTitle: "Filtrar por alérgenos (Excluir)",
        allergenFilterHint: "Selecciona los alérgenos que deseas evitar:",
        clearFilterBtn: "Limpiar filtro",
        noDishesAllergenMsg: "No hay platos disponibles sin los alérgenos seleccionados.",
        takeawayTitle: "Pedidos Para Llevar (Solo Recogida en Local)",
        takeawayNotice: "Añade tus platos al carrito y pulsa Confirmar para enviar tu comanda directamente por WhatsApp y recogerla en Centro Comercial Guadalmina III, local 5.",
        reserveTitle: "Reservar Mesa",
        reserveSubtitle: "Completa los datos para registrar tu reserva directamente en nuestro calendario.",
        fieldGuests: "Número de personas",
        fieldGuestsPlaceholder: "Ej. 4",
        fieldDate: "Fecha (dd/mm/yyyy)",
        closedMondayInline: "Estamos cerrados este día.",
        pastDateToast: "No puedes seleccionar una fecha pasada",
        futureDateToast: "Solo aceptamos reservas con hasta 1 año de antelación",
        invalidDateToast: "Introduce una fecha válida en formato dd/mm/yyyy",
        fieldTime: "Hora (13:00 - 23:00)",
        fieldName: "Nombre",
        fieldNamePlaceholder: "Ej. Carlos García",
        fieldPhone: "Número de teléfono",
        phoneOther: "Otro",
        fieldNotes: "Notas (opcional)",
        fieldNotesPlaceholder: "Ej. Trona, carrito de bebé, alergias...",
        closedMondayToast: "Los lunes permanecemos cerrados (abrimos de martes a domingo)",
        pastTimeToast: "Selecciona una hora posterior a la actual",
        cartNotesLabel: "Notas para cocina (opcional)",
        cartNotesPlaceholder: "Ej. Cubiertos, sin picante, alergias...",
        btnConfirmReserve: "Reservar",
        btnReservingLoading: "Registrando...",
        reserveSuccessTitle: "¡Reserva confirmada!",
        categoriesTitle: "Grupos de platos",
        indexBtn: "Índice",
        viewCartBtn: "Ver carrito",
        cartModalTitle: "Tu Pedido (Para Recoger)",
        clearCartBtn: "Vaciar carrito",
        clearCartModalTitle: "¿Vaciar el carrito?",
        clearCartModalMsg: "Se eliminarán todos los platos añadidos a tu pedido actual.",
        cancelBtn: "Cancelar",
        confirmClearBtn: "Sí, vaciar",
        whatsappSentBanner: "¿Ya enviaste tu pedido por WhatsApp?",
        whatsappClearNowBtn: "Limpiar carrito",
        totalLabel: "Total a pagar al recoger:",
        confirmBtn: "Confirmar",
        emptyCart: "Tu carrito está vacío. Añade platos de la lista para hacer tu pedido.",
        addedToast: "Añadido al carrito",
        photoPlaceholder: "Foto",
        addBtn: "Añadir",
        legalFooterLink: "Aviso Legal y Privacidad / Uso de almacenamiento local",
        legalModalTitle: "Aviso Legal y Privacidad",
        legalCloseBtn: "Cerrar",
        aboutTitleRest: "Nuestro restaurante",
        aboutDescRest: "En WUWEI (五味) rendimos homenaje a la tradición culinaria asiática combinando recetas chinas auténticas con propuestas de cocina fusión contemporánea. Situados en el Centro Comercial Guadalmina III, en San Pedro Alcántara, creamos un espacio acogedor y moderno donde la frescura del producto y el cuidado en cada detalle marcan la diferencia.",
        aboutTitleFood: "Nuestra comida",
        aboutDescFood1: "El nombre WUWEI (五味) hace referencia a los cinco sabores fundamentales de la gastronomía china: dulce, ácido, salado, amargo y picante. Nosotros trabajamos cada plato buscando esa armonía utilizando técnicas tradicionales con un toque actual.  ",
        aboutDescFood2: "Creemos que la buena mesa debe ser inclusiva. Por ello, nuestra carta ofrece una amplia selección de platos vegetarianos y veganos, así como opciones halal, acompañados de una cuidada carta de vinos, cócteles y bebidas tradicionales."
    },
    en: {
        subtitleHome: "San Pedro Alcántara",
        subtitleCarta: "Menu",
        subtitleTakeaway: "Takeaway",
        subtitleReservar: "Book a Table",
        hoursLabel: "Opening Hours",
        hoursValue: "Tuesday to Sunday · 13:00 – 23:00",
        btnMenu: "Menu",
        btnMenuSub: "Dishes & allergens",
        btnTakeaway: "Takeaway",
        btnTakeawaySub: "Order for pickup",
        closedTitle: "We are currently closed",
        closedMsg: "Our takeaway hours are Tuesday to Sunday from 13:00 to 23:00. You can still browse the menu, and orders will be taken during opening hours.",
        closedBtn: "Got it, view takeaway menu",
        btnReserve: "Reserve",
        btnReserveSub: "Book your table",
        phoneLabel: "Phone & WhatsApp",
        tapToCall: "Tap to call",
        addressLabel: "Address",
        openMaps: "Open in Google Maps ↗",
        menuTitle: "Our Menu",
        menuSubtitle: "Explore all our dishes, options, and allergen information.",
        goOrderTakeaway: "Order for pickup",
        allergenFilterTitle: "Filter by allergens (Exclude)",
        allergenFilterHint: "Select the allergens you want to avoid:",
        clearFilterBtn: "Clear filter",
        noDishesAllergenMsg: "No dishes available without the selected allergens.",
        takeawayTitle: "Takeaway Orders (Pickup Only)",
        takeawayNotice: "Add your dishes to the cart and press Confirm to send your order via WhatsApp for pickup at Centro Comercial Guadalmina III, local 5.",
        reserveTitle: "Book a Table",
        reserveSubtitle: "Fill in your details to register your reservation directly on our calendar.",
        fieldGuests: "Number of guests",
        fieldGuestsPlaceholder: "E.g. 4",
        fieldDate: "Date (dd/mm/yyyy)",
        closedMondayInline: "We are closed on this day.",
        pastDateToast: "You cannot select a past date",
        futureDateToast: "We only accept reservations up to 1 year in advance",
        invalidDateToast: "Please enter a valid date in dd/mm/yyyy format",
        fieldTime: "Time (13:00 - 23:00)",
        fieldName: "Name",
        fieldNamePlaceholder: "E.g. John Smith",
        fieldPhone: "Phone number",
        phoneOther: "Other",
        fieldNotes: "Notes (optional)",
        fieldNotesPlaceholder: "E.g. High chair, stroller, allergies...",
        closedMondayToast: "We are closed on Mondays (open Tuesday to Sunday)",
        pastTimeToast: "Please select a future time",
        cartNotesLabel: "Kitchen notes (optional)",
        cartNotesPlaceholder: "E.g. Cutlery, no spicy, allergies...",
        btnConfirmReserve: "Reserve",
        btnReservingLoading: "Booking...",
        reserveSuccessTitle: "Reservation registered!",
        categoriesTitle: "Dish categories",
        indexBtn: "Categories",
        viewCartBtn: "View cart",
        cartModalTitle: "Your Order (Pickup)",
        clearCartBtn: "Empty cart",
        clearCartModalTitle: "Empty the cart?",
        clearCartModalMsg: "All dishes added to your current order will be removed.",
        cancelBtn: "Cancel",
        confirmClearBtn: "Yes, empty",
        whatsappSentBanner: "Did you already send your order on WhatsApp?",
        whatsappClearNowBtn: "Clear cart",
        totalLabel: "Total payable at pickup:",
        confirmBtn: "Confirm",
        emptyCart: "Your cart is empty. Add dishes from the list to place your order.",
        addedToast: "Added to cart",
        photoPlaceholder: "Photo",
        addBtn: "Add",
        legalFooterLink: "Legal Notice & Privacy / Local Storage Use",
        legalModalTitle: "Legal Notice & Privacy",
        legalCloseBtn: "Close",
        aboutTitleRest: "Our Restaurant",
        aboutDescRest: "At WUWEI (五味), we pay tribute to Asian culinary tradition by combining authentic Chinese recipes with contemporary fusion cuisine. Located in the Guadalmina III Shopping Center in San Pedro Alcántara, we have created a warm, modern space where fresh ingredients and attention to every detail make all the difference.",
        aboutTitleFood: "Our Cuisine",
        aboutDescFood1: "The name WUWEI (五味) refers to the five fundamental flavors of Chinese gastronomy: sweet, sour, salty, bitter, and spicy. We craft each dish in pursuit of this harmony, using traditional techniques with a modern twist.",
        aboutDescFood2: "We believe great dining should be inclusive. That is why our menu features a wide selection of vegetarian and vegan dishes, as well as halal options, paired with a curated wine list, cocktails, and traditional beverages."
    },
    fr: {
        subtitleHome: "San Pedro Alcántara",
        subtitleCarta: "Carte",
        subtitleTakeaway: "À emporter",
        subtitleReservar: "Réserver",
        hoursLabel: "Horaires",
        hoursValue: "Mardi au Dimanche · 13:00 – 23:00",
        btnMenu: "Carte",
        btnMenuSub: "Plats et allergènes",
        btnTakeaway: "À emporter",
        btnTakeawaySub: "Commander à emporter",
        closedTitle: "Nous sommes actuellement fermés",
        closedMsg: "Nos horaires à emporter sont du mardi au dimanche de 13h00 à 23h00. Vous pouvez consulter la carte, les commandes sont prises pendant ces horaires.",
        closedBtn: "Compris, voir la carte à emporter",
        btnReserve: "Réserver",
        btnReserveSub: "Réserver une table",
        phoneLabel: "Téléphone & WhatsApp",
        tapToCall: "Appuyez pour appeler",
        addressLabel: "Adresse",
        openMaps: "Ouvrir dans Google Maps ↗",
        menuTitle: "Notre Carte",
        menuSubtitle: "Découvrez tous nos plats, variantes et informations sur les allergènes.",
        goOrderTakeaway: "Commander à emporter",
        allergenFilterTitle: "Filtrer par allergènes (Exclure)",
        allergenFilterHint: "Sélectionnez les allergènes à éviter :",
        clearFilterBtn: "Effacer le filtre",
        noDishesAllergenMsg: "Aucun plat disponible sans les allergènes sélectionnés.",
        takeawayTitle: "Commandes à Emporter (Retrait sur place uniquement)",
        takeawayNotice: "Ajoutez vos plats au panier et appuyez sur Confirmer pour envoyer votre commande par WhatsApp et la récupérer à Guadalmina III, local 5.",
        reserveTitle: "Réserver une Table",
        reserveSubtitle: "Complétez vos informations pour enregistrer votre réservation dans notre calendrier.",
        fieldGuests: "Nombre de personnes",
        fieldGuestsPlaceholder: "Ex. 4",
        fieldDate: "Date (dd/mm/yyyy)",
        closedMondayInline: "Nous sommes fermés ce jour-là.",
        pastDateToast: "Vous ne pouvez pas choisir une date passée",
        futureDateToast: "Réservations acceptées jusqu'à 1 an à l'avance maximum",
        invalidDateToast: "Veuillez saisir une date valide au format dd/mm/yyyy",
        fieldTime: "Heure (13:00 - 23:00)",
        fieldName: "Nom",
        fieldNamePlaceholder: "Ex. Jean Dupont",
        fieldPhone: "Numéro de téléphone",
        phoneOther: "Autre",
        fieldNotes: "Notes (facultatif)",
        fieldNotesPlaceholder: "Ex. Chaise haute, poussette, allergies...",
        closedMondayToast: "Nous sommes fermés le lundi (ouvert du mardi au dimanche)",
        pastTimeToast: "Veuillez choisir une heure future",
        cartNotesLabel: "Notes pour la cuisine (facultatif)",
        cartNotesPlaceholder: "Ex. Couverts, sans piment, allergies...",
        btnConfirmReserve: "Réserver",
        btnReservingLoading: "Enregistrement...",
        reserveSuccessTitle: "Réservation enregistrée!",
        categoriesTitle: "Catégories de plats",
        indexBtn: "Index",
        viewCartBtn: "Voir panier",
        cartModalTitle: "Votre Commande (À emporter)",
        clearCartBtn: "Vider le panier",
        clearCartModalTitle: "Vider le panier ?",
        clearCartModalMsg: "Tous les plats ajoutés à votre commande actuelle seront supprimés.",
        cancelBtn: "Annuler",
        confirmClearBtn: "Oui, vider",
        whatsappSentBanner: "Avez-vous déjà envoyé votre commande sur WhatsApp ?",
        whatsappClearNowBtn: "Vider le panier",
        totalLabel: "Total à régler au retrait :",
        confirmBtn: "Confirmer",
        emptyCart: "Votre panier est vide. Ajoutez des plats pour commander.",
        addedToast: "Ajouté au panier",
        photoPlaceholder: "Photo",
        addBtn: "Ajouter",
        legalFooterLink: "Mentions Légales & Confidentialité / Stockage local",
        legalModalTitle: "Mentions Légales & Confidentialité",
        legalCloseBtn: "Fermer",
        aboutTitleRest: "Notre restaurant",
        aboutDescRest: "Chez WUWEI (五味), nous rendons hommage à la tradition culinaire asiatique en associant d'authentiques recettes chinoises à des créations de cuisine fusion contemporaine. Situés dans le centre commercial Guadalmina III, à San Pedro Alcántara, nous avons conçu un espace chaleureux et moderne où la fraîcheur des produits et le souci du détail font toute la différence.",
        aboutTitleFood: "Notre cuisine",
        aboutDescFood1: "Le nom WUWEI (五味) fait référence aux cinq saveurs fondamentales de la gastronomie chinoise : le sucré, l'acide, le salé, l'amer et le piquant. Nous élaborons chaque plat en recherchant cette harmonie, à travers des techniques traditionnelles revisitées avec une touche contemporaine.",
        aboutDescFood2: "Nous sommes convaincus que la bonne table doit être ouverte à tous. C'est pourquoi notre carte propose un large choix de plats végétariens et véganes, ainsi que des options halal, accompagnés d'une sélection soignée de vins, de cocktails et de boissons traditionnelles."
    },
    zh: {
        subtitleHome: "圣佩德罗·阿尔坎塔拉",
        subtitleCarta: "菜单",
        subtitleTakeaway: "外带自取",
        subtitleReservar: "预订座位",
        hoursLabel: "营业时间",
        hoursValue: "周二至周日 · 13:00 – 23:00",
        btnMenu: "菜单",
        btnMenuSub: "菜品与过敏原",
        btnTakeaway: "外带自取",
        btnTakeawaySub: "在线点餐自取",
        closedTitle: "本店当前休息中",
        closedMsg: "外卖营业时间为周二至周日 13:00 - 23:00。您仍可浏览菜单，我们将在营业时间内为您接单。",
        closedBtn: "知道了，查看外卖菜单",
        btnReserve: "预订",
        btnReserveSub: "预订餐桌",
        phoneLabel: "电话与 WhatsApp",
        tapToCall: "点击拨打",
        addressLabel: "地址",
        openMaps: "在 Google 地图中打开 ↗",
        menuTitle: "餐厅菜单",
        menuSubtitle: "浏览全部菜品、份量选择及过敏原信息。",
        goOrderTakeaway: "前往外带点餐",
        allergenFilterTitle: "按过敏原筛选（排除）",
        allergenFilterHint: "请选择您需要避免的过敏原：",
        clearFilterBtn: "清除筛选",
        noDishesAllergenMsg: "没有符合当前过敏原筛选条件的菜品。",
        takeawayTitle: "外带点餐（仅限到店自取）",
        takeawayNotice: "将菜品加入购物车并点击确认，系统将自动通过 WhatsApp 发送订单至餐厅，请前往 Guadalmina III, local 5 自取。",
        reserveTitle: "预订餐桌",
        reserveSubtitle: "填写以下信息，系统将自动把您的预订同步至餐厅日历。",
        fieldGuests: "用餐人数",
        fieldGuestsPlaceholder: "例如：4",
        fieldDate: "日期 (dd/mm/yyyy)",
        closedMondayInline: "本店该日休息。",
        pastDateToast: "不能选择过去的日期",
        futureDateToast: "仅接受提前一年以内的预订",
        invalidDateToast: "请输入有效的 dd/mm/yyyy 格式日期",
        fieldTime: "营业时间 (13:00 - 23:00)",
        fieldName: "姓名",
        fieldNamePlaceholder: "例如：陈明",
        fieldPhone: "联系电话",
        phoneOther: "其他",
        fieldNotes: "备注（选填）",
        fieldNotesPlaceholder: "例如：婴儿椅、过敏原、特殊需求...",
        closedMondayToast: "本店周一休息（周二至周日营业）",
        pastTimeToast: "请选择当前时间之后的时段",
        cartNotesLabel: "厨房备注（选填）",
        cartNotesPlaceholder: "例如：需要餐具、免辣、过敏原...",
        btnConfirmReserve: "确认预订",
        btnReservingLoading: "正在提交...",
        reserveSuccessTitle: "预订已成功同步至日历！",
        categoriesTitle: "菜品分类",
        indexBtn: "目录",
        viewCartBtn: "购物车",
        cartModalTitle: "您的订单（到店自取）",
        clearCartBtn: "清空购物车",
        clearCartModalTitle: "确定清空购物车？",
        clearCartModalMsg: "当前订单中已添加的所有菜品将被移除。",
        cancelBtn: "取消",
        confirmClearBtn: "确认清空",
        whatsappSentBanner: "您是否已在 WhatsApp 发送订单？",
        whatsappClearNowBtn: "清空购物车",
        totalLabel: "自取应付总额：",
        confirmBtn: "确认下单",
        emptyCart: "购物车为空，请从菜单中选择菜品。",
        addedToast: "已加入购物车",
        photoPlaceholder: "图片",
        addBtn: "加入",
        legalFooterLink: "法律声明与隐私政策 / 本地存储说明",
        legalModalTitle: "法律声明与隐私政策",
        legalCloseBtn: "关闭",
        aboutTitleRest: "关于餐厅",
        aboutDescRest: "在“五味”（WUWEI），我们将地道中华美食与现代融合料理相结合，向亚洲烹饪传统致敬。餐厅坐落于圣佩德罗·阿尔坎塔拉（San Pedro Alcántara）的瓜达尔米纳三期购物中心（Centro Comercial Guadalmina III），打造出温馨而现代的用餐空间，以新鲜食材与对细节的执着成就非凡体验。",
        aboutTitleFood: "美食理念",
        aboutDescFood1: "“五味”（WUWEI）取自中国饮食文化中的五种基本味觉：酸、甜、苦、辣、咸。我们沿用传统烹饪技艺并融入现代创意，在每一道菜品中追寻五味调和的至臻平衡。",
        aboutDescFood2: "我们相信美食应当包容多元。因此，菜单不仅提供丰富的素食、纯素及清真（Halal）菜品选择，还搭配精选葡萄酒单、鸡尾酒及传统饮品，满足不同宾客的味蕾。"
    }
};

// -----------------------------------------------------------------
// 8. POP UP AVISO LEGAL
// -----------------------------------------------------------------
const LEGAL_TEXTS = {
    es: `
        <div>
            <h4 class="font-bold text-stone-900 mb-1">1. Titular de la web</h4>
            <p><strong>Titular:</strong> Chez Wu Bistro SL · <strong>CIF:</strong> B22631717<br>
            <strong>Dirección:</strong> Centro Comercial Guadalmina III, local 5, 29670 San Pedro Alcántara, Málaga.<br>
            <strong>Teléfono de contacto:</strong> +34 690 28 43 70</p>
        </div>
        <div>
            <h4 class="font-bold text-stone-900 mb-1">2. Uso de almacenamiento local (sin cookies publicitarias)</h4>
            <p>Esta web no utiliza cookies publicitarias ni de rastreo propias. Únicamente emplea el almacenamiento técnico del navegador (<code>localStorage</code> y <code>sessionStorage</code>) para dos funciones estrictamente necesarias solicitadas por el usuario: mantener los platos añadidos al carrito durante tu sesión y recordar el idioma elegido. Estos datos permanecen en tu dispositivo y no se ceden a terceros.</p>
        </div>
        <div>
            <h4 class="font-bold text-stone-900 mb-1">3. Protección de datos en reservas</h4>
            <p>Los datos facilitados en el formulario de reserva (nombre, teléfono, fecha, hora y comensales) se tratan bajo la base del interés legítimo y la ejecución de medidas precontractuales exclusivamente para gestionar y confirmar tu mesa en el restaurante. No se utilizan con fines comerciales ni se ceden a terceros, conservándose únicamente durante el tiempo necesario para atender la reserva y cumplir con las obligaciones legales aplicables.</p>
        </div>
        <div>
            <h4 class="font-bold text-stone-900 mb-1">4. Alojamiento web, mapa incrustado y transferencias internacionales</h4>
            <p>Para el funcionamiento técnico de la página se emplean los siguientes proveedores externos que, al cargar el sitio, reciben datos técnicos mínimos de conexión (como tu dirección IP y tipo de navegador) por interés legítimo de seguridad y entrega del servicio:</p>
            <ul class="list-disc pl-4 mt-1.5 space-y-1">
                <li><strong>Alojamiento en GitHub Pages:</strong> Prestado por GitHub, Inc. (filial de Microsoft Corporation, EE. UU.).</li>
                <li><strong>Mapa interactivo de Google Maps:</strong> Prestado por Google LLC (EE. UU.) para mostrar la ubicación del restaurante en la página de inicio.</li>
            </ul>
            <p class="mt-1.5">Las transferencias internacionales de datos técnicos a Estados Unidos derivadas de ambos servicios están amparadas por el <strong>Marco de Privacidad de Datos UE-EE. UU. (Data Privacy Framework)</strong>, al que tanto Microsoft Corporation como Google LLC se encuentran adheridas.</p>
        </div>
        <div>
            <h4 class="font-bold text-stone-900 mb-1">5. Derechos del usuario</h4>
            <p>Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad contactando con el restaurante en la dirección indicada en el apartado 1 o en el teléfono +34 690 28 43 70. Asimismo, tienes derecho a presentar una reclamación ante la <strong>Agencia Española de Protección de Datos (AEPD)</strong> (<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" class="underline text-wuwei-red">www.aepd.es</a>).</p>
        </div>
        `,
    en: `
        <div>
            <h4 class="font-bold text-stone-900 mb-1">1. Website Owner</h4>
            <p><strong>Owner:</strong> Chez Wu Bistro SL · <strong>Tax ID (CIF):</strong> B22631717<br>
            <strong>Address:</strong> Centro Comercial Guadalmina III, local 5, 29670 San Pedro Alcántara, Málaga, Spain.<br>
            <strong>Contact phone:</strong> +34 690 28 43 70</p>
        </div>
        <div>
            <h4 class="font-bold text-stone-900 mb-1">2. Local Storage Use (No Advertising Cookies)</h4>
            <p>This website does not use first-party advertising or tracking cookies. It only uses technical browser storage (<code>localStorage</code> and <code>sessionStorage</code>) for two strictly necessary functions requested by the user: keeping your selected takeaway items in the cart during your session and remembering your chosen language. This data stays on your device and is never shared with third parties.</p>
        </div>
        <div>
            <h4 class="font-bold text-stone-900 mb-1">3. Reservation Data Privacy</h4>
            <p>Personal details submitted through the booking form (name, phone number, date, time, and party size) are processed on the basis of legitimate interest and pre-contractual steps solely to manage and confirm your table reservation. They are never used for marketing or shared with third parties, and are kept only for as long as necessary to fulfill your reservation and comply with legal obligations.</p>
        </div>
        <div>
            <h4 class="font-bold text-stone-900 mb-1">4. Web Hosting, Embedded Map & International Transfers</h4>
            <p>For the technical operation of this website, the following third-party providers process minimal technical connection data (such as your IP address and browser type) when the page loads, based on legitimate interest in security and service delivery:</p>
            <ul class="list-disc pl-4 mt-1.5 space-y-1">
                <li><strong>GitHub Pages Hosting:</strong> Provided by GitHub, Inc. (a subsidiary of Microsoft Corporation, USA).</li>
                <li><strong>Embedded Google Maps:</strong> Provided by Google LLC (USA) to display the restaurant's location on the home page.</li>
            </ul>
            <p class="mt-1.5">International transfers of technical data to the United States arising from both services are safeguarded under the <strong>EU-U.S. Data Privacy Framework</strong>, to which both Microsoft Corporation and Google LLC are certified.</p>
        </div>
        <div>
            <h4 class="font-bold text-stone-900 mb-1">5. User Rights</h4>
            <p>You may exercise your rights of access, rectification, erasure, objection, restriction of processing, and data portability by contacting the restaurant at the address in Section 1 or by calling +34 690 28 43 70. You also have the right to lodge a complaint with the <strong>Spanish Data Protection Agency (AEPD)</strong> (<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" class="underline text-wuwei-red">www.aepd.es</a>).</p>
        </div>
        `,
    fr: `
        <div>
            <h4 class="font-bold text-stone-900 mb-1">1. Éditeur du site</h4>
            <p><strong>Titulaire :</strong> Chez Wu Bistro SL · <strong>CIF :</strong> B22631717<br>
            <strong>Adresse :</strong> Centro Comercial Guadalmina III, local 5, 29670 San Pedro Alcántara, Málaga, Espagne.<br>
            <strong>Téléphone :</strong> +34 690 28 43 70</p>
        </div>
        <div>
            <h4 class="font-bold text-stone-900 mb-1">2. Stockage local (sans cookies publicitaires)</h4>
            <p>Ce site n'utilise aucun cookie publicitaire ou de suivi propriétaire. Il utilise uniquement le stockage technique du navigateur (<code>localStorage</code> et <code>sessionStorage</code>) pour deux fonctions strictement nécessaires demandées par l'utilisateur : conserver votre panier à emporter durant votre session et mémoriser la langue choisie. Ces données restent sur votre appareil et ne sont jamais cédées à des tiers.</p>
        </div>
        <div>
            <h4 class="font-bold text-stone-900 mb-1">3. Données des réservations</h4>
            <p>Les informations saisies dans le formulaire de réservation (nom, téléphone, date, heure et nombre de personnes) sont traitées sur la base de l'intérêt légitime et de mesures précontractuelles uniquement pour gérer et confirmer votre table. Elles ne sont jamais utilisées à des fins commerciales ni cédées à des tiers, et sont conservées uniquement le temps nécessaire à la gestion de la réservation et au respect des obligations légales.</p>
        </div>
        <div>
            <h4 class="font-bold text-stone-900 mb-1">4. Hébergement web, carte intégrée et transferts internationaux</h4>
            <p>Pour le fonctionnement technique du site, les prestataires externes suivants reçoivent des données techniques minimales de connexion (telles que votre adresse IP et votre navigateur) lors du chargement de la page, au titre de l'intérêt légitime de sécurité et de fourniture du service :</p>
            <ul class="list-disc pl-4 mt-1.5 space-y-1">
                <li><strong>Hébergement GitHub Pages :</strong> Fourni par GitHub, Inc. (filiale de Microsoft Corporation, États-Unis).</li>
                <li><strong>Carte interactive Google Maps :</strong> Fournie par Google LLC (États-Unis) afin d'afficher l'emplacement du restaurant sur la page d'accueil.</li>
            </ul>
            <p class="mt-1.5">Les transferts internationaux de données techniques vers les États-Unis liés à ces deux services sont encadrés par le <strong>Cadre de protection des données UE-États-Unis (Data Privacy Framework)</strong>, auquel adhèrent Microsoft Corporation et Google LLC.</p>
        </div>
        <div>
            <h4 class="font-bold text-stone-900 mb-1">5. Droits de l'utilisateur</h4>
            <p>Vous pouvez exercer vos droits d'accès, de rectification, d'effacement, d'opposition, de limitation du traitement et de portabilité en contactant le restaurant à l'adresse indiquée à la section 1 ou au +34 690 28 43 70. Vous disposez également du droit d'introduire une réclamation auprès de l'<strong>Agence Espagnole de Protection des Données (AEPD)</strong> (<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" class="underline text-wuwei-red">www.aepd.es</a>).</p>
        </div>
        `,
    zh: `
        <div>
            <h4 class="font-bold text-stone-900 mb-1">1. 网站运营主体</h4>
            <p><strong>运营方：</strong>Chez Wu Bistro SL · <strong>税号 (CIF)：</strong>B22631717<br>
            <strong>地址：</strong>Centro Comercial Guadalmina III, local 5, 29670 San Pedro Alcántara, Málaga, Spain.<br>
            <strong>联系电话：</strong>+34 690 28 43 70</p>
        </div>
        <div>
            <h4 class="font-bold text-stone-900 mb-1">2. 本地存储说明（无广告追踪 Cookie）</h4>
            <p>本网站不使用任何第一方广告或追踪类 Cookie，仅使用浏览器必要的技术性本地存储（<code>localStorage</code> 和 <code>sessionStorage</code>）以实现您主动使用的两项功能：在当前会话中保存外带购物车菜品，以及记住您选择的语言。上述数据仅保存在您的设备中，不会提供给任何第三方。</p>
        </div>
        <div>
            <h4 class="font-bold text-stone-900 mb-1">3. 预订信息隐私保护</h4>
            <p>您在预订表单中填写的资料（姓名、电话、日期、时间及用餐人数）基于合法权益及合同前履约需要处理，仅用于餐厅安排与确认您的餐桌预订，绝不用于商业推广或分享给第三方，且仅在完成预订服务及履行法定义务所需的期限内保留。</p>
        </div>
        <div>
            <h4 class="font-bold text-stone-900 mb-1">4. 网站托管、嵌入地图及跨境数据传输</h4>
            <p>为保障网站正常运行及安全防护（合法权益），页面加载时会调用以下外部服务，这些服务将接收最基本的技术连接信息（如您的 IP 地址和浏览器类型）：</p>
            <ul class="list-disc pl-4 mt-1.5 space-y-1">
                <li><strong>GitHub Pages 网站托管：</strong>由美国 GitHub, Inc.（Microsoft Corporation 子公司）提供。</li>
                <li><strong>Google Maps 交互地图：</strong>由美国 Google LLC 提供，用于在首页展示餐厅位置。</li>
            </ul>
            <p class="mt-1.5">上述两项服务涉及向美国传输的技术连接数据，均受<strong>欧盟-美国数据隐私框架（EU-U.S. Data Privacy Framework）</strong>保护，Microsoft Corporation 与 Google LLC 均已加入该认证体系。</p>
        </div>
        <div>
            <h4 class="font-bold text-stone-900 mb-1">5. 用户权利</h4>
            <p>您可以通过第 1 条所列餐厅地址或致电 +34 690 28 43 70 联系我们，依法行使对个人数据的访问、更正、删除、反对、限制处理及数据可携带权。此外，您也有权向<strong>西班牙数据保护局（AEPD）</strong>（<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" class="underline text-wuwei-red">www.aepd.es</a>）提出申诉。</p>
        </div>
        `
};

// -----------------------------------------------------------------
// 9. EASTER EGG: GALLETA DE LA SUERTE
// -----------------------------------------------------------------
const FORTUNE_MESSAGES = {
    es: [
        "La verdadera armonía nace cuando los cinco sabores se encuentran en la misma mesa.",
        "Hoy es un buen día para probar algo nuevo de la carta.",
        "Wuwei (五味): actúa sin prisa, disfruta cada bocado.",
        "Una buena conversación siempre sabe mejor acompañada de dim sum recién hecho.",
        "La suerte favorece a quienes comparten el último rollito primavera.",
        "El equilibrio perfecto entre dulce, ácido, salado, amargo y picante te espera hoy."
    ],
    en: [
        "True harmony begins when all five flavors meet at the same table.",
        "Today is a great day to try something new from the menu.",
        "Wuwei (五味): act without rush, savor every bite.",
        "Good conversation always tastes better with freshly steamed dim sum.",
        "Fortune favors those who share the last spring roll.",
        "The perfect balance of sweet, sour, salty, bitter, and spicy awaits you today."
    ],
    fr: [
        "La véritable harmonie naît lorsque les cinq saveurs se réunissent à la même table.",
        "Aujourd'hui est un jour idéal pour découvrir un nouveau plat de la carte.",
        "Wuwei (五味) : agissez sans hâte, savourez chaque bouchée.",
        "Une belle conversation est toujours meilleure autour de dim sum tout juste préparés.",
        "La chance sourit à ceux qui partagent le dernier rouleau de printemps.",
        "L'équilibre parfait entre sucré, acide, salé, amer et épicé vous attend aujourd'hui."
    ],
    zh: [
        "五味调和，人间至味，愿今日美食带给你好心情。",
        "今天是个尝试菜单上新菜品的好日子。",
        "无为而治，五味俱全，慢慢品味每一口佳肴。",
        "热气腾腾的点心，最适合与挚友一同分享。",
        "好运常伴懂得分享最后一只春卷的人。",
        "酸、甜、苦、辣、咸的完美平衡，今日与你相逢。"
    ]
};

const FORTUNE_UI = {
    es: {
        hint1: "Toca la pantalla para agrietar la galleta",
        hint2: "Toca otra vez para abrirla",
        close: "Cerrar"
    },
    en: {
        hint1: "Tap the screen to crack the cookie",
        hint2: "Tap again to open it",
        close: "Close"
    },
    fr: {
        hint1: "Touchez l'écran pour fissurer le biscuit",
        hint2: "Touchez encore pour l'ouvrir",
        close: "Fermer"
    },
    zh: {
        hint1: "点击屏幕掰裂幸运饼干",
        hint2: "再次点击打开饼干",
        close: "关闭"
    }
};