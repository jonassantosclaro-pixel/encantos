import { collection, getDocs, writeBatch, doc } from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "../firebase";
import { Product, Coupon, StoreSettings } from "../types";

const INITIAL_PRODUCTS: Omit<Product, "id">[] = [
  {
    name: "Guia Luxuosa de Iansã / Oyá",
    description: "Guia de miçangas de vidro importadas em tons de coral-vermelho e marrom cintilante, com pingente dourado esculpido em forma de espada (eruexim) e borboleta. Confeccionada com fio de nylon de alta resistência e firmada na força das matas e dos ventos.",
    price: 89.90,
    promoPrice: 79.90,
    images: ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600"],
    category: "Guias e Fios",
    tags: ["Umbanda", "Candomblé", "Guia", "Iansã", "Oyá"],
    stock: 12,
    createdAt: new Date().toISOString()
  },
  {
    name: "Escultura de Oyá em Resina Fina",
    description: "Estátua decorativa luxuosa de Oyá/Iansã, rica em detalhes, esculpida em resina de alta qualidade com acabamento em pintura bronzeada e detalhes em folha de ouro. Perfeita para altares, gongás ou decoração sofisticada de ambientes.",
    price: 249.90,
    promoPrice: null,
    images: ["https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&q=80&w=600"],
    category: "Imagens e Esculturas",
    tags: ["Escultura", "Imagem", "Decoração", "Iansã", "Altas"],
    stock: 5,
    createdAt: new Date().toISOString()
  },
  {
    name: "Turbante Afro Coroa de Oyá - Vermelho",
    description: "Turbante afro ajustável confeccionado em tecido jacquard premium adamascado, na cor vermelha profunda com detalhes em fio de lurex dourado. Caimento perfeito e toque sedoso para celebrar sua ancestralidade com estilo e realeza.",
    price: 119.00,
    promoPrice: 95.00,
    images: ["https://images.unsplash.com/photo-1566207274740-0f8cf6b7d5a5?auto=format&fit=crop&q=80&w=600"],
    category: "Moda Afro",
    tags: ["Moda", "Turbante", "Acessórios", "Ancestralidade"],
    stock: 8,
    createdAt: new Date().toISOString()
  },
  {
    name: "Brincos Leque de Iansã Folheados a Ouro",
    description: "Par de brincos elegantes em formato de leque vazado com mini borboletas pendentes, folheados a ouro 18k. Design contemporâneo e sofisticado que carrega a proteção e o brilho dourado dos ventos de Oyá.",
    price: 159.90,
    promoPrice: 139.90,
    images: ["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600"],
    category: "Acessórios e Joias",
    tags: ["Brinco", "Joia", "Folheado", "Ouro", "Acessório"],
    stock: 15,
    createdAt: new Date().toISOString()
  },
  {
    name: "Perfume Sagrado Ventos de Oyá",
    description: "Perfume alquímico artesanal consagrado, elaborado com óleos essenciais naturais de patchouli, canela e rosas vermelhas. Traz poder de atração, magnetismo pessoal, abre caminhos e afasta energias negativas.",
    price: 54.00,
    promoPrice: null,
    images: ["https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=600"],
    category: "Cosmética e Aromas",
    tags: ["Perfume", "Espiritual", "Aroma", "Atração", "Proteção"],
    stock: 20,
    createdAt: new Date().toISOString()
  },
  {
    name: "Kit de Ervas Sagradas Banho de Oyá",
    description: "Mistura selecionada de ervas secas para banho ritualístico (folha de bambu, espada de santa bárbara, quebra-demanda, alecrim e pétalas de calêndula). Ideal para limpeza espiritual profunda, recarga de axé e fortalecimento mental.",
    price: 28.00,
    promoPrice: 22.00,
    images: ["https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=600"],
    category: "Banhos e Ervas",
    tags: ["Banho", "Ervas", "Limpeza", "Axé", "Proteção"],
    stock: 30,
    createdAt: new Date().toISOString()
  },
  {
    name: "Abebê Decorativo Espelho de Oxum e Oyá",
    description: "Abebê de mão ornamentado, esculpido em metal com banho dourado de altíssimo brilho, decorado com pedrarias vermelhas e amarelas. Um amuleto de proteção e representação da beleza divina das divindades femininas.",
    price: 189.90,
    promoPrice: null,
    images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600"],
    category: "Artigos de Altar",
    tags: ["Abebe", "Espelho", "Altar", "Decoração", "Dourado"],
    stock: 4,
    createdAt: new Date().toISOString()
  },
  {
    name: "Incenso de Defumação Encantos de Oyá",
    description: "Incenso artesanal de resinas naturais (Mirra, Olíbano e Estoraque) aglutinadas com folhas de canela e alfazema. Queima lenta e defumação ativa para purificação energética de residências e comércios.",
    price: 19.90,
    promoPrice: 15.90,
    images: ["https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600"],
    category: "Cosmética e Aromas",
    tags: ["Incenso", "Defumação", "Limpeza", "Espiritual"],
    stock: 50,
    createdAt: new Date().toISOString()
  }
];

