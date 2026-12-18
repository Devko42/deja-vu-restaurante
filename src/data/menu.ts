export interface MenuVariant {
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  price?: number;
  priceDisplay: string;
  variants?: MenuVariant[];
  desc?: string;
  featured?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  group: "sal" | "dulce" | "bebidas";
  note?: string;
  items: MenuItem[];
}

export const menuGroups = [
  { id: "sal", label: "De Sal · Crepes & Sánduches" },
  { id: "dulce", label: "Dulces, Waffles & Postres" },
  { id: "bebidas", label: "Café, Granizados & Bar" },
] as const;

export const formatCOP = (value: number): string =>
  value > 0 ? `$${value.toLocaleString("es-CO")}` : "Consultar";

export const highlightedDishes = [
  {
    id: "crepe-pollo-trufa",
    name: "Crepe Pollo Trufa",
    category: "Crepes de Sal",
    price: 25000,
    priceDisplay: "$25.000",
    desc: "Mezcla de trozos de pollo en salsa de queso parmesano con un delicioso toque de trufa y tiras de aguacate.",
    img: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sanduche-cumbia",
    name: "Sánduche Cumbia",
    category: "Sánduches",
    price: 25000,
    priceDisplay: "$25.000",
    desc: "Tostado con salsa de ajo y papitas: carne desmechada, hogao casero, maduro, chorizo, maíz tierno y nuestra salsa especial.",
    img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "waffle-orgullo-veleno",
    name: "Waffle Orgullo Veleño",
    category: "Waffles",
    price: 15000,
    priceDisplay: "$15.000",
    desc: "Waffle de maíz con mezcla de quesos, cubierto con deliciosa jalea de guayaba, helado de vainilla y crema chantilly.",
    img: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fondue-compartir",
    name: "Fondue para Compartir",
    category: "Fondue & Postres",
    price: 30000,
    priceDisplay: "$30.000",
    desc: "Fresa, banano, melocotones, brownie, barquillos, helado de vainilla, arequipe, chocolate, masmelos y chocolate caliente.",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "granizado-dejavu",
    name: "Granizado Déjà Vu",
    category: "Granizados",
    price: 25000,
    priceDisplay: "$25.000",
    desc: "El sabor que elijas con un shot de ron, whisky, ginebra, aguardiente o vodka. Incluye mix de gomitas y perlas explosivas.",
    img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "coctel-mojito-tradicional",
    name: "Mojito Tradicional",
    category: "Cócteles",
    price: 16000,
    priceDisplay: "$16.000",
    desc: "Refrescante cóctel de la casa preparado al momento con hierbabuena fresca, limón y hielo frappé.",
    img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=800&q=80",
  },
];

