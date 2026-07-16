import React from "react";
import { 
  collection, 
  onSnapshot, 
  doc, 
  getDoc,
  setDoc,
  query,
  limit,
  getDocs
} from "firebase/firestore";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  onAuthStateChanged, 
  signOut 
} from "firebase/auth";
import { auth, db, handleFirestoreError, OperationType } from "./firebase";
import { Product, Order, Coupon, StoreSettings, SocialLinks, CartItem } from "./types";
import { seedDatabase } from "./utils/seed";

// Component imports
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import ProductDetailsModal from "./components/ProductDetailsModal";
import CartModal from "./components/CartModal";
import CheckoutModal from "./components/CheckoutModal";
import AboutUs from "./components/AboutUs";
import HistoryOya from "./components/HistoryOya";
import Contact from "./components/Contact";
import SplashIntro from "./components/SplashIntro";

// Admin Panel Component imports
import AdminLayout from "./components/AdminLayout";
import AdminDashboard from "./components/AdminDashboard";
import AdminProducts from "./components/AdminProducts";
import AdminCoupons from "./components/AdminCoupons";
import AdminOrders from "./components/AdminOrders";
import AdminPDV from "./components/AdminPDV";
import AdminSettings from "./components/AdminSettings";

// Icons
import { Search, ShoppingBag, Eye, ShieldCheck, Heart, Sparkles, Filter, X } from "lucide-react";

