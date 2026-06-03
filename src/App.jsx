import React, { useMemo, useState, useEffect } from "react";
import {
  ArrowRight,
  Banknote,
  Camera,
  Check,
  CreditCard,
  Heart,
  Menu,
  MessageCircle,
  Ruler,
  ShoppingBag,
  Truck,
  X,
  Plus,
  Minus,
  Trash2,
  ChevronRight,
  Info,
} from "lucide-react";
import logo from "./assets/logo.png";
import banner2 from "./assets/banner2.png";
import img1 from "./assets/img1.png";
import img2 from "./assets/img2.png";
import img3 from "./assets/img3.png";
import img4 from "./assets/img4.png";
import image from "./assets/image.png";
import grafica2 from "./assets/grafica2.png";
import bermuda from "./assets/bermuda.png";
import conjunto from "./assets/conjunto.png";
import saco from "./assets/saco.png";
import bermuda2 from "./assets/bermuda2.png";
import conjuntodama from "./assets/conjuntodama.png";
import conjuntodama2 from "./assets/conjuntodama2.png";
import conjuntoblanco from "./assets/conjuntoblanco.png";
import camisilla from "./assets/camisilla.png";
import camisilla2 from "./assets/camisilla2.png";
import camisasmulti from "./assets/camisasmulti.png";
import camisamulti2 from "./assets/camisamulti2.png";
import gorras from "./assets/gorras.png";
import gorras2 from "./assets/gorras2.png";
import sudaderas from "./assets/sudaderas.png";
import sudaderas2 from "./assets/sudaderas2.png";

const CATEGORIES = ["Todo", "Hombre", "Mujer", "Accesorios"];
const SIZES = ["S", "M", "L", "XL"];

const PRODUCTS = [
  {
    id: 1,
    name: "Oversized Acid Wash Tee",
    category: "Hombre",
    price: 140000,
    priceStr: "$140.000",
    image: img2,
    hoverImage: conjunto,
    tag: "EDICIÓN LIMITADA",
    description:
      "Camiseta de corte oversized confeccionada en algodón pesado de 240 GSM. Sometida a un lavado ácido manual para lograr un patrón desgastado único en cada pieza. Diseñada para resistir el paso del tiempo manteniendo su estructura boxy.",
    details:
      "100% Algodón Premium. Costuras reforzadas de doble aguja. Cuello acanalado de 3cm que no se deforma. Hecho en Colombia.",
    features: [
      "Algodón premium 240 GSM",
      "Silueta ultra oversized / Boxy fit",
      "Lavado acid wash artesanal",
      "Tinte reactivo de larga duración",
    ],
  },
  {
    id: 2,
    name: "Streetwear Cargo Shorts & Cap Set",
    category: "Hombre",
    price: 210000,
    priceStr: "$210.000",
    image: saco,
    hoverImage: img3,
    tag: "ESSENTIAL SET",
    description:
      "Conjunto urbano que redefine la comodidad de la calle. Incluye shorts tipo cargo de tejido técnico ultrarresistente y gorra estructural de perfil bajo a juego. Pensado para el movimiento diario y looks limpios.",
    details:
      "Short con bolsillos de fuelle 3D y pretina elástica ajustable. Gorra de sarga de algodón con hebilla metálica grabada.",
    features: [
      "Short cargo antidesgarro liviano",
      "Bolsillos laterales funcionales",
      "Gorra ajustable strapback",
      "Costuras reforzadas en puntos de tensión",
    ],
  },
  {
    id: 3,
    name: "Minimalist Speckled White Tee",
    category: "Hombre",
    price: 135000,
    priceStr: "$135.000",
    image: bermuda,
    hoverImage: bermuda2,
    tag: "THE ARCHIVE",
    description:
      "Camiseta de corte boxy relajado con sutil textura moteada. Su diseño depurado y caída pesada la convierten en la prenda base perfecta para cualquier outfit de vanguardia.",
    details:
      "Algodón peruano moteado de tacto ultra suave. Hombros caídos y silueta recortada sutilmente para un look contemporáneo.",
    features: [
      "Hilado moteado premium",
      "Corte boxy con hombros caídos",
      "Cuello cerrado minimalista",
      "Textura suave al tacto y transpirable",
    ],
  },
  {
    id: 4,
    name: "Graphic Print 'Godspeed' Tee",
    category: "Hombre",
    price: 150000,
    priceStr: "$150.000",
    image: image,
    hoverImage: grafica2,
    tag: "DROP 01 Exclusive",
    description:
      'Una pieza de declaración urbana que presenta nuestra gráfica exclusiva de contraste alto "Godspeed". Estampado digital de alta definición con tintas ecológicas que se funden en el tejido.',
    details:
      "Algodón peinado pesado 220 GSM. Serigrafía de alta densidad en el pecho y espalda con acabado mate táctil.",
    features: [
      "Estampado Godspeed de alta fidelidad",
      "Silueta holgada semi-boxy",
      "Tacto ultra suave cepillado",
      "Edición numerada y limitada",
    ],
  },
  {
    id: 5,
    name: "Chrome Diamond Chain",
    category: "Accesorios",
    price: 95000,
    priceStr: "$95.000",
    image: gorras,
    hoverImage: gorras2,
    tag: "ACCESORIO DE LUJO",
    description:
      "Cadena con eslabones pulidos tipo espejo y acabado en cromo frío. Un accesorio diseñado para elevar la sobriedad de los conjuntos monocromáticos con un destello industrial metálico.",
    details:
      "Acero de grado quirúrgico 316L. Hipoalergénico y resistente al agua o sudor. Cierre de mosquetón de alta seguridad.",
    features: [
      "Acero inoxidable 316L quirúrgico",
      "Cierre seguro industrial",
      "Resistente al agua y decoloración",
      "Brillo metálico tipo espejo",
    ],
  },
  {
    id: 6,
    name: "Signature Black Cap",
    category: "Accesorios",
    price: 80000,
    priceStr: "$80.000",
    image: img4,
    hoverImage: conjuntoblanco,
    tag: "ESTUDIO BÁSICO",
    description:
      "Gorra clásica estructurada de sarga de alta densidad con nuestro logotipo bordado tono sobre tono. El toque definitivo de reserva y minimalismo.",
    details:
      "Sarga de algodón pesado de 12 oz. Corona de altura media y correa de cuero genuino con hebilla de latón envejecido.",
    features: [
      "Ajuste universal premium",
      "Bordado frontal en relieve 3D",
      "Visera con curva estructurada",
      "Color negro profundo resistente a lavados",
    ],
  },
  {
    id: 7,
    name: "Black Divine Backprint Tee",
    category: "Hombre",
    price: 155000,
    priceStr: "$155.000",
    image: sudaderas,
    hoverImage: sudaderas2,
    tag: "TOP VENTAS",
    description:
      "Nuestra icónica camiseta de corte boxy amplio que presenta el Manifiesto Divino en serigrafía trasera. Diseñada para imponer presencia urbana al caminar.",
    details:
      "240 GSM algodón de cabo abierto. Gráfico sobredimensionado en espalda y logotipo de marca en contraste sutil en el pecho.",
    features: [
      "Algodón super pesado 240 GSM",
      "Gráfico trasero de alto impacto",
      "Corte boxy premium",
      "Cuello acanalado extragrueso",
    ],
  },
  {
    id: 8,
    name: "Crudo Wide Essential Sweatpant",
    category: "Hombre",
    price: 185000,
    priceStr: "$185.000",
    image: camisilla,
    hoverImage: camisilla2,
    tag: "LUXURY FLEECE",
    description:
      "Pantalón deportivo de bota ancha con cintura caída ajustable. Confeccionado en un tejido fleece ultrasuave que ofrece una caída majestuosa y confort insuperable.",
    details:
      "Fleece de algodón peinado con interior cepillado. Cordones planos de algodón encerado con punteras metálicas grabadas al ácido.",
    features: [
      "Bota ancha con silueta relajada",
      "Cintura elástica con cordón ajustable",
      "Bolsillos laterales invisibles",
      "Fleece térmico premium",
    ],
  },
  {
    id: 9,
    name: "Silver Studio Bag",
    category: "Accesorios",
    price: 120000,
    priceStr: "$120.000",
    image: camisasmulti,
    hoverImage: camisamulti2,
    tag: "STATEMENT PIECE",
    description:
      "Bolso bandolera de tamaño compacto con un acabado plateado metalizado que refleja el pulso nocturno de la ciudad. Diseñado para albergar lo esencial con absoluta sofisticación.",
    details:
      "Cuero sintético con recubrimiento de titanio líquido. Correa de nylon de alta resistencia con ajustador metálico cromado.",
    features: [
      "Acabado plateado metalizado reflectivo",
      "Correa cruzada ajustable y removible",
      "Compartimentos con cremalleras ocultas",
      "Interior forrado en tafetán",
    ],
  },
  {
    id: 10,
    name: "Soft Ribbed Crop Top",
    category: "Mujer",
    price: 89900,
    priceStr: "$89.900",
    image: conjuntodama,
    hoverImage: conjuntodama2,
    tag: "CÁPSULA BÁSICA",
    description:
      "Top corto acanalado de tacto ultra suave que se ciñe al cuerpo ofreciendo soporte y flexibilidad. Un básico de alta gama ideal para combinar con jeans anchos o pantalones cargo.",
    details:
      "Tejido rib de microfibra de algodón elástico de doble cara. Dobladillo plano de doble costura invisible.",
    features: [
      "Tejido rib de algodón elástico",
      "Ajuste esculpido de soporte medio",
      "Largo crop moderno",
      "Transpirabilidad premium",
    ],
  },
];