export const menuCategories: MenuCategory[] = [
  // ================= DE SAL =================
  {
    id: "crepes-de-sal",
    title: "Crepes de Sal",
    group: "sal",
    note: "Sabores que te hacen vivir el momento. Todos nuestros crepes se preparan al momento con ingredientes frescos y de calidad.",
    items: [
      {
        id: "crepe-pollo-trufa",
        name: "Pollo Trufa",
        price: 25000,
        priceDisplay: "$25.000",
        desc: "Mezcla de trozos de pollo en salsa de queso parmesano con un delicioso toque de trufa y tiras de aguacate.",
        featured: true,
      },
      {
        id: "crepe-cochinita-pibil",
        name: "Cochinita Pibil",
        price: 25000,
        priceDisplay: "$25.000",
        desc: "Preparación mexicana de cerdo desmechado, acompañado de tonos cítricos y un toque de aguacate, pico de gallo, cebolla encurtida y crema agria.",
      },
      {
        id: "crepe-thai",
        name: "Thai",
        price: 25000,
        priceDisplay: "$25.000",
        desc: "Pechuga de pollo y champiñones, con una mezcla de sabores orientales a base de curry y maracuyá.",
      },
      {
        id: "crepe-sombrero-vueltiao",
        name: "Sombrero Vueltiao",
        price: 25000,
        priceDisplay: "$25.000",
        desc: "Carne desmechada preparada con hogao sobre puré de plátano maduro, acompañada de crema agria, aguacate y un toque de pico de gallo.",
        featured: true,
      },
      {
        id: "crepe-mar-encocado",
        name: "Mar Encocado",
        price: 35000,
        priceDisplay: "$35.000",
        desc: "Mix de pescado y mariscos bañados en salsa de coco y toque de coco crujiente.",
        featured: true,
      },
      {
        id: "crepe-hindu",
        name: "Hindú",
        price: 25000,
        priceDisplay: "$25.000",
        desc: "Pollo al curry estilo hindú con maní, uvas pasas y chutney de mango.",
      },
      {
        id: "crepe-rosarito",
        name: "Rosarito",
        priceDisplay: "$25.000",
        desc: "Pollo o carne en salsa mexicana y chipotle, queso rallado, lechuga, crema agria, ají, pico de gallo y arcos de aguacate.",
        variants: [
          { label: "Pollo", price: 25000 },
          { label: "Carne", price: 25000 },
        ],
      },
      {
        id: "crepe-pollo-pesto",
        name: "Pollo al Pesto Cremoso",
        price: 25000,
        priceDisplay: "$25.000",
        desc: "Pollo en salsa cremosa de pesto.",
      },
      {
        id: "crepe-pollo-champinon",
        name: "Pollo Champiñón",
        price: 25000,
        priceDisplay: "$25.000",
        desc: "Trozos de pollo y champiñones en su salsa.",
      },
      {
        id: "crepe-stroganoff",
        name: "Stroganoff",
        price: 28000,
        priceDisplay: "$28.000",
        desc: "Julianas de lomo y champiñones en su salsa.",
      },
    ],
  },
  {
    id: "sanduches",
    title: "Sánduches",
    group: "sal",
    note: "Tostados con salsa de ajo y acompañados de papitas. Pensados para enamorar.",
    items: [
      {
        id: "sanduche-cumbia",
        name: "Cumbia",
        price: 25000,
        priceDisplay: "$25.000",
        desc: "Carne desmechada, hogao casero, maduro, chorizo, maíz tierno y nuestra salsa especial. ¡Puro sabor colombiano que pone a bailar!",
        featured: true,
      },
      {
        id: "sanduche-especial",
        name: "Especial",
        price: 25000,
        priceDisplay: "$25.000",
        desc: "Jamón de cerdo, salami, pepperoni, doble queso (cheddar y mozzarella), lechuga, tomate y salsa para una explosión de sabor en cada bocado.",
      },
      {
        id: "sanduche-ropa-vieja",
        name: "Ropa Vieja",
        price: 25000,
        priceDisplay: "$25.000",
        desc: "Carne desmechada en su punto, queso fundido, lechuga y tomate fresco con nuestra salsa de ajo. ¡Clásico, sabroso e inolvidable!",
      },
      {
        id: "sanduche-costillitas",
        name: "Costillitas",
        price: 25000,
        priceDisplay: "$25.000",
        desc: "Costillitas en salsa BBQ, queso derretido y lechuga fresca. Dulce, ahumado y simplemente irresistible.",
        featured: true,
      },
      {
        id: "sanduche-hawaiano",
        name: "Hawaiano",
        price: 25000,
        priceDisplay: "$25.000",
        desc: "Jamón de cerdo, pollo desmechado, piña caramelizada, queso fundido y salsa de ajo. ¡Dulce, jugoso y tropical!",
      },
      {
        id: "sanduche-al-pastor",
        name: "Al Pastor",
        price: 25000,
        priceDisplay: "$25.000",
        desc: "Cerdo desmechado al estilo pastor, lechuga, hogao, piña asada y pico de gallo. ¡Un viaje de sabor a México!",
      },
      {
        id: "sanduche-pollo",
        name: "Pollo",
        price: 20000,
        priceDisplay: "$20.000",
        desc: "Pollo desmechado jugoso, queso derretido, tomate fresco y lechuga crujiente con un toque de nuestra salsa de ajo.",
      },
      {
        id: "sanduche-veggie",
        name: "Veggie",
        price: 20000,
        priceDisplay: "$20.000",
        desc: "Champiñones salteados, queso, maíz tierno, lechuga, tomate, cebolla, pimentón y aguacate con nuestra salsa de ajo.",
      },
    ],
  },

  // ================= DULCES & POSTRES =================
  {
    id: "waffles",
    title: "Waffles",
    group: "dulce",
    note: "Preparados al momento con ingredientes tradicionales y toppings irresistibles.",
    items: [
      {
        id: "waffle-dejavu",
        name: "Déjà Vu",
        price: 15000,
        priceDisplay: "$15.000",
        desc: "El equilibrio perfecto entre lo nuestro y lo irresistible. Waffle con dulce de moras, arequipe, mix de quesos, helado de vainilla y crema chantilly.",
        featured: true,
      },
      {
        id: "waffle-orgullo-veleno",
        name: "Orgullo Veleño",
        price: 15000,
        priceDisplay: "$15.000",
        desc: "Nuestra tierra, en cada bocado. Waffle de maíz con mezcla de quesos, cubierto con deliciosa jalea de guayaba, helado de vainilla y crema chantilly.",
        featured: true,
      },
      {
        id: "waffle-pasion-arequipe",
        name: "Pasión de Arequipe",
        price: 15000,
        priceDisplay: "$15.000",
        desc: "Para los verdaderos amantes del arequipe. Waffle con salsa de arequipe, helado de vainilla y mix de quesos, coronado con crema chantilly.",
      },
      {
        id: "waffle-alma-velena",
        name: "Alma Veleña",
        price: 12000,
        priceDisplay: "$12.000",
        desc: "Tradición que se siente, dulzura que enamora. Waffle de pan de yuca con trozos de bocadillo, queso crema y jalea de guayaba.",
      },
      {
        id: "waffle-frutos-bosque",
        name: "Frutos del Bosque",
        price: 15000,
        priceDisplay: "$15.000",
        desc: "Fresco, frutal y simplemente espectacular. Waffle con moras, fresas, arándanos y cerezas, helado de vainilla y salsa de frutos del bosque.",
      },
    ],
  },
  {
    id: "crepes-dulces",
    title: "Crepes Dulces",
    group: "dulce",
    note: "Dulces que enamoran. Crepes artesanales preparados al instante.",
    items: [
      {
        id: "crepe-dulce-tentacion",
        name: "Tentación",
        price: 15000,
        priceDisplay: "$15.000",
        desc: "Un clásico que nunca falla. Banano fresco sobre un crepe artesanal, acompañado de helado de arequipe, crema chantilly y nueces tostadas.",
      },
      {
        id: "crepe-dulce-mont-blanc",
        name: "Mont Blanc",
        price: 15000,
        priceDisplay: "$15.000",
        desc: "Suave, elegante e irresistible. Delicado crepe relleno y bañado con chocolate blanco, coronado con helado de vainilla, fresas frescas y crema chantilly.",
        featured: true,
      },
      {
        id: "crepe-dulce-pasion-chocolate",
        name: "Pasión de Chocolate",
        price: 15000,
        priceDisplay: "$15.000",
        desc: "Para los verdaderos amantes del chocolate. Crepe artesanal con chocolate caliente, fresas y banano, helado de chocolate, crema chantilly y salsa de chocolate caliente.",
      },
    ],
  },
  {
    id: "milhojas",
    title: "Milhojas de la Villa",
    group: "dulce",
    note: "Capas crujientes de hojaldre artesanal rellenas al momento.",
    items: [
      {
        id: "milhoja-arequipe",
        name: "Milhoja de Arequipe",
        price: 12000,
        priceDisplay: "$12.000",
        desc: "Crujientes capas de hojaldre rellenas con abundante arequipe y crema batida. Dulce tradición en cada bocado.",
      },
      {
        id: "milhoja-frutos-bosque",
        name: "Milhoja de Frutos del Bosque",
        price: 15000,
        priceDisplay: "$15.000",
        desc: "Capas de hojaldre artesanal rellenas con crema batida y cubiertas con salsa de frutos del bosque. Fresas, moras y arándanos que despiertan los sentidos.",
      },
      {
        id: "milhoja-chocolate",
        name: "Milhoja de Chocolate",
        price: 12000,
        priceDisplay: "$12.000",
        desc: "Crujiente hojaldre relleno con crema batida y chocolate. El placer perfecto para los amantes del cacao.",
      },
      {
        id: "milhoja-dejavu",
        name: "Milhoja Déjà Vu",
        price: 15000,
        priceDisplay: "$15.000",
        desc: "Delicadas capas de hojaldre con crema de queso y crema batida, bañadas con deliciosa jalea.",
        featured: true,
      },
      {
        id: "milhoja-limon",
        name: "Milhoja de Limón (Nueva)",
        price: 12000,
        priceDisplay: "$12.000",
        desc: "Capas de hojaldre rellenas de crema batida y curd de limón, bañadas con arequipe. Fresca, cítrica y cremosa.",
        featured: true,
      },
    ],
  },
  {
    id: "fondue-y-merengon",
    title: "Fondue & Merengón",
    group: "dulce",
    note: "Postres especiales para compartir o disfrutar sin prisa.",
    items: [
      {
        id: "fondue-compartir",
        name: "Fondue para Compartir",
        price: 30000,
        priceDisplay: "$30.000",
        desc: "Una mezcla deliciosa entre fresa, banano, melocotones, brownie, barquillos, helado de vainilla, arequipe, chocolate, masmelos y chocolate caliente.",
        featured: true,
      },
      {
        id: "merengon",
        name: "Merengón",
        price: 15000,
        priceDisplay: "$15.000",
        desc: "Un clásico que siempre enamora. Crocante por fuera, suave por dentro. Delicioso merengón con crema batida, fresas, arándanos, moras y salsa de frutos del bosque.",
      },
    ],
  },

  // ================= CAFÉ, GRANIZADOS & BAR =================
  {
    id: "bebidas-calientes",
    title: "Bebidas Calientes & Café",
    group: "bebidas",
    note: "Para momentos que se disfrutan. Endulza tu bebida con un toque de chantilly por solo $2.000.",
    items: [
      { id: "cafe-tinto", name: "Tinto", price: 3000, priceDisplay: "$3.000" },
      { id: "cafe-espresso", name: "Espresso", price: 3000, priceDisplay: "$3.000" },
      {
        id: "cafe-tinto-campesino",
        name: "Tinto Campesino",
        price: 3500,
        priceDisplay: "$3.500",
        desc: "Con panela y el toque justo de clavos y canela.",
      },
      { id: "cafe-latte", name: "Latte", price: 4000, priceDisplay: "$4.000" },
      {
        id: "cafe-latte-sabores",
        name: "Latte de Sabores",
        price: 5000,
        priceDisplay: "$5.000",
        desc: "Sabores disponibles: macadamia, amaretto, baileys, caramelo, chocolate, chai o vainilla.",
      },
      { id: "cafe-capuccino", name: "Capuccino", price: 6000, priceDisplay: "$6.000" },
      {
        id: "cafe-capuccino-sabores",
        name: "Capuccino de Sabores",
        price: 7000,
        priceDisplay: "$7.000",
        desc: "Sabores disponibles: macadamia, amaretto, baileys, caramelo, chocolate, chai o vainilla.",
        featured: true,
      },
      {
        id: "cafe-bombon",
        name: "Café Bombón",
        price: 5000,
        priceDisplay: "$5.000",
        desc: "Café espresso con leche condensada, suave, dulce y cremoso.",
      },
      {
        id: "cafe-vienes",
        name: "Café Vienés",
        price: 6000,
        priceDisplay: "$6.000",
        desc: "Café espresso con crema batida y un toque de chocolate.",
      },
      { id: "te-chai-latte", name: "Té Chai Latte", price: 5000, priceDisplay: "$5.000" },
      { id: "te-chai-latte-helado", name: "Té Chai Latte Helado", price: 6000, priceDisplay: "$6.000" },
      { id: "aromatica-hierbas", name: "Aromática de Hierbas", price: 2500, priceDisplay: "$2.500" },
      {
        id: "aromatica-frutos",
        name: "Aromática de Frutos",
        priceDisplay: "$5.000 – $6.000",
        desc: "Infusión frutal caliente en tu variedad favorita.",
        variants: [
          { label: "Frutos Rojos", price: 5000 },
          { label: "Frutos Amarillos", price: 5000 },
          { label: "Tropical", price: 6000 },
        ],
      },
      { id: "chocolate-tradicional", name: "Chocolate Tradicional", price: 5000, priceDisplay: "$5.000" },
      { id: "chocolate-masmelos", name: "Chocolate con Masmelos", price: 7000, priceDisplay: "$7.000" },
      {
        id: "adicion-chantilly",
        name: "Adición de Crema Chantilly",
        price: 2000,
        priceDisplay: "$2.000",
        desc: "Endulza cualquiera de tus bebidas calientes con un toque de chantilly.",
      },
    ],
  },
  {
    id: "granizados",
    title: "Granizados",
    group: "bebidas",
    note: "Con y sin alcohol. Todos nuestros granizados incluyen mix de gomitas y perlas explosivas.",
    items: [
      {
        id: "granizado-maracuya",
        name: "Granizado de Maracuyá",
        priceDisplay: "$12.000 / $16.000",
        desc: "Incluye mix de gomitas y perlas explosivas.",
        variants: [
          { label: "Solo", price: 12000 },
          { label: "Con Licor", price: 16000 },
        ],
      },
      {
        id: "granizado-cereza",
        name: "Granizado de Cereza",
        priceDisplay: "$12.000 / $16.000",
        desc: "Incluye mix de gomitas y perlas explosivas.",
        variants: [
          { label: "Solo", price: 12000 },
          { label: "Con Licor", price: 16000 },
        ],
      },
      {
        id: "granizado-sandia",
        name: "Granizado de Sandía",
        priceDisplay: "$12.000 / $16.000",
        desc: "Incluye mix de gomitas y perlas explosivas.",
        variants: [
          { label: "Solo", price: 12000 },
          { label: "Con Licor", price: 16000 },
        ],
      },
      {
        id: "granizado-mango-biche",
        name: "Granizado de Mango Biche",
        priceDisplay: "$12.000 / $16.000",
        desc: "Incluye mix de gomitas y perlas explosivas.",
        variants: [
          { label: "Solo", price: 12000 },
          { label: "Con Licor", price: 16000 },
        ],
      },
      {
        id: "granizado-limon",
        name: "Granizado de Limón",
        priceDisplay: "$12.000 / $16.000",
        desc: "Incluye mix de gomitas y perlas explosivas.",
        variants: [
          { label: "Solo", price: 12000 },
          { label: "Con Licor", price: 16000 },
        ],
      },
      {
        id: "granizado-lulo",
        name: "Granizado de Lulo",
        priceDisplay: "$12.000 / $16.000",
        desc: "Incluye mix de gomitas y perlas explosivas.",
        variants: [
          { label: "Solo", price: 12000 },
          { label: "Con Licor", price: 16000 },
        ],
      },
      {
        id: "granizado-dejavu",
        name: "Granizado Déjà Vu",
        price: 25000,
        priceDisplay: "$25.000",
        desc: "El sabor que elijas con un shot de ron, whisky, ginebra, aguardiente o vodka. Incluye mix de gomitas y perlas explosivas.",
        featured: true,
      },
      {
        id: "pecera-dejavu",
        name: "Pecera Déjà Vu",
        price: 55000,
        priceDisplay: "$55.000",
        desc: "Para compartir. El sabor que prefieras con shots de ron, whisky, ginebra, aguardiente o vodka. Incluye gomitas y perlas explosivas.",
        featured: true,
      },
    ],
  },
  {
    id: "micheladas",
    title: "Micheladas & Cervezas",
    group: "bebidas",
    note: "Frescas, divertidas y llenas de sabor.",
    items: [
      {
        id: "michelada-tradicional",
        name: "Michelada Tradicional",
        price: 10000,
        priceDisplay: "$10.000",
        desc: "Con limón y sal. La clásica que nunca falla, refrescante y perfecta.",
      },
      {
        id: "michelada-sabores",
        name: "Micheladas de Sabores",
        priceDisplay: "$15.000",
        desc: "Escoge el borde (dulce, salado o picante). Lleva perlas explosivas y trozos de fruta para una experiencia única.",
        featured: true,
        variants: [
          { label: "Cereza", price: 15000 },
          { label: "Frutos Rojos", price: 15000 },
          { label: "Maracumango", price: 15000 },
          { label: "Lulo", price: 15000 },
        ],
      },
      {
        id: "gomichela",
        name: "Gomichela",
        price: 15000,
        priceDisplay: "$15.000",
        desc: "Deliciosa michelada con sabor a frutos rojos, mix de gomitas y perlas explosivas.",
        featured: true,
      },
      {
        id: "cerveza-envenenada",
        name: "Cerveza Envenenada",
        price: 18000,
        priceDisplay: "$18.000",
        desc: "Con limón, shot de tu licor favorito (tequila, vodka, aguardiente, ron o ginebra), sabor a elección y mix de gomitas.",
      },
      { id: "cerveza-coronita", name: "Coronita", price: 6000, priceDisplay: "$6.000" },
      { id: "cerveza-corona", name: "Corona", price: 9000, priceDisplay: "$9.000" },
      { id: "cerveza-club-colombia", name: "Club Colombia", price: 6000, priceDisplay: "$6.000" },
    ],
  },
  {
    id: "cocteles",
    title: "Cócteles",
    group: "bebidas",
    note: "Coctelería clásica y de la casa para disfrutar tus noches en Vélez.",
    items: [
      { id: "coctel-mojito-tradicional", name: "Mojito Tradicional", price: 16000, priceDisplay: "$16.000", featured: true },
      { id: "coctel-mojito-maracuya", name: "Mojito Maracuyá", price: 16000, priceDisplay: "$16.000" },
      { id: "coctel-daiquiri", name: "Daiquiri", price: 16000, priceDisplay: "$16.000" },
      { id: "coctel-margarita", name: "Margarita", price: 18000, priceDisplay: "$18.000" },
      { id: "coctel-tequila-sunrise", name: "Tequila Sunrise", price: 18000, priceDisplay: "$18.000" },
      { id: "coctel-cosmopolitan", name: "Cosmopolitan", price: 18000, priceDisplay: "$18.000" },
      { id: "coctel-martini", name: "Martini", price: 18000, priceDisplay: "$18.000" },
      { id: "coctel-pina-colada", name: "Piña Colada", price: 20000, priceDisplay: "$20.000", featured: true },
      { id: "coctel-coco-cherry", name: "Coco Cherry", price: 20000, priceDisplay: "$20.000" },
      { id: "coctel-coco-loco", name: "Coco Loco", price: 20000, priceDisplay: "$20.000" },
      { id: "coctel-sex-on-the-beach", name: "Sex on the Beach", price: 20000, priceDisplay: "$20.000" },
      { id: "coctel-gin-tonic", name: "Gin Tonic", price: 20000, priceDisplay: "$20.000" },
      { id: "coctel-sangria", name: "Sangría", price: 20000, priceDisplay: "$20.000" },
    ],
  },
];
