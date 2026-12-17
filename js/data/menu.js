// -----------------------------------------------------------------
// 3. DATOS COMPLETOS DE CARTA.PDF (8 Grupos, excluyendo Postres/Cafés/Té)
// -----------------------------------------------------------------
const MENU_CATEGORIES = [
    {
        id: "cat-sopas",
        title: { es: "Sopas", en: "Soups", fr: "Soupes", zh: "汤类" },
        items: [
            {
                id: "sopa-miso",
                img: "Imagenes/Platos/sopa miso.png",
                nameEs: "Sopa miso",
                name: { es: "Sopa miso", en: "Miso soup", fr: "Soupe miso", zh: "味噌汤" },
                desc: { es: "Caldo japonés con miso, tofu y algas", en: "Japanese broth with miso, tofu, and seaweed", fr: "Bouillon japonais au miso, tofu et algues", zh: "日式味噌汤配豆腐和海藻" },
                allergens: [8, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 5.00 }]
            },
            {
                id: "sopa-wenzhou",
                img: "Imagenes/Platos/sopa langostinos.png",
                nameEs: "Sopa de langostinos estilo Wenzhou",
                name: { es: "Sopa de langostinos estilo Wenzhou", en: "Wenzhou shrimp soup", fr: "Soupe de crevettes style Wenzhou", zh: "温州敲虾汤" },
                desc: { es: "Caldo suave de jengibre con gambas y cebollino", en: "Light ginger broth with shrimp and chives", fr: "Bouillon doux au gingembre avec crevettes et ciboulette", zh: "清香姜丝汤配虾仁与香葱" },
                allergens: [6, 7, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 7.00 }]
            },
            {
                id: "sopa-agripicante",
                img: "Imagenes/Platos/sopa agripicante.png",
                nameEs: "Sopa agripicante",
                name: { es: "Sopa agripicante", en: "Hot and sour soup", fr: "Soupe aigre-piquante", zh: "酸辣汤" },
                desc: { es: "Sopa con tofu, tomate, huevo, shiitake y brotes de bambú", en: "Soup with tofu, tomato, egg, shiitake and bamboo sprouts", fr: "Soupe au tofu, tomate, œuf, shiitake et pousses de bambou", zh: "豆腐、番茄、鸡蛋、香菇与竹笋酸辣汤" },
                allergens: [2, 10, 15, 17, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 8.00 }]
            },
            {
                id: "sopa-wonton",
                img: "Imagenes/Platos/sopa wonton.png",
                nameEs: "Sopa wonton",
                name: { es: "Sopa wonton", en: "Wonton soup", fr: "Soupe wonton", zh: "鲜虾鸡肉馄饨汤" },
                desc: { es: "Raviolis de langostinos y pollo en sopa", en: "Shrimp & chicken raviolis in soup", fr: "Raviolis de crevettes et poulet dans un bouillon", zh: "鲜虾鸡肉云吞配清汤" },
                allergens: [1, 6, 7, 9, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 9.00 }]
            }
        ]
    },
    {
        id: "cat-entrantes",
        title: { es: "Entrantes", en: "Starters", fr: "Entrées", zh: "前菜" },
        items: [
            {
                id: "edamame",
                img: "Imagenes/Platos/edamame.png",
                nameEs: "Edamame",
                name: { es: "Edamame", en: "Edamame", fr: "Edamame", zh: "盐水毛豆" },
                desc: { es: "Vainas de soja y sal", en: "Soybean pods and salt", fr: "Gousses de soja et sel", zh: "水煮毛豆配海盐" },
                allergens: [10, 15, 16, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 5.50 }]
            },
            {
                id: "ensalada-tofu",
                img: "Imagenes/Platos/ensalada de tofu.png",
                nameEs: "Ensalada de Tofu",
                name: { es: "Ensalada de Tofu", en: "Tofu salad", fr: "Salade de tofu", zh: "凉拌豆腐" },
                desc: { es: "Tofu blando, okra y sésamo", en: "Soft tofu, okra, and sesame", fr: "Tofu soyeux, gombo et sésame", zh: "嫩豆腐配秋葵与芝麻" },
                allergens: [1, 10, 16, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 6.00 }]
            },
            {
                id: "ensalada-pepino",
                img: "Imagenes/Platos/ensalada de pepino.png",
                nameEs: "Ensalada de pepino",
                name: { es: "Ensalada de pepino", en: "Cucumber salad", fr: "Salade de concombre", zh: "拍黄瓜" },
                desc: { es: "Pepino en salsa de soja", en: "Cucumber in soy sauce", fr: "Concombre à la sauce soja", zh: "爽口黄瓜配特调酱油汁" },
                allergens: [1, 9, 10, 16, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 6.50 }]
            },
            {
                id: "wonton-picante",
                img: "Imagenes/Platos/wonton picante.png",
                nameEs: "Wonton en salsa picante",
                name: { es: "Wonton en salsa picante", en: "Wonton in spicy sauce", fr: "Wonton à la sauce piquante", zh: "红油抄手" },
                desc: { es: "Raviolis de langostinos y pollo mezclados con salsa picante", en: "Shrimp & chicken ravioli mixed with spicy sauce", fr: "Raviolis de crevettes et poulet nappés de sauce piquante", zh: "鲜虾鸡肉馄饨拌秘制红油辣酱" },
                allergens: [1, 7, 9, 10, 15, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 13.00 }]
            },
            {
                id: "ensalada-mango",
                img: "Imagenes/Platos/ensalada mango.png",
                modalScale: 1.2,
                modalOffsetY: -10,
                nameEs: "Ensalada de mango estilo Thai",
                name: { es: "Ensalada de mango estilo Thai", en: "Thai mango salad", fr: "Salade de mangue style Thaï", zh: "泰式鲜虾芒果沙拉" },
                desc: { es: "Langostinos, mango, zanahorias, pepino, tomates cherry, cilantro y limón", en: "Prawns, mango, carrots, cucumber, cherry tomatoes, cilantro, and lemon", fr: "Crevettes, mangue, carottes, concombre, tomates cerises, coriandre et citron", zh: "大虾、芒果、胡萝卜、黄瓜、樱桃番茄、香菜与青柠" },
                allergens: [4, 6, 7, 8, 15, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 14.50 }]
            },
            {
                id: "brochetas-ternera",
                img: "Imagenes/Platos/brochetas.png",
                modalScale: 0.8,
                modalOffsetY: 0,
                nameEs: "Brochetas de ternera (2 ud.)",
                name: { es: "Brochetas de ternera (2 ud.)", en: "Beef skewers (2 pcs)", fr: "Brochettes de bœuf (2 pcs)", zh: "牛肉串 (2串)" },
                desc: { es: "Brochetas de entrecot de ternera con especias", en: "Beef ribeye skewers with spices", fr: "Brochettes d'entrecôte de bœuf aux épices", zh: "秘制香料烤牛肋眼肉串" },
                allergens: [1, 9, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 5.00 }]
            },
            {
                id: "brochetas-cordero",
                img: "Imagenes/Platos/brochetas.png",
                modalScale: 0.8,
                modalOffsetY: 0,
                nameEs: "Brochetas de cordero (2 ud.)",
                name: { es: "Brochetas de cordero (2 ud.)", en: "Lamb skewers (2 pcs)", fr: "Brochettes d'agneau (2 pcs)", zh: "羊肉串 (2串)" },
                desc: { es: "Brochetas de cordero con especias", en: "Lamb skewers with spices", fr: "Brochettes d'agneau aux épices", zh: "传统香料烤羊肉串" },
                allergens: [1, 9, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 5.00 }]
            }
        ]
    },
    {
        id: "cat-dimsum",
        title: { es: "Dim Sum", en: "Dim Sum", fr: "Dim Sum", zh: "广式点心" },
        items: [
            {
                id: "charsiu-bao",
                img: "Imagenes/Platos/charsiu bao.png",
                nameEs: "Charsiu bao (1 ud.)",
                name: { es: "Charsiu bao (1 ud.)", en: "Charsiu bao (1 pc)", fr: "Charsiu bao (1 pc)", zh: "叉烧包 (1个)" },
                desc: { es: "Panecillo relleno con cerdo a la barbacoa al estilo cantonés", en: "Steamed bun filled with Cantonese-style barbecued pork", fr: "Brioche vapeur farcie au porc laqué cantonais", zh: "广式蜜汁叉烧蒸包" },
                allergens: [1, 10],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 4.50 }]
            },
            {
                id: "xiaolong-bao",
                img: "Imagenes/Platos/xiaolong bao.png",
                nameEs: "Xiaolong bao (4 ud.)",
                name: { es: "Xiaolong bao (4 ud.)", en: "Xiaolong bao (4 pcs)", fr: "Xiaolong bao (4 pcs)", zh: "小笼包 (4个)" },
                desc: { es: "Panecillos rellenos de cerdo y verduras al vapor", en: "Steamed bun filled with pork and vegetables", fr: "Raviolis vapeur farcis au porc et légumes", zh: "鲜肉蔬菜灌汤小笼包" },
                allergens: [1, 10],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 6.00 }]
            },
            {
                id: "shengjian-bao",
                img: "Imagenes/Platos/shengjian bao.png",
                nameEs: "Shengjian bao (4 ud.)",
                name: { es: "Shengjian bao (4 ud.)", en: "Shengjian bao (4 pcs)", fr: "Shengjian bao (4 pcs)", zh: "生煎包 (4个)" },
                desc: { es: "Panecillos rellenos de cerdo y verduras a la sartén", en: "Pan-fried bun filled with pork and vegetables", fr: "Brioches poêlées farcies au porc et légumes", zh: "香脆底鲜肉蔬菜生煎包" },
                allergens: [1, 10],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 7.00 }]
            },
            {
                id: "yutu-bao",
                img: "Imagenes/Platos/yutu bao.png",
                nameEs: "Yutu bao (2 ud.)",
                name: { es: "Yutu bao (2 ud.)", en: "Yutu bao (2 pcs)", fr: "Yutu bao (2 pcs)", zh: "玉兔奶黄包 (2个)" },
                desc: { es: "Panecillos con forma de conejo rellenos de crema dulce de huevo y leche", en: "Rabbit-shaped buns filled with sweet egg and milk custard", fr: "Brioches en forme de lapin fourrées à la crème d'œuf et lait", zh: "萌兔造型香甜奶黄包" },
                allergens: [1, 2, 3, 16, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 6.00 }]
            },
            {
                id: "siumai",
                img: "Imagenes/Platos/siumai.png",
                nameEs: "Siumai (4 ud.)",
                name: { es: "Siumai (4 ud.)", en: "Siumai (4 pcs)", fr: "Siumai (4 pcs)", zh: "烧卖 (4个)" },
                desc: { es: "Masa rellena con cerdo y shiitake", en: "Open-topped dumplings filled with pork and shiitake mushrooms", fr: "Bouchées vapeur au porc et champignons shiitake", zh: "鲜肉香菇蒸烧卖" },
                allergens: [1, 10],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 6.00 }]
            },
            {
                id: "hakao",
                img: "Imagenes/Platos/hakao.png",
                nameEs: "Hakao de langostino (4 ud.)",
                name: { es: "Hakao de langostino (4 ud.)", en: "Shrimp hakao (4 pcs)", fr: "Hakao aux crevettes (4 pcs)", zh: "水晶虾饺 (4个)" },
                desc: { es: "Empanadillas chinas rellenas de langostino", en: "Steamed Chinese dumplings filled with shrimp", fr: "Raviolis chinois vapeur aux crevettes", zh: "晶莹剔透鲜虾蒸饺" },
                allergens: [7, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 8.00 }]
            },
            {
                id: "gyozas-pollo",
                img: "Imagenes/Platos/gyoza.png",
                nameEs: "Gyozas de pollo (5 ud.)",
                name: { es: "Gyozas de pollo (5 ud.)", en: "Chicken gyozas (5 pcs)", fr: "Gyozas au poulet (5 pcs)", zh: "鸡肉煎饺 (5个)" },
                desc: { es: "Empanadillas de pollo y verduras a la sartén", en: "Pan-fried dumplings with chicken and vegetables", fr: "Raviolis grillés au poulet et légumes", zh: "香煎鸡肉蔬菜锅贴" },
                allergens: [1, 10, 12, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 8.00 }]
            },
            {
                id: "gyozas-verduras",
                img: "Imagenes/Platos/gyoza.png",
                nameEs: "Gyozas de verduras (5 ud.)",
                name: { es: "Gyozas de verduras (5 ud.)", en: "Vegetable gyozas (5 pcs)", fr: "Gyozas aux légumes (5 pcs)", zh: "素菜煎饺 (5个)" },
                desc: { es: "Empanadillas de verduras a la sartén", en: "Pan-fried dumplings with vegetables", fr: "Raviolis grillés aux légumes", zh: "香煎什锦蔬菜锅贴" },
                allergens: [1, 10, 12, 13, 16, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 8.00 }]
            },
            {
                id: "rollitos-vietnamitas",
                img: "Imagenes/Platos/rollitos vietnamitas.png",
                nameEs: "Rollitos vietnamitas de cerdo (4 ud.)",
                name: { es: "Rollitos vietnamitas de cerdo (4 ud.)", en: "Vietnamese pork rolls (4 pcs)", fr: "Nems vietnamiens au porc (4 pcs)", zh: "越南炸春卷 (4个)" },
                desc: { es: "Rollitos de arroz crujiente rellenos de verduras y cerdo", en: "Crispy rice rolls filled with pork and vegetables", fr: "Rouleaux de riz croustillants au porc et légumes", zh: "脆皮米纸猪肉蔬菜春卷" },
                allergens: [8, 9],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 9.00 }]
            },
            {
                id: "rollitos-pollo",
                img: "Imagenes/Platos/rollitos primavera.png",
                modalScale: 1.2,
                modalOffsetY: -10,
                nameEs: "Rollitos primavera de pollo (3 ud.)",
                name: { es: "Rollitos primavera de pollo (3 ud.)", en: "Chicken spring roll (3 pcs)", fr: "Rouleaux de printemps au poulet (3 pcs)", zh: "鸡肉春卷 (3个)" },
                desc: { es: "Rollitos rellenos de pollo, col, shiitake, brotes de bambú y Vermicelli", en: "Rolls filled with chicken, cabbage, shiitake mushrooms, bamboo shoots, and Vermicelli", fr: "Rouleaux farcis au poulet, chou, shiitake, pousses de bambou et vermicelles", zh: "鸡丝包菜香菇竹笋粉丝春卷" },
                allergens: [1, 10, 13, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 9.00 }]
            },
            {
                id: "rollitos-verduras",
                img: "Imagenes/Platos/rollitos primavera.png",
                modalScale: 1.2,
                modalOffsetY: -10,
                nameEs: "Rollitos primavera de verduras (3 ud.)",
                name: { es: "Rollitos primavera de verduras (3 ud.)", en: "Vegetable spring roll (3 pcs)", fr: "Rouleaux de printemps aux légumes (3 pcs)", zh: "素春卷 (3个)" },
                desc: { es: "Rollitos rellenos de col, shiitake, brotes de bambú y Vermicelli", en: "Rolls filled with cabbage, shiitake mushrooms, bamboo shoots, and Vermicelli", fr: "Rouleaux farcis au chou, shiitake, pousses de bambou et vermicelles", zh: "包菜香菇竹笋粉丝素春卷" },
                allergens: [1, 10, 13, 16, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 9.00 }]
            },
            {
                id: "bao-pollo",
                img: "Imagenes/Platos/bao pollo.png",
                nameEs: "Panecillo bao de pollo",
                name: { es: "Panecillo bao de pollo", en: "Chicken bao", fr: "Bao au poulet", zh: "鸡排刈包" },
                desc: { es: "Panecillo al vapor con pollo rebozado y cogollo", en: "Steamed bun with breaded chicken and lettuce", fr: "Brioche vapeur au poulet croustillant et sucrine", zh: "松软荷叶包夹香脆炸鸡与生菜" },
                allergens: [1, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 6.00 }]
            },
            {
                id: "bao-pato",
                img: "Imagenes/Platos/bao pato.png",
                nameEs: "Panecillo bao de pato",
                name: { es: "Panecillo bao de pato", en: "Duck bao", fr: "Bao au canard", zh: "烤鸭刈包" },
                desc: { es: "Panecillo al vapor con pato y cogollo", en: "Steamed bun with duck and lettuce", fr: "Brioche vapeur au canard et sucrine", zh: "松软荷叶包夹烤鸭与生菜" },
                allergens: [1, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 8.00 }]
            },
            {
                id: "lo-mai-kai",
                img: "Imagenes/Platos/lomaikai.png",
                nameEs: "Lo Mai Kai",
                name: { es: "Lo Mai Kai", en: "Lo Mai Kai", fr: "Lo Mai Kai", zh: "荷叶糯米鸡" },
                desc: { es: "Pollo, cerdo y arroz glutinoso envuelto en hoja de loto", en: "Chicken, pork, and glutinous rice wrapped in lotus leaf", fr: "Poulet, porc et riz gluant enveloppés dans une feuille de lotus", zh: "清香荷叶包裹鸡肉、猪肉与糯米" },
                allergens: [1, 4, 10, 13],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 9.00 }]
            }
        ]
    },
    {
        id: "cat-carnes",
        title: { es: "Carnes", en: "Meats", fr: "Viandes", zh: "肉类主菜" },
        items: [
            {
                id: "karaage",
                img: "Imagenes/Platos/karaage.png",
                nameEs: "Karaage casero (6 ud.)",
                name: { es: "Karaage casero (6 ud.)", en: "Homemade karaage (6 pcs)", fr: "Karaage maison (6 pcs)", zh: "自制日式唐扬炸鸡 (6块)" },
                desc: { es: "Bolitas de pollo rebozado crujiente", en: "Crispy fried chicken pops", fr: "Bouchées de poulet frit croustillant", zh: "外酥里嫩日式炸鸡块" },
                allergens: [1, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 8.00 }]
            },
            {
                id: "chips-pollo",
                nameEs: "Chips de pollo",
                name: { es: "Chips de pollo", en: "Chicken chips", fr: "Filet de poulet croustillant", zh: "香酥鸡排" },
                desc: { es: "Filete de pollo rebozado", en: "Breaded chicken fillet", fr: "Filet de poulet pané", zh: "黄金脆皮炸鸡排" },
                allergens: [1, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 12.00 }]
            },
            {
                id: "pollo-thai",
                img: "Imagenes/Platos/pollo frito thai.png",
                modalScale: 1.3,
                modalOffsetY: -40,
                nameEs: "Pollo frito estilo Thai",
                name: { es: "Pollo frito estilo Thai", en: "Thai fried chicken", fr: "Poulet frit style Thaï", zh: "泰式香茅炸鸡" },
                desc: { es: "Pollo frito con lemongrass y hojas de limón", en: "Fried chicken with lemongrass and lime leaves", fr: "Poulet frit à la citronnelle et feuilles de combava", zh: "香茅与柠檬叶风味泰式炸鸡" },
                allergens: [4, 8, 10, 13, 15, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 19.00 }]
            },
            {
                id: "pollo-agridulce",
                img: "Imagenes/Platos/pollo agridulce.png",
                nameEs: "Pollo agridulce",
                name: { es: "Pollo agridulce", en: "Sweet & sour chicken", fr: "Poulet aigre-doux", zh: "咕噜鸡" },
                desc: { es: "Pollo rebozado en salsa agridulce", en: "Crispy chicken in sweet & sour sauce", fr: "Poulet croustillant à la sauce aigre-douce", zh: "脆皮鸡肉与秘制酸甜汁" },
                allergens: [1, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 19.00 }]
            },
            {
                id: "pollo-sichuan",
                img: "Imagenes/Platos/pollo sichuan.png",
                modalScale: 1.2,
                modalOffsetY: -10,
                nameEs: "Pollo picante Sichuan",
                name: { es: "Pollo picante Sichuan", en: "Sichuan spicy chicken", fr: "Poulet épicé du Sichuan", zh: "川味辣子鸡" },
                desc: { es: "Pollo salteado con guindillas secas", en: "Stir-fried chicken with dried chilli", fr: "Poulet sauté aux piments séchés", zh: "干辣椒花椒爆炒川式辣子鸡" },
                allergens: [1, 4, 10, 15, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 19.00 }]
            },
            {
                id: "pollo-picante-verduras",
                nameEs: "Pollo picante y verduras",
                name: { es: "Pollo picante y verduras", en: "Spicy chicken & vegetables", fr: "Poulet piquant et légumes", zh: "香辣时蔬炒鸡" },
                desc: { es: "Pollo salteado con salsa picante y verduras", en: "Stir-fried chicken with spicy sauce and vegetables", fr: "Poulet sauté à la sauce piquante et légumes", zh: "辣酱爆炒鸡肉配时令蔬菜" },
                allergens: [1, 10, 15, 18],
                variants: [
                    { label: { es: "Ración entera (1)", en: "Full portion (1)", fr: "Portion entière (1)", zh: "整份 (1)" }, labelEs: "Ración entera", price: 20.00 },
                    { label: { es: "Media ración (1/2)", en: "Half portion (1/2)", fr: "Demi-portion (1/2)", zh: "半份 (1/2)" }, labelEs: "Media ración", price: 15.00 }
                ]
            },
            {
                id: "pollo-taiwanes",
                img: "Imagenes/Platos/pollo tres tazas.png",
                nameEs: "Pollo taiwanés tres tazas",
                name: { es: "Pollo taiwanés tres tazas", en: "Taiwanese three cup chicken", fr: "Poulet taïwanais trois tasses", zh: "台湾三杯鸡" },
                desc: { es: "Pollo cocido en salsa de soja, vino de arroz y aceite de sésamo", en: "Chicken simmered in soy sauce, rice wine and sesame oil", fr: "Poulet mijoté à la sauce soja, vin de riz et huile de sésame", zh: "酱油、米酒与麻油焖煮经典台式三杯鸡" },
                allergens: [1, 9, 10, 15, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 20.00 }]
            },
            {
                id: "curry-rojo",
                img: "Imagenes/Platos/curry rojo.png",
                nameEs: "Curry rojo",
                name: { es: "Curry rojo", en: "Red curry", fr: "Curry rouge", zh: "泰式红咖喱" },
                desc: { es: "Curry picante con pollo, langostinos o solomillo de ternera y verduras", en: "Spicy curry with chicken, prawns or beef sirloin and vegetables", fr: "Curry épicé au poulet, crevettes ou filet de bœuf et légumes", zh: "香辣泰式红咖喱配时蔬（可选鸡肉/大虾/牛柳）" },
                allergens: [3, 7, 15, 18],
                variants: [
                    { label: { es: "Pollo", en: "Chicken", fr: "Poulet", zh: "鸡肉" }, labelEs: "Pollo", price: 14.00 },
                    { label: { es: "Langostinos", en: "Shrimps", fr: "Crevettes", zh: "大虾" }, labelEs: "Langostinos", price: 16.00 },
                    { label: { es: "Ternera", en: "Beef", fr: "Bœuf", zh: "牛柳" }, labelEs: "Ternera", price: 18.00 }
                ]
            },
            {
                id: "massaman-curry",
                img: "Imagenes/Platos/masanma curry.png",
                nameEs: "Massaman curry",
                name: { es: "Massaman curry", en: "Massaman curry", fr: "Curry Massaman", zh: "泰式玛莎曼咖喱" },
                desc: { es: "Curry picante con pollo, langostinos o solomillo de ternera, cacahuetes y patatas en dados", en: "Spicy curry with chicken, prawns or beef sirloin, peanuts and diced potatoes", fr: "Curry épicé au poulet, crevettes ou filet de bœuf, cacahuètes et pommes de terre en dés", zh: "浓郁玛莎曼咖喱配花生与土豆丁（可选鸡肉/大虾/牛柳）" },
                allergens: [3, 4, 7, 15, 18],
                variants: [
                    { label: { es: "Pollo (Ración entera)", en: "Chicken (Full)", fr: "Poulet (Entière)", zh: "鸡肉 (整份)" }, labelEs: "Pollo - Entera", price: 22.00 },
                    { label: { es: "Pollo (Media ración 1/2)", en: "Chicken (Half 1/2)", fr: "Poulet (Demi 1/2)", zh: "鸡肉 (半份)" }, labelEs: "Pollo - 1/2", price: 14.00 },
                    { label: { es: "Langostinos (Ración entera)", en: "Shrimps (Full)", fr: "Crevettes (Entière)", zh: "大虾 (整份)" }, labelEs: "Langostinos - Entera", price: 24.00 },
                    { label: { es: "Langostinos (Media ración 1/2)", en: "Shrimps (Half 1/2)", fr: "Crevettes (Demi 1/2)", zh: "大虾 (半份)" }, labelEs: "Langostinos - 1/2", price: 16.00 },
                    { label: { es: "Ternera (Ración entera)", en: "Beef (Full)", fr: "Bœuf (Entière)", zh: "牛柳 (整份)" }, labelEs: "Ternera - Entera", price: 25.00 },
                    { label: { es: "Ternera (Media ración 1/2)", en: "Beef (Half 1/2)", fr: "Bœuf (Demi 1/2)", zh: "牛柳 (半份)" }, labelEs: "Ternera - 1/2", price: 18.00 }
                ]
            },
            {
                id: "massaman-pato",
                img: "Imagenes/Platos/masanma pato.png",
                modalScale: 1.3,
                modalOffsetY: -10,
                nameEs: "Massaman curry pato",
                name: { es: "Massaman curry pato", en: "Massaman curry duck", fr: "Curry Massaman au canard", zh: "泰式玛莎曼咖喱鸭" },
                desc: { es: "Curry picante con pato, cacahuetes y patatas en dados", en: "Spicy curry with duck, peanuts and diced potatoes", fr: "Curry épicé au canard, cacahuètes et pommes de terre en dés", zh: "香浓玛莎曼咖喱鸭配花生与土豆丁" },
                allergens: [1, 3, 4, 7, 15],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 26.00 }]
            },
            {
                id: "costillas-hierbabuena",
                img: "Imagenes/Platos/costillas.png",
                nameEs: "Costillas fritas con hierbabuena",
                name: { es: "Costillas fritas con hierbabuena", en: "Fried ribs with mint", fr: "Travers de porc frits à la menthe", zh: "薄荷香炸排骨" },
                desc: { es: "Costillas marinadas y hierbabuena", en: "Marinated ribs and mint", fr: "Travers de porc marinés et menthe fraîche", zh: "秘制腌排骨配清香薄荷叶" },
                allergens: [1, 10],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 18.00 }]
            },
            {
                id: "charsiu-casero",
                img: "Imagenes/Platos/charsiu.png",
                nameEs: "Char-siu casero",
                name: { es: "Char-siu casero", en: "Homemade char-siu", fr: "Char-siu maison", zh: "自制广式蜜汁叉烧" },
                desc: { es: "Barbacoa de lomo de cerdo ibérico al estilo cantonés", en: "Cantonese-style barbecued Iberian pork loin", fr: "Échine de porc ibérique rôtie à la cantonaise", zh: "广式传统烤伊比利亚猪里脊叉烧" },
                allergens: [1, 10],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 19.00 }]
            },
            {
                id: "solomillo-wok",
                modalScale: 1.3,
                modalOffsetY: -10,
                img: "Imagenes/Platos/ternera a la plancha.png",
                nameEs: "Solomillo de ternera al WOK",
                name: { es: "Solomillo de ternera al WOK", en: "Beef sirloin stir-fried in WOK", fr: "Filet de bœuf sauté au WOK", zh: "铁板牛柳" },
                desc: { es: "Solomillo de ternera salteado con verduras", en: "Stir-fried beef sirloin with vegetables", fr: "Filet de bœuf sauté aux légumes", zh: "鲜嫩牛柳配时令蔬菜猛火快炒" },
                allergens: [1, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 25.00 }]
            },
            {
                id: "cordero-baja-temp",
                img: "Imagenes/Platos/cordero baja temperatura.png",
                nameEs: "Cordero a baja temperatura",
                name: { es: "Cordero a baja temperatura", en: "Low-temperature lamb", fr: "Agneau basse température", zh: "低温慢煮羊肉粉丝煲" },
                desc: { es: "Caldo de cordero con cebolla y fideos cristal", en: "Lamb broth with onions and glass noodles", fr: "Bouillon d'agneau aux oignons et vermicelles cristal", zh: "醇厚羊肉汤配洋葱与水晶粉丝" },
                allergens: [1, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 28.00 }]
            },
            {
                id: "pato-pekin",
                modalScale: 1.6,
                modalOffsetY: -40,
                img: "Imagenes/Platos/pato pekin.png",
                nameEs: "Pato Pekín",
                name: { es: "Pato Pekín", en: "Peking duck", fr: "Canard laqué de Pékin", zh: "北京烤鸭" },
                desc: { es: "Pato laqueado servido con crepes, puerro y pepino", en: "Roasted duck served with crepes, leek and cucumber", fr: "Canard laqué servi avec crêpes, poireau et concombre", zh: "酥脆烤鸭配薄饼、葱丝与黄瓜条" },
                allergens: [1, 4, 9, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 24.00 }]
            }
        ]
    },
    {
        id: "cat-pescados",
        title: { es: "Pescados y Marisco", en: "Fish & Seafood", fr: "Poissons & Fruits de mer", zh: "海鲜鱼类" },
        items: [
            {
                id: "langostinos-vapor-ajo",
                img: "Imagenes/Platos/langostinos al vapor.png",
                nameEs: "Langostinos al vapor con ajo",
                name: { es: "Langostinos al vapor con ajo", en: "Steamed garlic prawns", fr: "Crevettes vapeur à l'ail", zh: "蒜蓉粉丝蒸大虾" },
                desc: { es: "Langostinos cubiertos de ajo picado con fideos Vermicelli", en: "Shrimps covered with minced garlic with Vermicelli", fr: "Crevettes nappées d'ail haché sur vermicelles", zh: "金银蒜蓉蒸大虾配细粉丝" },
                allergens: [7, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 22.00 }]
            },
            {
                id: "langostinos-sal-pimienta",
                img: "Imagenes/Platos/langostinos salpimienta.png",
                modalScale: 1.2,
                modalOffsetY: -10,
                nameEs: "Langostinos con sal y pimienta",
                name: { es: "Langostinos con sal y pimienta", en: "Salt & pepper prawns", fr: "Crevettes sel et poivre", zh: "椒盐大虾" },
                desc: { es: "Langostinos rebozados con sal y pimienta", en: "Crispy shrimps with salt and pepper", fr: "Crevettes croustillantes au sel et poivre", zh: "香酥椒盐大虾" },
                allergens: [7, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 22.00 }]
            },
            {
                id: "langostinos-verduras",
                img: "Imagenes/Platos/langostinos verdura.png",
                nameEs: "Langostinos con verduras",
                name: { es: "Langostinos con verduras", en: "Prawns & vegetables", fr: "Crevettes aux légumes", zh: "时蔬炒大虾" },
                desc: { es: "Langostinos salteados con verduras", en: "Stir-fried shrimp with vegetables", fr: "Crevettes sautées aux légumes", zh: "大虾配新鲜时令蔬菜清炒" },
                allergens: [6, 7, 9, 10, 18],
                variants: [
                    { label: { es: "Ración entera (1)", en: "Full portion (1)", fr: "Portion entière (1)", zh: "整份 (1)" }, labelEs: "Ración entera", price: 22.00 },
                    { label: { es: "Media ración (1/2)", en: "Half portion (1/2)", fr: "Demi-portion (1/2)", zh: "半份 (1/2)" }, labelEs: "Media ración", price: 16.00 }
                ]
            },
            {
                id: "langostinos-albahaca",
                img: "Imagenes/Platos/langostinos pimienta.png",
                modalScale: 1.2,
                modalOffsetY: -10,
                nameEs: "Langostinos con pimienta y albahaca",
                name: { es: "Langostinos con pimienta y albahaca", en: "Pepper & basil prawns", fr: "Crevettes au poivre et basilic", zh: "九层塔胡椒炒大虾" },
                desc: { es: "Langostinos salteados con pimienta y albahaca", en: "Shrimp stir-fried with pepper and basil", fr: "Crevettes sautées au poivre et basilic frais", zh: "黑胡椒与新鲜罗勒叶爆炒大虾" },
                allergens: [6, 7, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 23.00 }]
            },
            {
                id: "lubina-vapor",
                img: "Imagenes/Platos/lubina al vapor.png",
                modalScale: 1.3,
                modalOffsetY: -10,
                nameEs: "Lubina al vapor",
                name: { es: "Lubina al vapor", en: "Steamed sea bass", fr: "Bar à la vapeur", zh: "清蒸鲈鱼" },
                desc: { es: "Lubina al vapor con soja y cebollino", en: "Sea bass steamed with soy sauce and chives", fr: "Bar vapeur à la sauce soja et ciboulette", zh: "港式蒸鱼豉油葱丝清蒸鲈鱼" },
                allergens: [1, 8, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 24.00 }]
            },
            {
                id: "pescado-thai",
                nameEs: "Pescado frito al estilo thai",
                name: { es: "Pescado frito al estilo thai", en: "Thai fried fish", fr: "Poisson frit style Thaï", zh: "泰式香茅炸鲈鱼" },
                desc: { es: "Lubina frita con lemongrass y hojas de limón", en: "Fried sea bass with lemongrass and lime leaves", fr: "Bar frit à la citronnelle et feuilles de combava", zh: "香茅柠檬叶酥炸海鲈鱼" },
                allergens: [1, 8, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 25.00 }]
            }
        ]
    },
    {
        id: "cat-verduras",
        title: { es: "Verduras", en: "Vegetables", fr: "Légumes", zh: "蔬菜" },
        items: [
            {
                id: "brocoli-ajillo",
                img: "Imagenes/Platos/brocoli.png",
                nameEs: "Brócoli con ajillo",
                name: { es: "Brócoli con ajillo", en: "Broccoli with garlic", fr: "Brocoli à l'ail", zh: "蒜蓉西兰花" },
                desc: { es: "Brócoli salteado con ajo", en: "Broccoli stir-fried with garlic", fr: "Brocoli sauté à l'ail", zh: "鲜嫩西兰花蒜蓉清炒" },
                allergens: [16, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 10.00 }]
            },
            {
                id: "pak-choi",
                img: "Imagenes/Platos/pakchoi.png",
                nameEs: "Salteado de pak-choi",
                name: { es: "Salteado de pak-choi", en: "Stir-fried pak-choi", fr: "Pak-choï sauté", zh: "蒜蓉炒上海青" },
                desc: { es: "Pak-choi salteado con ajo", en: "Pak-choi stir-fried with garlic", fr: "Pak-choï sauté à l'ail", zh: "脆嫩上海青配蒜香清炒" },
                allergens: [16, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 12.00 }]
            },
            {
                id: "berenjenas-salsa",
                img: "Imagenes/Platos/berenjenas.png",
                nameEs: "Berenjenas en salsa",
                name: { es: "Berenjenas en salsa", en: "Sauce eggplant", fr: "Aubergines en sauce", zh: "酱爆茄子" },
                desc: { es: "Berenjenas chinas fritas con salsa especial", en: "Fried Chinese eggplant with special sauce", fr: "Aubergines chinoises frites à la sauce spéciale", zh: "秘制酱汁烧中国长茄" },
                allergens: [1, 10, 16, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 12.00 }]
            },
            {
                id: "okra-alinada",
                img: "Imagenes/Platos/okra.png",
                nameEs: "Okra aliñada",
                name: { es: "Okra aliñada", en: "Marinated okra", fr: "Gombo mariné", zh: "凉拌秋葵" },
                desc: { es: "Okra en salsa de soja", en: "Okra in soy sauce", fr: "Gombo à la sauce soja", zh: "爽口秋葵配特调酱油汁" },
                allergens: [1, 9, 10, 12, 16, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 12.00 }]
            },
            {
                id: "tofu-sichuan",
                img: "Imagenes/Platos/tofu picante.png",
                nameEs: "Tofu picante al estilo Sichuan",
                name: { es: "Tofu picante al estilo Sichuan", en: "Sichuan spicy tofu", fr: "Tofu épicé du Sichuan", zh: "川味麻婆豆腐" },
                desc: { es: "Tofu en dados con salsa picante", en: "Diced tofu with spicy sauce", fr: "Dés de tofu à la sauce piquante", zh: "嫩滑豆腐丁配四川麻辣酱汁" },
                allergens: [1, 9, 10, 13, 15, 16, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 12.00 }]
            }
        ]
    },
    {
        id: "cat-arroz",
        title: { es: "Arroz", en: "Rices", fr: "Riz", zh: "米饭主食" },
        items: [
            {
                id: "arroz-dorado",
                img: "Imagenes/Platos/arroz frito.png",
                nameEs: "Arroz dorado con huevo",
                name: { es: "Arroz dorado con huevo", en: "Egg fried rice", fr: "Riz sauté doré à l'œuf", zh: "黄金蛋炒饭" },
                desc: { es: "Arroz salteado con huevo y tu ingrediente favorito", en: "Rice stir-fried with egg and your choice of ingredient", fr: "Riz sauté à l'œuf et garniture au choix", zh: "粒粒分明黄金蛋炒饭（可选配料）" },
                allergens: [1, 2, 7, 10, 18],
                variants: [
                    { label: { es: "Solo huevo", en: "Egg only", fr: "Œuf seul", zh: "纯蛋炒饭" }, labelEs: "Solo huevo", price: 8.00 },
                    { label: { es: "Verduras", en: "Vegetables", fr: "Légumes", zh: "什锦蔬菜" }, labelEs: "Verduras", price: 10.00 },
                    { label: { es: "Pollo y verduras", en: "Chicken & vegetables", fr: "Poulet et légumes", zh: "鸡肉蔬菜" }, labelEs: "Pollo y verduras", price: 13.00 },
                    { label: { es: "Langostinos y verduras", en: "Prawns & vegetables", fr: "Crevettes et légumes", zh: "大虾蔬菜" }, labelEs: "Langostinos y verduras", price: 14.00 }
                ]
            },
            {
                id: "arroz-trufa",
                nameEs: "Arroz dorado con solomillo y trufa",
                name: { es: "Arroz dorado con solomillo y trufa", en: "Beef & truffle golden rice", fr: "Riz doré au filet de bœuf et truffe", zh: "黑松露牛柳炒饭" },
                desc: { es: "Arroz salteado con solomillo de ternera, cebollino, huevo y trufa", en: "Rice stir-fried with beef sirloin, chives, egg, truffle", fr: "Riz sauté au filet de bœuf, ciboulette, œuf et truffe", zh: "嫩牛柳粒、香葱、鸡蛋与黑松露炒饭" },
                allergens: [1, 2, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 18.00 }]
            },
            {
                id: "pad-krapow",
                img: "Imagenes/Platos/pad krapow.png",
                modalScale: 1.2,
                modalOffsetY: -10,
                nameEs: "Pad Krapow",
                name: { es: "Pad Krapow", en: "Pad Krapow", fr: "Pad Krapow", zh: "泰式打抛牛肉饭" },
                desc: { es: "Arroz acompañado con un huevo a la plancha y un salteado de solomillo picado y albahaca", en: "Rice accompanied with a fried egg and stir-fried minced sirloin and basil", fr: "Riz accompagné d'un œuf au plat et filet de bœuf haché sauté au basilic", zh: "罗勒叶炒碎牛柳配煎蛋与香米饭" },
                allergens: [2, 9, 10, 13, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 18.00 }]
            },
            {
                id: "arroz-blanco",
                img: "Imagenes/Platos/arroz blanco.png",
                nameEs: "Arroz blanco",
                name: { es: "Arroz blanco", en: "White rice", fr: "Riz blanc", zh: "白米饭" },
                desc: { es: "Arroz blanco al vapor", en: "Steamed white rice", fr: "Riz blanc vapeur", zh: "蒸香白米饭" },
                allergens: [16, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 3.00 }]
            }
        ]
    },
    {
        id: "cat-fideos",
        title: { es: "Fideos", en: "Noodles", fr: "Nouilles", zh: "面食粉类" },
        items: [
            {
                id: "fideos-singapur",
                img: "Imagenes/Platos/fideos singapur.png",
                nameEs: "Fideos Singapur",
                name: { es: "Fideos Singapur", en: "Singapore rice noodles", fr: "Vermicelles de Singapour", zh: "星洲炒米粉" },
                desc: { es: "Fideos Vermicelli salteados con curry", en: "Stir-fried Singapore rice Vermicelli with curry", fr: "Vermicelles de riz sautés au curry", zh: "咖喱风味星洲炒细米粉" },
                allergens: [2, 7, 18],
                variants: [
                    { label: { es: "Verduras", en: "Vegetables", fr: "Légumes", zh: "蔬菜" }, labelEs: "Verduras", price: 10.00 },
                    { label: { es: "Pollo y verduras", en: "Chicken & vegetables", fr: "Poulet et légumes", zh: "鸡肉蔬菜" }, labelEs: "Pollo y verduras", price: 13.00 },
                    { label: { es: "Langostinos y verduras", en: "Prawns & vegetables", fr: "Crevettes et légumes", zh: "大虾蔬菜" }, labelEs: "Langostinos y verduras", price: 14.00 }
                ]
            },
            {
                id: "yakisoba",
                img: "Imagenes/Platos/yakisoba.png",
                nameEs: "Yakisoba",
                name: { es: "Yakisoba", en: "Yakisoba", fr: "Yakisoba", zh: "日式鲜虾炒面" },
                desc: { es: "Tallarines salteados con langostino, huevo, pimentón dulce, cebolla y zanahoria", en: "Noodles stir-fried with shrimps, egg, bell pepper, onions and carrots", fr: "Nouilles sautées aux crevettes, œuf, poivron doux, oignon et carotte", zh: "日式细面炒大虾、鸡蛋、甜椒、洋葱与胡萝卜" },
                allergens: [1, 2, 7, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 14.50 }]
            },
            {
                id: "yakiudon",
                img: "Imagenes/Platos/udon.png",
                nameEs: "Yakiudon",
                name: { es: "Yakiudon", en: "Yakiudon", fr: "Yakiudon", zh: "日式鲜虾炒乌冬" },
                desc: { es: "Tallarines anchos salteados con langostino, huevo, pimentón dulce, cebolla y zanahoria", en: "Wide noodles stir-fried with shrimps, egg, bell pepper, onions and carrots", fr: "Nouilles épaisses udon sautées aux crevettes, œuf, poivron, oignon et carotte", zh: "粗乌冬面炒大虾、鸡蛋、甜椒、洋葱与胡萝卜" },
                allergens: [1, 2, 7, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 14.50 }]
            },
            {
                id: "ho-fun-ternera",
                img: "Imagenes/Platos/hofun.png",
                nameEs: "Ho Fun de ternera",
                name: { es: "Ho Fun de ternera", en: "Beef Ho Fun", fr: "Ho Fun au bœuf", zh: "干炒牛河" },
                desc: { es: "Fideos anchos de arroz salteados con solomillo, pimentón dulce y cacahuetes al estilo cantonés", en: "Wide rice noodles stir-fried with sirloin, bell pepper and peanuts Cantonese style", fr: "Larges nouilles de riz sautées au filet de bœuf, poivron et cacahuètes style cantonais", zh: "广式猛火炒宽河粉配嫩牛柳、甜椒与花生" },
                allergens: [1, 2, 4, 10, 18],
                variants: [{ label: { es: "Normal", en: "Regular", fr: "Normal", zh: "标准" }, labelEs: "", price: 16.00 }]
            }
        ]
    }
];

//Para las etiquetas del carrusel, aprovechando traducciones de MENU_CATEGORIES
const DISHES_BY_ID = Object.fromEntries(
    MENU_CATEGORIES.flatMap(cat => cat.items).map(item => [item.id, item])
);