function BrandLogo({ compact = false }) {
  return (
    <div className="flex flex-col items-center cursor-pointer group">
      <div
        className={`grid place-items-center overflow-hidden rounded-full bg-[#050505] ring-1 ring-white/10 shadow-[0_0_40px_rgba(255,255,255,0.05)] transition-all duration-500 group-hover:ring-accent/40 ${
          compact ? "h-11 w-11" : "h-24 w-24"
        }`}
      >
        <img
          src={logo}
          alt="Jwayner Studios"
          className={`${compact ? "h-9 w-9" : "h-20 w-20"} rounded-full object-cover object-center mix-blend-screen transition-transform duration-700 group-hover:scale-110`}
        />
      </div>
      <span
        className={`${compact ? "hidden" : "block"} mt-3 text-[8px] text-white/50 group-hover:text-white font-bold tracking-[0.45em] transition-colors`}
      >
        JWAYNER STUDIOS
      </span>
    </div>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("M");
  const [isNavbarScrolled, setIsNavbarScrolled] = useState(false);
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);

  // Handle navbar transparency on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsNavbarScrolled(true);
      } else {
        setIsNavbarScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const cartTotal = useMemo(() => {
    return cart.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0,
    );
  }, [cart]);

  const cartTotalStr = useMemo(() => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(cartTotal);
  }, [cartTotal]);

  const cartCount = useMemo(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  const openProduct = (product) => {
    setSelectedProduct(product);
    setSelectedSize("M");
  };

  const selectSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const addToCart = (product, size) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.size === size,
      );
      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += 1;
        return newCart;
      } else {
        return [...prevCart, { product, size, quantity: 1 }];
      }
    });
    // Open cart drawer after adding item
    setIsCartOpen(true);
  };

  const updateQuantity = (productIdx, newQuantity) => {
    if (newQuantity <= 0) {
      setCart((prevCart) => prevCart.filter((_, idx) => idx !== productIdx));
    } else {
      setCart((prevCart) =>
        prevCart.map((item, idx) =>
          idx === productIdx ? { ...item, quantity: newQuantity } : item,
        ),
      );
    }
  };

  const removeFromCart = (productIdx) => {
    setCart((prevCart) => prevCart.filter((_, idx) => idx !== productIdx));
  };

  // Generate WhatsApp message and redirect
  const checkoutToWhatsApp = () => {
    if (cart.length === 0) return;

    let itemsText = "";
    cart.forEach((item, idx) => {
      const sizeText =
        item.product.category === "Accesorios" ? "Única" : item.size;
      itemsText += `${idx + 1}. ${item.product.name} (Talla: ${sizeText}) x${item.quantity} - ${item.product.priceStr}\n`;
    });

    const msg = `Hola Jwayner Studios, quiero realizar el siguiente pedido de compra:

🛒 *DETALLE DE MI PEDIDO:*
${itemsText}
💰 *TOTAL A PAGAR:* ${cartTotalStr} COP
📍 *ENVÍO:* Gratis en Cali, Colombia (Otras ciudades a convenir)
📱 *MÉTODO DE PAGO:* Pago Contra Entrega / Transferencia Bancaria

Por favor indíquenme los pasos a seguir para completar mis datos de envío.`;

    const encodedMsg = encodeURIComponent(msg);
    const whatsappUrl = `https://wa.me/573226682060?text=${encodedMsg}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-brand-black text-brand-lightGray font-sans antialiased selection:bg-accent selection:text-white">
      {/* Dynamic Floating Navbar */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center transition-all duration-500 border-b ${
          isNavbarScrolled
            ? "bg-brand-black/90 backdrop-blur-md border-white/5 shadow-2xl py-3"
            : "bg-transparent border-transparent py-5"
        }`}
      >
        <button
          onClick={() => setIsMenuOpen(true)}
          className="flex items-center gap-2 group text-xs uppercase tracking-[0.25em] font-medium text-white/80 hover:text-white transition-colors"
          aria-label="Abrir menu"
        >
          <div className="flex flex-col gap-1 w-5">
            <span className="h-[1.5px] w-full bg-white/80 group-hover:bg-accent transition-colors"></span>
            <span className="h-[1.5px] w-4 bg-white/80 group-hover:bg-accent group-hover:w-full transition-all"></span>
            <span className="h-[1.5px] w-5 bg-white/80 group-hover:bg-accent transition-colors"></span>
          </div>
          <span className="hidden md:inline">Menu</span>
        </button>

        <a
          href="#inicio"
          className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2"
        >
          <BrandLogo compact />
          <span className="font-display font-bold text-xs tracking-[0.3em] text-white">
            JWAYNER
          </span>
        </a>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-white/80 hover:text-white transition-colors group"
            aria-label="Ver Carrito"
          >
            <ShoppingBag
              size={21}
              className="group-hover:scale-105 transition-transform"
            />
            {cartCount > 0 ? (
              <span className="absolute -top-1 -right-1 bg-accent text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-brand-black animate-scale-in">
                {cartCount}
              </span>
            ) : null}
          </button>
        </div>
      </nav>

      {/* Main Nav Menu Panel */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[70] bg-[#050505]/98 flex flex-col justify-between p-8 md:p-16 animate-fade-in">
          <div className="flex justify-between items-start">
            <BrandLogo />
            <button
              onClick={() => setIsMenuOpen(false)}
              className="text-white/40 hover:text-accent hover:rotate-90 transition-all duration-300 p-2"
              aria-label="Cerrar menu"
            >
              <X size={32} />
            </button>
          </div>

          <div className="flex flex-col space-y-5 my-auto max-w-xl">
            <span className="text-[10px] uppercase tracking-[0.35em] text-accent font-bold">
              NAVEGACIÓN
            </span>
            <button
              onClick={() => selectSection("nuevo")}
              className="text-left text-3xl md:text-5xl font-display font-light tracking-wide text-white/40 hover:text-white transition-all hover:pl-4 group cursor-pointer"
            >
              <span className="group-hover:text-accent transition-colors mr-3">
                •
              </span>
              LO NUEVO (NEW IN)
            </button>
            <button
              onClick={() => selectSection("tendencias")}
              className="text-left text-3xl md:text-5xl font-display font-light tracking-wide text-white/40 hover:text-white transition-all hover:pl-4 group cursor-pointer"
            >
              <span className="group-hover:text-accent transition-colors mr-3">
                •
              </span>
              TENDENCIAS (TRENDS)
            </button>
            <button
              onClick={() => selectSection("graficos")}
              className="text-left text-3xl md:text-5xl font-display font-light tracking-wide text-white/40 hover:text-white transition-all hover:pl-4 group cursor-pointer"
            >
              <span className="group-hover:text-accent transition-colors mr-3">
                •
              </span>
              COLECCIÓN GRÁFICA
            </button>
            <button
              onClick={() => selectSection("historia")}
              className="text-left text-3xl md:text-5xl font-display font-light tracking-wide text-white/40 hover:text-white transition-all hover:pl-4 group cursor-pointer"
            >
              <span className="group-hover:text-accent transition-colors mr-3">
                •
              </span>
              EL PROCESO (STORY)
            </button>
            <button
              onClick={() => selectSection("lookbook")}
              className="text-left text-3xl md:text-5xl font-display font-light tracking-wide text-white/40 hover:text-white transition-all hover:pl-4 group cursor-pointer"
            >
              <span className="group-hover:text-accent transition-colors mr-3">
                •
              </span>
              EDITORIAL LOOKBOOK
            </button>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-t border-white/10 pt-8 gap-4 text-xs text-white/40 tracking-widest font-light">
            <div>
              <span>CALI, COLOMBIA // DESPACHOS A TODO EL PAÍS</span>
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">
                INSTAGRAM
              </a>
              <a href="#" className="hover:text-white transition-colors">
                TIKTOK
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer Component */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="relative w-full max-w-md bg-brand-darkGray border-l border-white/5 flex flex-col justify-between shadow-2xl z-10 animate-slide-in">
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-brand-black">
              <div className="flex items-center gap-2">
                <ShoppingBag size={18} className="text-accent" />
                <h2 className="text-sm uppercase tracking-[0.25em] font-display font-bold">
                  Carrito de Compras
                </h2>
                <span className="text-[10px] bg-white/5 text-white/60 px-2 py-0.5 rounded-full font-mono">
                  {cartCount}
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-white/40 hover:text-white hover:rotate-90 transition-transform p-1"
                aria-label="Cerrar carrito"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="p-4 rounded-full bg-white/5 text-white/30">
                    <ShoppingBag size={36} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold tracking-wide">
                      Tu carrito está vacío
                    </h3>
                    <p className="text-xs text-white/40 mt-1 max-w-xs mx-auto">
                      Explora el archivo y añade piezas premium a tu colección
                      personal.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      const element = document.getElementById("coleccion");
                      if (element)
                        element.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="border border-white/15 px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors"
                  >
                    Ver Catálogo
                  </button>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-4 border-b border-white/5 pb-6 last:border-b-0 last:pb-0 group"
                  >
                    <div className="relative h-20 w-16 bg-brand-midGray overflow-hidden border border-white/5 shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-cover object-center grayscale contrast-110"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="text-xs font-semibold uppercase text-white group-hover:text-accent transition-colors line-clamp-1">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(idx)}
                            className="text-white/30 hover:text-red-500 transition-colors"
                            aria-label="Eliminar producto"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <span className="text-[10px] text-white/40 block mt-1">
                          Talla:{" "}
                          {item.product.category === "Accesorios"
                            ? "Única"
                            : item.size}
                        </span>
                      </div>

                      <div className="flex justify-between items-end mt-2">
                        <div className="flex items-center border border-white/10 rounded overflow-hidden">
                          <button
                            onClick={() =>
                              updateQuantity(idx, item.quantity - 1)
                            }
                            className="p-1.5 text-white/50 hover:text-white hover:bg-white/5 transition-colors"
                            aria-label="Disminuir"
                          >
                            <Minus size={11} />
                          </button>
                          <span className="px-3 text-xs font-mono">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(idx, item.quantity + 1)
                            }
                            className="p-1.5 text-white/50 hover:text-white hover:bg-white/5 transition-colors"
                            aria-label="Aumentar"
                          >
                            <Plus size={11} />
                          </button>
                        </div>
                        <span className="text-xs font-mono font-bold text-white">
                          {new Intl.NumberFormat("es-CO", {
                            style: "currency",
                            currency: "COP",
                            maximumFractionDigits: 0,
                          }).format(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/5 bg-brand-black space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-white/60">
                    <span>Envío</span>
                    <span className="text-accent uppercase tracking-wider font-bold">
                      Gratis (Cali)
                    </span>
                  </div>
                  <div className="flex justify-between items-end pt-2 border-t border-white/5">
                    <span className="text-xs uppercase tracking-wider">
                      Total estimado
                    </span>
                    <span className="text-lg font-mono font-bold text-white">
                      {cartTotalStr} COP
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={checkoutToWhatsApp}
                    className="w-full bg-white text-black hover:bg-accent hover:text-white py-3.5 text-[10px] uppercase tracking-[0.25em] font-bold transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                  >
                    <MessageCircle size={15} />
                    Completar Pedido por WhatsApp
                  </button>
                  <p className="text-[9px] text-white/40 text-center mt-2.5">
                    Finaliza tu pedido conversando directamente con un asesor de
                    diseño. Pago contra entrega en Cali.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PANEL 1: THE GENESIS (HERO SECTION) */}
      <header
        id="inicio"
        className="relative h-screen w-full flex items-end justify-start p-6 md:p-20 overflow-hidden bg-brand-black"
      >
        {/* Background Image Panel */}
        <div
          style={{ backgroundImage: `url(${banner2})` }}
          className="absolute inset-0 z-0 bg-cover bg-center opacity-45 scale-105 transform transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent z-10" />

        {/* Hero Interactive Elements */}
        <div className="relative z-20 max-w-4xl space-y-6">
          <span className="text-[10px] uppercase tracking-[0.45em] text-accent font-bold block animate-fade-in-down">
            JWAYNER STUDIOS // DROP 01: FREE SOUL
          </span>
          <h1 className="text-5xl md:text-8xl font-display font-light tracking-tight text-white leading-[0.9] uppercase animate-scale-in">
            Sencilles
            <br />
            <span className="font-bold italic text-neutral-400">Urbana.</span>
          </h1>
          <p className="text-sm md:text-lg text-white/50 max-w-lg font-light tracking-wide leading-relaxed">
            Cortes sobredimensionados, texturas industriales y el peso del
            estilo callejero auténtico. Diseñado para desaparecer del radar
            tradicional.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-4">
            <a
              href="#historia"
              className="inline-flex items-center space-x-2 border-b border-white pb-1.5 text-[10px] tracking-[0.25em] font-bold uppercase hover:text-accent hover:border-accent transition-colors group"
            >
              <span>EL ORIGEN</span>
              <ArrowRight
                size={12}
                className="transform group-hover:translate-x-1.5 transition-transform text-accent"
              />
            </a>
            <a
              href="#nuevo"
              className="bg-white text-black hover:bg-accent hover:text-white px-8 py-3.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-all"
            >
              VER ARCHIVO
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-8 z-20 flex flex-col items-center space-y-2 hidden md:flex">
          <span className="text-[9px] uppercase tracking-[0.3em] text-white/30 [writing-mode:vertical-lr]">
            SCROLL PARA EXPLORAR
          </span>
          <div className="h-10 w-[1px] bg-white/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-accent animate-bounce" />
          </div>
        </div>
      </header>

      {/* PANEL 2: THE CUT & WEIGHT (SPLIT STORIES) */}
      <section
        id="historia"
        className="relative w-full border-t border-white/5 bg-brand-black"
      >
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Column (Sticky Image Panel) */}
          <div className="md:sticky md:top-0 md:h-screen w-full h-[400px] md:h-auto overflow-hidden bg-brand-midGray flex items-center justify-center border-r border-white/5">
            <div className="absolute inset-0 bg-black/40 z-10" />

            {/* Story Dynamic Images */}
            {activeStoryIdx === 0 && (
              <img
                src={img1}
                alt="Tejido Algodón Pesado"
                className="absolute inset-0 h-full w-full object-cover object-center grayscale contrast-125 transition-all duration-700 animate-scale-in"
              />
            )}
            {activeStoryIdx === 1 && (
              <img
                src={img2}
                alt="Silueta Boxy Fit"
                className="absolute inset-0 h-full w-full object-cover object-center grayscale contrast-125 transition-all duration-700 animate-scale-in"
              />
            )}
            {activeStoryIdx === 2 && (
              <img
                src={img3}
                alt="Lavado Acid Wash"
                className="absolute inset-0 h-full w-full object-cover object-center grayscale contrast-125 transition-all duration-700 animate-scale-in"
              />
            )}

            <div className="relative z-20 text-center p-8 space-y-2">
              <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold">
                EL MANIFIESTO
              </span>
              <h3 className="text-2xl font-display font-light text-white tracking-widest uppercase">
                {activeStoryIdx === 0 && "EL PESO / 240 GSM"}
                {activeStoryIdx === 1 && "LA ESTRUCTURA / BOXY"}
                {activeStoryIdx === 2 && "EL TINTE / ACID WASH"}
              </h3>
            </div>
          </div>

          {/* Right Column (Scrollable Narrative Cards) */}
          <div className="p-8 md:p-24 space-y-20 md:space-y-40">
            {/* Story block 1 */}
            <div
              className="space-y-6 pt-10"
              onMouseEnter={() => setActiveStoryIdx(0)}
              onTouchStart={() => setActiveStoryIdx(0)}
            >
              <span className="text-xs font-mono text-accent">
                01 // TEXTURA Y COMPOSICIÓN
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-light tracking-tight text-white uppercase">
                ALGODÓN PREPARADO PARA EL ASFALTO.
              </h2>
              <p className="text-white/60 font-light leading-relaxed text-sm md:text-base">
                Seleccionamos hilados de alta densidad con un grosor de 240 GSM
                (Gramos por Metro Cuadrado). Este calibre pesado no solo aporta
                un confort térmico y una durabilidad excepcionales, sino que
                otorga una caída majestuosa que resalta el volumen
                arquitectónico de la prenda.
              </p>
              <div className="flex gap-4 items-center text-xs text-white/40 pt-2">
                <span className="border border-white/10 px-3 py-1 bg-white/5">
                  240 GSM
                </span>
                <span className="border border-white/10 px-3 py-1 bg-white/5">
                  100% Premium
                </span>
              </div>
            </div>

            {/* Story block 2 */}
            <div
              className="space-y-6"
              onMouseEnter={() => setActiveStoryIdx(1)}
              onTouchStart={() => setActiveStoryIdx(1)}
            >
              <span className="text-xs font-mono text-accent">
                02 // ARQUITECTURA DEL PATRÓN
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-light tracking-tight text-white uppercase">
                SILUETA BOXY & HOMBROS CAÍDOS.
              </h2>
              <p className="text-white/60 font-light leading-relaxed text-sm md:text-base">
                Inspirado en la cultura urbana y las siluetas brutas de los
                noventa. Hemos ensanchado las mangas, bajado los hombros y
                recortado sutilmente la longitud total para lograr un perfil
                cuadrado (boxy) que no añade volumen excesivo, sino presencia y
                elegancia natural.
              </p>
              <div className="flex gap-4 items-center text-xs text-white/40 pt-2">
                <span className="border border-white/10 px-3 py-1 bg-white/5">
                  Boxy Fit
                </span>
                <span className="border border-white/10 px-3 py-1 bg-white/5">
                  Hombros Caídos
                </span>
              </div>
            </div>

            {/* Story block 3 */}
            <div
              className="space-y-6 pb-10"
              onMouseEnter={() => setActiveStoryIdx(2)}
              onTouchStart={() => setActiveStoryIdx(2)}
            >
              <span className="text-xs font-mono text-accent">
                03 // PROCESAMIENTO ARTESANAL
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-light tracking-tight text-white uppercase">
                LAVADOS CON HISTORIA PROPIA.
              </h2>
              <p className="text-white/60 font-light leading-relaxed text-sm md:text-base">
                Cada prenda es sometida a un tratamiento de lavado ácido (acid
                wash) manual. El desgaste controlado en costuras, pliegues y
                bordes genera patrones de texturas irrepetibles. Ninguna
                camiseta en el catálogo es exactamente igual a otra: adquieres
                una pieza exclusiva de archivo.
              </p>
              <div className="flex gap-4 items-center text-xs text-white/40 pt-2">
                <span className="border border-white/10 px-3 py-1 bg-white/5">
                  Acid Wash
                </span>
                <span className="border border-white/10 px-3 py-1 bg-white/5">
                  Piezas Únicas
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PANEL 3: THE LOOKBOOK (STICKY STACKING SECTIONS) */}
      <section id="lookbook" className="relative bg-brand-black">
        {/* Title Indicator (Sticks to left during lookbook scroll) */}
        <div className="absolute top-12 left-6 md:left-12 z-20">
          <span className="text-[10px] uppercase tracking-[0.45em] text-white/40 font-bold block">
            EDITORIAL
          </span>
          <h2 className="text-xl md:text-3xl font-display font-bold tracking-widest text-white mt-1">
            LOOKBOOK 01
          </h2>
        </div>

        {/* Stacked Images container */}
        <div className="relative">
          {/* Card 1 */}
          <div className="sticky top-0 h-screen w-full flex items-center justify-center bg-brand-black overflow-hidden border-b border-white/5">
            <div className="absolute inset-0 bg-black/60 z-10" />
            <img
              src={img2}
              alt="Streetwear Look 1"
              className="absolute inset-0 w-full h-full object-cover object-center grayscale contrast-125 brightness-75 scale-100 transition-all duration-1000"
            />
            <div className="relative z-20 text-center max-w-xl px-6 space-y-4">
              <span className="text-xs font-mono text-accent">
                LOOK 01 / FREE SOUL
              </span>
              <h3 className="text-3xl md:text-6xl font-display font-light uppercase tracking-tight text-white">
                CONTRALUZ INDUSTRIAL
              </h3>
              <p className="text-sm text-white/60 font-light tracking-wide max-w-md mx-auto">
                Siluetas limpias contrastadas con elementos urbanos de Cali.
                Camisetas oversized combinadas con accesorios metálicos pulidos.
              </p>
            </div>
            <div className="absolute bottom-10 z-20 text-[10px] text-white/30 tracking-widest">
              CONTINÚA EL SCROLL PARA APILAR
            </div>
          </div>

          {/* Card 2 */}
          <div className="sticky top-0 h-screen w-full flex items-center justify-center bg-brand-black overflow-hidden border-b border-white/5">
            <div className="absolute inset-0 bg-black/60 z-10" />
            <img
              src={img3}
              alt="Streetwear Look 2"
              className="absolute inset-0 w-full h-full object-cover object-center grayscale contrast-125 brightness-75"
            />
            <div className="relative z-20 text-center max-w-xl px-6 space-y-4">
              <span className="text-xs font-mono text-accent">
                LOOK 02 / FREE SOUL
              </span>
              <h3 className="text-3xl md:text-6xl font-display font-light uppercase tracking-tight text-white">
                CAPAS Y VOLUMEN
              </h3>
              <p className="text-sm text-white/60 font-light tracking-wide max-w-md mx-auto">
                El arte del layering urbano. Sudaderas de bota ancha junto con
                cortes estructurados para enfrentar el viento de la tarde
                caleña.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="sticky top-0 h-screen w-full flex items-center justify-center bg-brand-black overflow-hidden border-b border-white/5">
            <div className="absolute inset-0 bg-black/60 z-10" />
            <img
              src={img4}
              alt="Streetwear Look 3"
              className="absolute inset-0 w-full h-full object-cover object-center grayscale contrast-125 brightness-75"
            />
            <div className="relative z-20 text-center max-w-xl px-6 space-y-4">
              <span className="text-xs font-mono text-accent">
                LOOK 03 / FREE SOUL
              </span>
              <h3 className="text-3xl md:text-6xl font-display font-light uppercase tracking-tight text-white">
                DETALLES DE HIERRO
              </h3>
              <p className="text-sm text-white/60 font-light tracking-wide max-w-md mx-auto">
                Los acabados definen la postura. Costuras vistas de alta
                durabilidad y cierres metálicos grabados para una firma discreta
                pero firme.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 1: LO NUEVO (FULL WIDTH, 4 COLUMNS, NO MARGINS) */}
      <section id="nuevo" className="bg-[#f5f5f7] text-black pt-20 pb-0">
        <div className="px-6 md:px-12 mb-8">
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold">
            DROP 01 // EDICIÓN LIMITADA
          </span>
          <h2 className="text-3xl md:text-6xl font-display font-bold tracking-tight text-black uppercase mt-1">
            LO NUEVO
          </h2>
          <p className="text-xs text-black/50 mt-2 max-w-sm font-light">
            Nuestras siluetas más recientes recién salidas del estudio de
            confección.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[2px] bg-neutral-200 w-full border-y border-black/10">
          {PRODUCTS.filter((p) => [1, 2, 3, 10].includes(p.id)).map(
            (product) => (
              <article
                key={product.id}
                className="group relative flex flex-col justify-between bg-[#f5f5f7] transition-all"
              >
                <div
                  onClick={() => openProduct(product)}
                  className="relative aspect-[3/4] overflow-hidden cursor-pointer"
                >
                  <span className="absolute left-4 top-4 z-10 bg-black text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1.5">
                    {product.tag}
                  </span>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center contrast-115 transition-all duration-700 group-hover:scale-105 group-hover:opacity-0"
                  />
                  <img
                    src={product.hoverImage || product.image}
                    alt={product.name}
                    className="absolute inset-0 h-full w-full object-cover object-center contrast-115 transition-all duration-700 scale-100 opacity-0 group-hover:opacity-100 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-5">
                    <div className="w-full bg-white text-black py-4 text-center text-[10px] font-bold uppercase tracking-[0.25em] shadow-lg transition-transform duration-300 translate-y-3 group-hover:translate-y-0">
                      DETALLES
                    </div>
                  </div>
                </div>
                <div className="p-6 flex flex-col gap-2 bg-[#f5f5f7] border-t border-black/5 flex-1 justify-between">
                  <div className="flex justify-between items-start gap-4">
                    <h3
                      onClick={() => openProduct(product)}
                      className="text-sm font-bold uppercase text-black cursor-pointer hover:text-accent transition-colors line-clamp-2 leading-snug"
                    >
                      {product.name}
                    </h3>
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/40 shrink-0 pt-0.5">
                      {product.category}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-3 pt-3 border-t border-black/5">
                    <p className="font-mono text-sm font-bold text-neutral-800">
                      {product.priceStr}
                    </p>
                    <button
                      onClick={() => addToCart(product, "M")}
                      className="text-[10px] font-bold tracking-widest uppercase border border-black/15 hover:border-black px-4 py-2 bg-white/40 hover:bg-black hover:text-white transition-colors cursor-pointer"
                    >
                      + AÑADIR M
                    </button>
                  </div>
                </div>
              </article>
            ),
          )}
        </div>
      </section>

      {/* SECCIÓN 2: TENDENCIAS (DARK THEME, 3 COLUMNS) */}
      <section
        id="tendencias"
        className="bg-[#0b0b0d] text-white py-20 md:py-28 border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-white/10 pb-8">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold">
                LO MÁS COMPRADO
              </span>
              <h2 className="text-3xl md:text-6xl font-display font-bold tracking-tight text-white uppercase mt-1">
                TENDENCIAS
              </h2>
            </div>
            <p className="text-xs text-white/50 max-w-xs font-light leading-relaxed">
              Las piezas más deseadas de la temporada que definen el pulso del
              estilo urbano actual.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCTS.filter((p) => [8, 9, 6].includes(p.id)).map((product) => (
              <article
                key={product.id}
                className="group relative flex flex-col justify-between bg-[#050505] border border-white/5 p-4 transition-all hover:border-white/20"
              >
                <div
                  onClick={() => openProduct(product)}
                  className="relative aspect-[3/4] overflow-hidden bg-brand-midGray cursor-pointer"
                >
                  <span className="absolute left-4 top-4 z-10 bg-white text-black text-[9px] font-bold uppercase tracking-widest px-3 py-1.5">
                    {product.tag}
                  </span>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center contrast-125 transition-all duration-700 group-hover:scale-105 group-hover:opacity-0"
                  />
                  <img
                    src={product.hoverImage || product.image}
                    alt={product.name}
                    className="absolute inset-0 h-full w-full object-cover object-center contrast-125 transition-all duration-700 scale-100 opacity-0 group-hover:opacity-100 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-5">
                    <div className="w-full bg-white text-black py-4 text-center text-[10px] font-bold uppercase tracking-[0.25em] shadow-lg transition-transform duration-300 translate-y-3 group-hover:translate-y-0">
                      VER DETALLE
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2">
                  <div className="flex justify-between items-start gap-4">
                    <h3
                      onClick={() => openProduct(product)}
                      className="text-sm font-bold uppercase text-white cursor-pointer hover:text-accent transition-colors line-clamp-2 leading-snug"
                    >
                      {product.name}
                    </h3>
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40 shrink-0 pt-0.5">
                      {product.category}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/5">
                    <p className="font-mono text-sm font-bold text-white">
                      {product.priceStr}
                    </p>
                    <button
                      onClick={() => addToCart(product, "M")}
                      className="text-[10px] font-bold tracking-widest uppercase border border-white/20 hover:border-white px-4 py-2 bg-[#050505] hover:bg-white hover:text-black transition-colors cursor-pointer"
                    >
                      + COMPRAR M
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECCIÓN 3: COLECCIÓN GRÁFICA (EDITORIAL GREY, 3 COLUMNS) */}
      <section
        id="graficos"
        className="bg-[#ededed] text-black py-20 md:py-28 relative overflow-hidden border-t border-black/10"
      >
        {/* Large Background Typography */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[16vw] font-display font-black text-black/3 uppercase tracking-[0.2em] select-none pointer-events-none">
          GRAPHIC
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12 relative z-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-black/10 pb-8">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold">
                DISEÑOS DE AUTOR
              </span>
              <h2 className="text-3xl md:text-6xl font-display font-bold tracking-tight text-black uppercase mt-1">
                COLECCIÓN GRÁFICA
              </h2>
            </div>
            <p className="text-xs text-black/60 max-w-xs font-light leading-relaxed">
              Prendas con estampados de alta definición y detalles de serigrafía
              que relatan nuestra visión e inspiración callejera.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCTS.filter((p) => [4, 7, 5].includes(p.id)).map((product) => (
              <article
                key={product.id}
                className="group relative flex flex-col justify-between bg-white border border-black/5 p-4 transition-all shadow-sm hover:shadow-md"
              >
                <div
                  onClick={() => openProduct(product)}
                  className="relative aspect-[3/4] overflow-hidden bg-neutral-100 cursor-pointer"
                >
                  <span className="absolute left-4 top-4 z-10 bg-black text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1.5">
                    {product.tag}
                  </span>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center  contrast-115 transition-all duration-700 group-hover:scale-105 group-hover:opacity-0"
                  />
                  <img
                    src={product.hoverImage || product.image}
                    alt={product.name}
                    className="absolute inset-0 h-full w-full object-cover object-center  contrast-115 transition-all duration-700 scale-100 opacity-0 group-hover:opacity-100 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-5">
                    <div className="w-full bg-white text-black py-4 text-center text-[10px] font-bold uppercase tracking-[0.25em] shadow-lg transition-transform duration-300 translate-y-3 group-hover:translate-y-0">
                      VER DETALLE
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2">
                  <div className="flex justify-between items-start gap-4">
                    <h3
                      onClick={() => openProduct(product)}
                      className="text-sm font-bold uppercase text-black cursor-pointer hover:text-accent transition-colors line-clamp-2 leading-snug"
                    >
                      {product.name}
                    </h3>
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/40 shrink-0 pt-0.5">
                      {product.category}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-3 pt-3 border-t border-black/5">
                    <p className="font-mono text-sm font-bold text-neutral-800">
                      {product.priceStr}
                    </p>
                    <button
                      onClick={() => addToCart(product, "M")}
                      className="text-[10px] font-bold tracking-widest uppercase border border-black/15 hover:border-black px-4 py-2 bg-transparent hover:bg-black hover:text-white transition-colors cursor-pointer"
                    >
                      + ADQUIRIR M
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DETALLE DE PRODUCTO: FULL-SCREEN OVERLAID COMPONENT */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-brand-black/95 backdrop-blur-md overflow-y-auto p-0 md:p-6 animate-fade-in">
          {/* Contenedor Principal (90% de pantalla en escritorio, 100% en móvil) */}
          <div className="relative w-full max-w-6xl min-h-screen md:min-h-0 md:h-[85vh] bg-[#0a0a0a] border-0 md:border border-white/5 grid grid-cols-1 md:grid-cols-2 shadow-[0_0_80px_rgba(0,0,0,0.8)]">
            {/* Botón Flotante para Cerrar de Alta Visibilidad */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-6 right-6 z-50 text-white/50 hover:text-white hover:scale-110 bg-brand-black/40 p-3 rounded-full backdrop-blur-md transition-all border border-white/5"
              aria-label="Cerrar detalle"
            >
              <X size={20} />
            </button>

            {/* COLUMNA IZQUIERDA: Galería Inmersiva a Color */}
            <div className="relative bg-brand-black h-[50vh] md:h-full overflow-hidden group">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />

              {/* Badge de Colección Minimalista */}
              <div className="absolute bottom-6 left-6 flex flex-col gap-1.5 items-start">
                <span className="bg-white text-black text-[9px] tracking-[0.3em] font-bold px-3 py-1 uppercase font-sans">
                  {selectedProduct.tag}
                </span>
                <span className="text-[9px] text-white/40 tracking-widest font-mono uppercase bg-black/40 backdrop-blur-sm px-2 py-0.5 border border-white/5">
                  Drop 01 // Free Soul
                </span>
              </div>

              {/* Indicador visual de Hover si tiene segunda imagen */}
              {selectedProduct.hoverImage && (
                <img
                  src={selectedProduct.hoverImage}
                  alt={`${selectedProduct.name} detalle`}
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                />
              )}
            </div>

            {/* COLUMNA DERECHA: Tipografía Imponente e Información Limpia */}
            <div className="p-8 md:p-14 flex flex-col justify-between overflow-y-auto h-full bg-brand-darkGray/30">
              {/* Bloque Superior: Textos y Precios */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-[10px] tracking-[0.4em] text-accent font-bold uppercase block font-mono">
                    [ ARCHIVO // {selectedProduct.category.toUpperCase()} ]
                  </span>
                  <h2 className="text-3xl md:text-5xl font-display font-light text-white uppercase tracking-tight leading-none break-words">
                    {selectedProduct.name}
                  </h2>
                </div>

                <div className="flex items-baseline gap-4">
                  <span className="text-2xl md:text-3xl font-mono font-bold text-white tracking-tight">
                    {selectedProduct.priceStr}
                  </span>
                  <span className="text-[10px] text-white/40 tracking-wider uppercase font-mono">
                    COP // Impuestos Incluidos
                  </span>
                </div>

                <hr className="border-white/5" />

                {/* Detalles del diseño de la prenda */}
                <div className="space-y-4">
                  <p className="text-xs md:text-sm text-white/70 font-light leading-relaxed tracking-wide">
                    {selectedProduct.description}
                  </p>
                  <div className="bg-brand-black/20 p-4 border border-white/5 space-y-2">
                    <span className="text-[10px] tracking-widest font-mono text-white/40 uppercase block">
                      Especificaciones Técnicas:
                    </span>
                    <p className="text-[11px] text-white/60 font-mono leading-relaxed">
                      {selectedProduct.details}
                    </p>
                  </div>
                </div>

                {/* Características en viñetas minimalistas */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-2">
                  {selectedProduct.features?.map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-[11px] text-white/50 tracking-wide"
                    >
                      <Check size={12} className="text-accent shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bloque Inferior: Selección de Talla y Checkout */}
              <div className="mt-8 md:mt-12 space-y-6">
                {/* Contenedor de Tallas (Se oculta si es accesorio) */}
                {selectedProduct.category !== "Accesorios" && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs tracking-widest">
                      <span className="text-white font-medium uppercase">
                        Seleccionar Talla
                      </span>
                      <span className="text-white/40 font-mono text-[10px] flex items-center gap-1">
                        <Ruler size={12} className="text-accent" /> Silueta
                        Ultra Oversized
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {SIZES.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`py-3.5 text-xs font-mono font-bold transition-all border ${
                            selectedSize === size
                              ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                              : "bg-transparent text-white border-white/10 hover:border-white/40"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Información de Envíos en Cali (Alineada a la identidad local) */}
                <div className="bg-brand-black/50 border border-white/5 p-4 flex gap-4 items-start rounded-sm">
                  <Truck size={18} className="text-accent mt-0.5 shrink-0" />
                  <div className="space-y-1 text-[11px] tracking-wide text-white/50">
                    <span className="text-white/80 font-bold block uppercase tracking-wider">
                      Logística & Despachos
                    </span>
                    <p>
                      Despacho inmediato desde{" "}
                      <strong className="text-white">Cali, Valle</strong>. Envío
                      completamente{" "}
                      <span className="text-accent font-bold">GRATIS</span> en
                      el casco urbano. Opción de pago contra entrega habilitada
                      vía WhatsApp.
                    </p>
                  </div>
                </div>

                {/* Botón de compra masivo */}
                <button
                  onClick={() => {
                    addToCart(selectedProduct, selectedSize);
                    setSelectedProduct(null); // Cierra el overlay para dar paso al flujo del carrito
                  }}
                  className="w-full bg-white text-black hover:bg-accent hover:text-white py-4.5 text-[11px] uppercase tracking-[0.3em] font-bold transition-all active:scale-[0.98] shadow-lg flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={14} />
                  Añadir al archivo de compra
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PANEL 6: MANIFESTO & FOOTER */}
      <footer
        id="about"
        className="border-t border-white/5 bg-brand-black/90 mt-0 px-6 py-20 text-center md:text-left relative overflow-hidden"
      >
        {/* Massive Brand Watermark */}
        <div className="absolute -bottom-16 left-0 right-0 text-[10vw] font-display font-black text-white/3 text-center uppercase tracking-[0.3em] select-none pointer-events-none">
          JWAYNER
        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
          <div className="space-y-4 flex flex-col items-center md:items-start max-w-md">
            <BrandLogo />
            <p className="text-xs text-neutral-400 font-light leading-relaxed text-center md:text-left">
              Jwayner Studios es un espacio independiente de diseño y confección
              inspirado en las texturas brutalistas, la música y el pulso de la
              calle en Cali, Colombia.
            </p>
            <p className="text-[10px] text-neutral-600">
              © {new Date().getFullYear()} Jwayner Studios. Todos los derechos
              reservados.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6">
            <span className="text-[10px] uppercase tracking-[0.35em] text-accent font-bold">
              REDES DE CONTACTO
            </span>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="#"
                className="border border-white/10 px-5 py-2.5 text-[9px] font-bold tracking-[0.25em] text-neutral-400 transition-colors hover:border-accent hover:text-white hover:bg-accent/10"
                aria-label="Instagram"
              >
                INSTAGRAM
              </a>
              <a
                href="#"
                className="border border-white/10 px-5 py-2.5 text-[9px] font-bold tracking-[0.25em] text-neutral-400 transition-colors hover:border-accent hover:text-white hover:bg-accent/10"
                aria-label="TikTok"
              >
                TIKTOK
              </a>
              <a
                href="https://wa.me/573226682060"
                target="_blank"
                rel="noreferrer"
                className="border border-white/10 px-5 py-2.5 text-[9px] font-bold tracking-[0.25em] text-neutral-400 transition-colors hover:border-accent hover:text-white hover:bg-accent/10"
                aria-label="WhatsApp"
              >
                WHATSAPP
              </a>
            </div>

            <div className="text-[10px] text-neutral-500 font-mono flex items-center gap-2 mt-2">
              <Info size={12} className="text-accent" />
              <span>Despacho gratuito en el casco urbano de Cali</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Sticky WhatsApp Button */}
      <a
        href="https://wa.me/573226682060"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_40px_rgba(37,211,102,0.4)] transition-all hover:scale-110 active:scale-95 group"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle size={26} />
        <span className="absolute right-16 hidden md:group-hover:block whitespace-nowrap rounded-full bg-brand-black border border-white/10 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.25em] text-white shadow-2xl transition-all duration-300 animate-slide-in">
          Escríbenos en Línea
        </span>
      </a>
    </div>
  );
}