export default function App() {
  // Navigation & UI States
  const [showSplash, setShowSplash] = React.useState(true);
  const [activePage, setActivePage] = React.useState<string>("home");
  const [activeAdminTab, setActiveAdminTab] = React.useState<string>("dashboard");
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = React.useState(false);
  
  // Detail Modals
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null);
  const [selectedOrderForModal, setSelectedOrderForModal] = React.useState<Order | null>(null);

  // Real-time Database Collections
  const [products, setProducts] = React.useState<Product[]>([]);
  const [orders, setOrders] = React.useState<Order[]>([]);
  const [coupons, setCoupons] = React.useState<Coupon[]>([]);
  const [storeSettings, setStoreSettings] = React.useState<StoreSettings | null>(null);
  const [socialLinks, setSocialLinks] = React.useState<SocialLinks | null>(null);

  // Shopping Cart State
  const [cart, setCart] = React.useState<CartItem[]>([]);

  // Active Checkout state
  const [activeCheckoutDetails, setActiveCheckoutDetails] = React.useState<{
    customerName: string;
    customerPhone: string;
    customerAddress: string;
    customerCep: string;
    customerCity: string;
    customerState: string;
    subtotal: number;
    shippingFee: number;
    discount: number;
    total: number;
    couponCode: string | null;
  } | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = React.useState(false);

  // Authentication State
  const [isAdminLoggedIn, setIsAdminLoggedIn] = React.useState(false);
  const [authError, setAuthError] = React.useState("");
  const [loginEmail, setLoginEmail] = React.useState("admin@x.com");
  const [loginPassword, setLoginPassword] = React.useState("encantos4321");

  // Filter/Search states on store vitrine
  const [storeSearch, setStoreSearch] = React.useState("");
  const [storeCategory, setStoreCategory] = React.useState("Todas");

  // Initial load to provision the administrator in Firebase Auth
  React.useEffect(() => {
    async function init() {
      // 1. Auto-provision the default administrator in Firebase Auth for easy sign-in
      try {
        await createUserWithEmailAndPassword(auth, "admin@x.com", "encantos4321");
        console.log("Admin account provisioned successfully!");
      } catch (err: any) {
        // If email-already-in-use, that's completely normal, skip
        if (err.code !== "auth/email-already-in-use") {
          console.error("Error auto-creating admin: ", err);
        }
      }
    }
    init();

    // 2. Sync Authentication state
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      if (user && user.email === "admin@x.com") {
        setIsAdminLoggedIn(true);
      } else {
        setIsAdminLoggedIn(false);
      }
    });

    // 3. Real-time Listeners for public database collections (Products, Coupons, Settings, Social)
    const unsubProducts = onSnapshot(
      collection(db, "products"), 
      (snap) => {
        const prods: Product[] = [];
        snap.forEach((doc) => {
          prods.push({ id: doc.id, ...doc.data() } as Product);
        });
        setProducts(prods);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, "products");
      }
    );

    const unsubCoupons = onSnapshot(
      collection(db, "coupons"), 
      (snap) => {
        const coups: Coupon[] = [];
        snap.forEach((doc) => {
          coups.push({ id: doc.id, ...doc.data() } as Coupon);
        });
        setCoupons(coups);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, "coupons");
      }
    );

    const unsubSettings = onSnapshot(
      doc(db, "settings", "store_config"), 
      (docSnap) => {
        if (docSnap.exists()) {
          setStoreSettings(docSnap.data() as StoreSettings);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, "settings/store_config");
      }
    );

    const unsubSocial = onSnapshot(
      doc(db, "socialLinks", "config"), 
      (docSnap) => {
        if (docSnap.exists()) {
          setSocialLinks(docSnap.data() as SocialLinks);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, "socialLinks/config");
      }
    );

    // Load persistent cart
    const savedCart = localStorage.getItem("encantos_oya_cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error(e);
      }
    }

    return () => {
      unsubAuth();
      unsubProducts();
      unsubCoupons();
      unsubSettings();
      unsubSocial();
    };
  }, []);

  // 4. Seeding and Admin-only Orders listener (only executed when authenticated as Admin)
  React.useEffect(() => {
    if (!isAdminLoggedIn) {
      setOrders([]);
      return;
    }

    // Trigger seeding of database with default products and config once logged in as Admin
    seedDatabase().catch((err) => {
      console.error("Seeding execution failed:", err);
    });

    // Start listening to orders securely as Admin
    const unsubOrders = onSnapshot(
      collection(db, "orders"),
      (snap) => {
        const ords: Order[] = [];
        snap.forEach((doc) => {
          ords.push({ id: doc.id, ...doc.data() } as Order);
        });
        setOrders(ords);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, "orders");
      }
    );

    return () => {
      unsubOrders();
    };
  }, [isAdminLoggedIn]);

  // Save cart to storage
  React.useEffect(() => {
    localStorage.setItem("encantos_oya_cart", JSON.stringify(cart));
  }, [cart]);

  // Fallback defaults
  const currentSettings: StoreSettings = storeSettings || {
    whatsapp: "11914966291",
    email: "useencantosdeoya@gmail.com",
    aboutText: "A Encantos de Oyá nasceu do amor, do respeito e da profunda devoção às religiões de matriz africana, à Umbanda e ao Candomblé.",
    historyText: "Oyá, também conhecida como Iansã, é a senhora dos ventos, das tempestades e dos raios. Ela representa a força transformadora da natureza.",
    shippingBaseSP: 15.00,
    shippingBaseOthers: 25.00
  };

  // Cart Functions
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    if (product.stock <= 0) {
      alert("Desculpe, este produto está temporariamente indisponível no estoque.");
      return;
    }

    const existingIndex = cart.findIndex((item) => item.product.id === product.id);
    if (existingIndex > -1) {
      const currentQty = cart[existingIndex].quantity;
      if (currentQty + quantity > product.stock) {
        alert(`Limite de estoque atingido! Só há ${product.stock} un. disponíveis.`);
        return;
      }
      const updated = [...cart];
      updated[existingIndex].quantity += quantity;
      setCart(updated);
    } else {
      setCart([...cart, { product, quantity }]);
    }
    alert(`"${product.name}" adicionado ao carrinho!`);
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    const updated = cart.map((item) => {
      if (item.product.id === productId) {
        if (quantity > item.product.stock) return item;
        return { ...item, quantity };
      }
      return item;
    });
    setCart(updated);
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
    localStorage.removeItem("encantos_oya_cart");
  };

  // Auth Operations
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      await signInWithEmailAndPassword(auth, loginEmail, loginPassword);
      setIsAdminLoginOpen(false);
      setIsAdminLoggedIn(true);
      setActivePage("admin");
    } catch (err: any) {
      console.error(err);
      setAuthError("Credenciais inválidas ou erro no servidor. Verifique e tente novamente.");
    }
  };

  const handleAdminLogout = async () => {
    try {
      await signOut(auth);
      setIsAdminLoggedIn(false);
      setActivePage("home");
    } catch (err) {
      console.error(err);
    }
  };

  const handleProceedToCheckout = (details: typeof activeCheckoutDetails) => {
    setActiveCheckoutDetails(details);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Filter products for store
  const storeCategories = [
    "Todas",
    "Guias e Fios",
    "Imagens e Esculturas",
    "Moda Afro",
    "Acessórios e Joias",
    "Cosmética e Aromas",
    "Banhos e Ervas",
    "Artigos de Altar"
  ];

  const filteredStoreProducts = products.filter((prod) => {
    const matchesSearch = prod.name.toLowerCase().includes(storeSearch.toLowerCase()) || 
                          prod.description.toLowerCase().includes(storeSearch.toLowerCase()) || 
                          (prod.tags && prod.tags.some(t => t.toLowerCase().includes(storeSearch.toLowerCase())));
    const matchesCategory = storeCategory === "Todas" || prod.category === storeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col min-h-screen bg-brand-beige">
      {showSplash && <SplashIntro onComplete={() => setShowSplash(false)} />}
      
      {/* Header Navigation bar */}
      <Header
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={(page) => {
          setActivePage(page);
          window.scrollTo(0, 0);
        }}
        activePage={activePage}
        onOpenAdminLogin={() => setIsAdminLoginOpen(true)}
        isAdminLoggedIn={isAdminLoggedIn}
        onAdminLogout={handleAdminLogout}
      />

      {/* Main Body Stage */}
      <main className="flex-grow">
        {activePage === "home" && (
          /* ================== HOME PAGE ================== */
          <div className="space-y-16 pb-16">
            <Hero 
              onExplore={() => {
                setActivePage("store");
                window.scrollTo(0, 0);
              }} 
              onNavigate={(page) => {
                setActivePage(page);
                window.scrollTo(0, 0);
              }}
            />

            {/* Quick Categories Selection Bar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center space-y-2 mb-10">
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-gold">Categorias Nobres</span>
                <h3 className="font-serif text-3xl text-brand-dark">O Sopro dos Nossos Artigos</h3>
                <div className="editorial-divider max-w-xs mx-auto mt-3" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {storeCategories.slice(1).map((cat) => (
                  <div
                    key={cat}
                    onClick={() => {
                      setStoreCategory(cat);
                      setActivePage("store");
                      window.scrollTo(0, 0);
                    }}
                    className="editorial-card p-6 text-center cursor-pointer space-y-3 group"
                  >
                    <div className="w-9 h-9 border border-brand-gold/30 text-brand-gold flex items-center justify-center mx-auto group-hover:bg-brand-red group-hover:text-brand-beige group-hover:border-brand-red transition-all duration-300">
                      <Sparkles className="w-4 h-4 stroke-[1.5]" />
                    </div>
                    <span className="block font-serif text-xs font-medium text-brand-dark group-hover:text-brand-red transition-colors">
                      {cat}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Products Stage */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row justify-between items-baseline gap-4 mb-10 border-b border-brand-gold/20 pb-4">
                <div className="text-left space-y-1">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-gold">Seleção Exclusiva</span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-brand-dark">Artigos em Destaque</h3>
                </div>
                <button
                  onClick={() => {
                    setStoreCategory("Todas");
                    setActivePage("store");
                    window.scrollTo(0, 0);
                  }}
                  className="text-[10px] uppercase tracking-[0.15em] font-bold text-brand-red hover:text-brand-dark hover:underline transition-colors"
                >
                  Ver todos os artigos →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.slice(0, 4).map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    onAddToCart={(p) => handleAddToCart(p, 1)}
                    onViewDetails={(p) => setSelectedProduct(p)}
                  />
                ))}
              </div>
            </div>

            {/* Spiritual Quote / Presentation Section */}
            <div className="bg-brand-dark text-brand-beige py-20 border-t border-b border-brand-gold/25 relative overflow-hidden">
              <div className="absolute top-1/2 left-10 w-60 h-60 bg-brand-red/5 rounded-full blur-3xl" />
              <div className="max-w-4xl mx-auto text-center px-4 space-y-6 relative">
                <div className="w-12 h-12 rounded-full border border-brand-gold/30 flex items-center justify-center mx-auto">
                  <Heart className="w-4 h-4 text-brand-gold animate-pulse" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl italic text-brand-beige font-light leading-relaxed max-w-3xl mx-auto">
                  "Que o vento forte de Iansã varra as tristezas, as negatividades e traga tempestades de fartura, saúde e axé para sua caminhada."
                </h3>
                <div className="editorial-divider max-w-xs mx-auto" />
                <p className="text-[9px] uppercase tracking-[0.25em] text-brand-gold font-bold">
                  — Equipe Encantos de Oyá
                </p>
              </div>
            </div>

          </div>
        )}

        {activePage === "store" && (
          /* ================== STORE VITRINE PAGE ================== */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 text-xs font-sans">
            
            {/* Header info */}
            <div className="text-center space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-brand-gold">Nossa Vitrine de Axé</span>
              <h2 className="font-serif text-3xl font-medium text-brand-dark">Produtos e Artigos <span className="text-luxury-gold">Espirituais</span></h2>
              <p className="text-xs text-brand-dark/65 max-w-xl mx-auto mt-1 font-light">
                Explore nosso catálogo completo. Confeccionamos artigos artesanais sob medida para respeitar sua coroa e suas entidades protetoras.
              </p>
              <div className="editorial-divider max-w-xs mx-auto mt-4" />
            </div>

            {/* Store Filtering Controls */}
            <div className="border border-brand-gold/20 p-6 bg-white rounded-lg shadow-sm flex flex-col lg:flex-row gap-6 items-center">
              
              {/* Search bar */}
              <div className="relative w-full lg:max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-dark/40 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Pesquisar por guias, esculturas, turbantes, ervas..."
                  value={storeSearch}
                  onChange={(e) => setStoreSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-brand-gold/30 focus:border-brand-red focus:ring-1 focus:ring-brand-red bg-brand-beige/10 font-medium placeholder-brand-dark/40 text-xs rounded-md focus:outline-none transition-all duration-300"
                />
              </div>

              {/* Category buttons tab scroll or layout */}
              <div className="flex flex-wrap gap-2 justify-center lg:justify-end flex-grow">
                {storeCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setStoreCategory(cat)}
                    className={`px-4 py-2 border text-[10px] font-bold tracking-wider uppercase transition-all duration-300 rounded-md ${
                      storeCategory === cat
                        ? "bg-brand-red text-white border-brand-red shadow-md"
                        : "bg-transparent text-brand-dark border-brand-gold/30 hover:border-brand-gold"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

            </div>

            {/* Vitrine product card grids */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredStoreProducts.length === 0 ? (
                <div className="col-span-full border border-brand-gold/15 bg-brand-beige p-16 text-center text-brand-dark/50 font-sans text-sm">
                  Nenhum artigo sagrado encontrado com estes critérios.
                </div>
              ) : (
                filteredStoreProducts.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    onAddToCart={(p) => handleAddToCart(p, 1)}
                    onViewDetails={(p) => setSelectedProduct(p)}
                  />
                ))
              )}
            </div>

          </div>
        )}

        {activePage === "about" && (
          /* ================== ABOUT US PAGE ================== */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AboutUs settings={currentSettings} />
          </div>
        )}

        {activePage === "history" && (
          /* ================== HISTORY PAGE ================== */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <HistoryOya settings={currentSettings} />
          </div>
        )}

        {activePage === "contact" && (
          /* ================== CONTACT PAGE ================== */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Contact settings={currentSettings} />
          </div>
        )}

        {activePage === "admin" && isAdminLoggedIn && (
          /* ================== ADMIN AREA PANEL ================== */
          <AdminLayout
            activeTab={activeAdminTab}
            onChangeTab={(tab) => {
              setActiveAdminTab(tab);
              setSelectedOrderForModal(null);
            }}
            onLogout={handleAdminLogout}
          >
            {activeAdminTab === "dashboard" && (
              <AdminDashboard
                orders={orders}
                onNavigateToTab={(tab) => setActiveAdminTab(tab)}
                onViewOrder={(order) => setSelectedOrderForModal(order)}
              />
            )}
            
            {activeAdminTab === "products" && (
              <AdminProducts
                products={products}
                onRefresh={() => {}} // Snapshot updates state auto!
              />
            )}

            {activeAdminTab === "coupons" && (
              <AdminCoupons
                coupons={coupons}
                onRefresh={() => {}} // Snapshot updates state auto!
              />
            )}

            {activeAdminTab === "orders" && (
              <AdminOrders
                orders={orders}
                onRefresh={() => {}} // Snapshot updates state auto!
                selectedOrderForModal={selectedOrderForModal}
                onSetSelectedOrder={(ord) => setSelectedOrderForModal(ord)}
              />
            )}

            {activeAdminTab === "pdv" && (
              <AdminPDV
                products={products}
                onRefreshProducts={() => {}}
                onRefreshOrders={() => {}}
              />
            )}

            {activeAdminTab === "settings" && (
              <AdminSettings
                settings={storeSettings}
                socialLinks={socialLinks}
                onRefresh={() => {}}
              />
            )}
          </AdminLayout>
        )}
      </main>

      {/* Footer rendering */}
      {activePage !== "admin" && (
        <Footer onNavigate={setActivePage} settings={currentSettings} />
      )}

      {/* Shopping Cart Modal Component */}
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Checkout Modal Component */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onClearCart={handleClearCart}
        orderDetails={activeCheckoutDetails}
      />

      {/* Product Details Modal dialog */}
      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Admin Login Dialog Box */}
      {isAdminLoginOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/75 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl overflow-hidden max-w-sm w-full border border-brand-gold/20 shadow-2xl relative p-6 space-y-6">
            
            {/* Close */}
            <button
              onClick={() => setIsAdminLoginOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-brand-gold/10 text-brand-dark hover:text-brand-red transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Brand Logo inside dialog */}
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full border border-brand-gold bg-brand-red/10 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6 text-brand-red stroke-[1.5]" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-brand-dark text-lg">Acesso do Administrador</h3>
                <p className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Encantos de Oyá</p>
              </div>
            </div>

            {authError && (
              <div className="p-3 bg-brand-red/10 border border-brand-red/25 text-brand-red rounded-lg text-[11px] leading-relaxed">
                {authError}
              </div>
            )}

            <form onSubmit={handleAdminLogin} className="space-y-4 text-xs text-left">
              <div>
                <label className="block font-semibold text-brand-dark/75 mb-1">E-mail Administrativo</label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@x.com"
                  className="w-full px-4 py-2 rounded-lg border border-brand-gold/20 focus:border-brand-red text-sm"
                />
              </div>

              <div>
                <label className="block font-semibold text-brand-dark/75 mb-1">Senha Secreta</label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Sua senha"
                  className="w-full px-4 py-2 rounded-lg border border-brand-gold/20 focus:border-brand-red text-sm"
                />
              </div>

              {/* Direct credentials notice as requested */}
              <div className="bg-brand-beige/50 border border-brand-gold/10 rounded-lg p-2.5 text-[10px] text-brand-dark/70 space-y-0.5">
                <p className="font-bold text-brand-gold">Credenciais Padrão:</p>
                <p>E-mail: <span className="font-mono font-semibold text-brand-dark">admin@x.com</span></p>
                <p>Senha: <span className="font-mono font-semibold text-brand-dark">encantos4321</span></p>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-brand-red hover:bg-brand-red-deep text-white font-bold rounded-full uppercase tracking-wider shadow"
              >
                Autenticar Painel
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