const INITIAL_COUPONS: Coupon[] = [
  {
    id: "oya10",
    code: "OYA10",
    type: "percentage",
    value: 10,
    minPurchase: 50,
    isActive: true
  },
  {
    id: "bemvindo20",
    code: "BEMVINDO20",
    type: "fixed",
    value: 20,
    minPurchase: 100,
    isActive: true
  },
  {
    id: "axefrete",
    code: "AXEFRETE",
    type: "percentage",
    value: 100, // Representa frete grátis se tratado como tal, ou 100% de desconto no frete
    minPurchase: 150,
    isActive: true
  }
];

const DEFAULT_SETTINGS: StoreSettings = {
  whatsapp: "11914966291",
  email: "useencantosdeoya@gmail.com",
  aboutText: "A Encantos de Oyá nasceu do amor, do respeito e da profunda devoção às religiões de matriz africana, à Umbanda e ao Candomblé. Fundada com o propósito de conectar corações ao sagrado, nossa loja oferece artigos religiosos de alta qualidade, moda afro elegante, acessórios cheios de axé e itens cuidadosamente selecionados para rituais e proteção espiritual. Cada produto em nossa loja é tratado com respeito e carinho, pois sabemos que eles carregam fé, devoção e a força dos orixás e guias espirituais. Nosso compromisso é levar beleza, respeito e axé para sua caminhada espiritual.",
  historyText: "Oyá, também conhecida como Iansã, é a senhora dos ventos, das tempestades e dos raios. Ela representa a força transformadora da natureza, a determinação, a paixão e a coragem inabalável. Inspirados por sua garra e pelo vento que varre as negatividades e traz a renovação, criamos a Encantos de Oyá. Sob a inspiração divina desse orixá guerreiro, buscamos oferecer encantamentos em forma de produtos, transformando vidas e lares com energia positiva, beleza e espiritualidade. Somos guiados pelo sopro de Oyá, que nos impulsiona a propagar a cultura e a fé afro-brasileira com orgulho, brilho e excelência.",
  shippingBaseSP: 15.00,
  shippingBaseOthers: 25.00
};

export async function seedDatabase() {
  try {
    const productsSnapshot = await getDocs(collection(db, "products"));
    if (!productsSnapshot.empty) {
      console.log("Database already seeded with products.");
      return;
    }

    console.log("Seeding database...");
    const batch = writeBatch(db);

    // 1. Seed Products
    INITIAL_PRODUCTS.forEach((prod) => {
      const newDocRef = doc(collection(db, "products"));
      batch.set(newDocRef, prod);
    });

    // 2. Seed Coupons
    INITIAL_COUPONS.forEach((coupon) => {
      const couponRef = doc(db, "coupons", coupon.id);
      batch.set(couponRef, coupon);
    });

    // 3. Seed Settings
    const settingsRef = doc(db, "settings", "store_config");
    batch.set(settingsRef, DEFAULT_SETTINGS);

    // 4. Seed Social Links
    const socialRef = doc(db, "socialLinks", "config");
    batch.set(socialRef, {
      instagram: "https://instagram.com/useencantosdeoya",
      facebook: "https://facebook.com/useencantosdeoya",
      tiktok: "https://tiktok.com/@useencantosdeoya"
    });

    await batch.commit();
    console.log("Database successfully seeded!");
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, "products/coupons/settings/socialLinks");
  }
}
