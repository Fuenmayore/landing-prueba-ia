export interface Product {
  id: string;
  cat: string;
  catLabel: string;
  name: string;
  now: string;
  was: string;
  disc: string;
  sku?: string;
  barcode?: string;
  description?: string;
  colors?: string[];
  salesCount?: string;
  /** Sneakers/Moda: talla (ej. "40", "M"). */
  sizes?: string[];
  /** Tecnología: capacidad de almacenamiento (ej. "128GB"). */
  storage?: string[];
  /** Hogar: capacidad del producto (ej. "3.5 L"). */
  capacity?: string[];
  /** Belleza: contenido / volumen (ej. "100 ml"). */
  volume?: string[];
}

export interface ProductDetails extends Product {
  sku: string;
  barcode: string;
  description: string;
  colors: string[];
  salesCount: string;
}

export interface Benefit {
  ic: string;
  t: string;
  d: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  city: string;
  rating: number;
}

export interface Faq {
  q: string;
  a: string;
}

export const products: Product[] = [
  { id: "p1", cat: "tecnologia", catLabel: "Tecnología", name: "Apple Watch Ultra 2", now: "$2.999.000", was: "$4.299.000", disc: "-30%" },
  { id: "p2", cat: "sneakers", catLabel: "Sneakers", name: "Nike Air Max Fly", now: "$479.000", was: "$839.000", disc: "-43%" },
  { id: "p3", cat: "moda", catLabel: "Moda", name: "Levi's Trucker Jacket", now: "$339.000", was: "$599.000", disc: "-43%" },
  { id: "p4", cat: "belleza", catLabel: "Belleza", name: "Dyson Airwrap", now: "$1.699.000", was: "$2.399.000", disc: "-29%" },
  { id: "p5", cat: "hogar", catLabel: "Hogar", name: "Ninja Air Fryer XL", now: "$499.000", was: "$769.000", disc: "-35%" },
  { id: "p6", cat: "tecnologia", catLabel: "Tecnología", name: "Sony WH-1000XM5", now: "$1.299.000", was: "$1.599.000", disc: "-19%" },
  { id: "p7", cat: "sneakers", catLabel: "Sneakers", name: "Adidas Ultraboost", now: "$389.000", was: "$749.000", disc: "-48%" },
  { id: "p8", cat: "moda", catLabel: "Moda", name: "Ray-Ban Wayfarer", now: "$449.000", was: "$679.000", disc: "-34%" },
  { id: "p9", cat: "belleza", catLabel: "Belleza", name: "Sol de Janeiro Set", now: "$189.000", was: "$309.000", disc: "-39%" },
  { id: "p10", cat: "hogar", catLabel: "Hogar", name: "Stanley Quencher 40oz", now: "$129.000", was: "$219.000", disc: "-41%" },
  { id: "p11", cat: "tecnologia", catLabel: "Tecnología", name: "iPad Air M2", now: "$2.199.000", was: "$2.799.000", disc: "-21%" },
  { id: "p12", cat: "sneakers", catLabel: "Sneakers", name: "Nike Dunk Low", now: "$429.000", was: "$649.000", disc: "-34%" },
  { id: "p13", cat: "moda", catLabel: "Moda", name: "Tommy Hilfiger Polo", now: "$269.000", was: "$399.000", disc: "-33%" },
  { id: "p14", cat: "belleza", catLabel: "Belleza", name: "Sephora Skincare Kit", now: "$249.000", was: "$379.000", disc: "-34%" },
  { id: "p15", cat: "hogar", catLabel: "Hogar", name: "Instant Pot Duo", now: "$449.000", was: "$649.000", disc: "-31%" },
  { id: "p16", cat: "tecnologia", catLabel: "Tecnología", name: "GoPro HERO12", now: "$1.299.000", was: "$1.799.000", disc: "-28%" },
  { id: "p17", cat: "sneakers", catLabel: "Sneakers", name: "New Balance 550", now: "$459.000", was: "$699.000", disc: "-34%" },
  { id: "p18", cat: "moda", catLabel: "Moda", name: "Calvin Klein Hoodie", now: "$299.000", was: "$459.000", disc: "-35%" },
  { id: "p19", cat: "belleza", catLabel: "Belleza", name: "Charlotte Tilbury Palette", now: "$329.000", was: "$479.000", disc: "-31%" },
  { id: "p20", cat: "hogar", catLabel: "Hogar", name: "Nespresso Vertuo", now: "$599.000", was: "$899.000", disc: "-33%" },
  { id: "p21", cat: "tecnologia", catLabel: "Tecnología", name: "Apple AirPods Pro 2", now: "$899.000", was: "$1.199.000", disc: "-25%" },
  { id: "p22", cat: "sneakers", catLabel: "Sneakers", name: "Adidas Samba OG", now: "$399.000", was: "$599.000", disc: "-33%" },
  { id: "p23", cat: "moda", catLabel: "Moda", name: "Coach Mini Bag", now: "$1.099.000", was: "$1.599.000", disc: "-31%" },
  { id: "p24", cat: "belleza", catLabel: "Belleza", name: "Olaplex Hair Set", now: "$219.000", was: "$329.000", disc: "-33%" },
  { id: "p25", cat: "hogar", catLabel: "Hogar", name: "Dyson V8 Vacuum", now: "$1.799.000", was: "$2.499.000", disc: "-28%" },
  { id: "p26", cat: "tecnologia", catLabel: "Tecnología", name: "Samsung Galaxy Watch 6", now: "$1.099.000", was: "$1.499.000", disc: "-27%" },
  { id: "p27", cat: "sneakers", catLabel: "Sneakers", name: "Puma Suede Classic", now: "$299.000", was: "$459.000", disc: "-35%" },
  { id: "p28", cat: "moda", catLabel: "Moda", name: "North Face Puffer", now: "$649.000", was: "$999.000", disc: "-35%" },
  { id: "p29", cat: "belleza", catLabel: "Belleza", name: "Fenty Beauty Foundation", now: "$159.000", was: "$239.000", disc: "-33%" },
  { id: "p30", cat: "hogar", catLabel: "Hogar", name: "KitchenAid Mixer", now: "$2.299.000", was: "$3.199.000", disc: "-28%" },
  { id: "p31", cat: "tecnologia", catLabel: "Tecnología", name: "JBL Flip 6", now: "$399.000", was: "$599.000", disc: "-33%" },
  { id: "p32", cat: "sneakers", catLabel: "Sneakers", name: "Nike Air Force 1", now: "$349.000", was: "$529.000", disc: "-34%" },
  { id: "p33", cat: "moda", catLabel: "Moda", name: "Michael Kors Wallet", now: "$459.000", was: "$699.000", disc: "-34%" },
  { id: "p34", cat: "belleza", catLabel: "Belleza", name: "Dyson Airstrait", now: "$1.899.000", was: "$2.599.000", disc: "-27%" },
  { id: "p35", cat: "hogar", catLabel: "Hogar", name: "Ring Video Doorbell", now: "$399.000", was: "$599.000", disc: "-33%" },
  { id: "p36", cat: "tecnologia", catLabel: "Tecnología", name: "Kindle Paperwhite", now: "$499.000", was: "$699.000", disc: "-29%" },
];

const DEFAULT_COLORS = ["#0D1A2D", "#D1C4B7", "#E5E5E5"];
const DEFAULT_SALES_COUNT = "150+ vendidos en 30 días";
const DEFAULT_DESCRIPTION =
  "Producto 100% original, importado directamente desde Estados Unidos. Incluye garantía de fábrica y llega a tu puerta en Colombia con envío asegurado y seguimiento en cada etapa del proceso.";

// Categorías que sí manejan selector de color en la ficha de producto.
// Belleza y Hogar se definen por contenido/capacidad, no por color.
const CATEGORIES_WITH_COLOR = ["tecnologia", "sneakers", "moda"];

const DEFAULT_SIZES_SNEAKERS = ["38", "39", "40", "41", "42", "43", "44"];
const DEFAULT_SIZES_MODA = ["S", "M", "L", "XL"];
const DEFAULT_STORAGE_TECNOLOGIA = ["64GB", "128GB", "256GB"];
const DEFAULT_CAPACITY_HOGAR = ["1.5 L", "3.5 L", "5.5 L"];
const DEFAULT_VOLUME_BELLEZA = ["50 ml", "100 ml", "200 ml"];

export function getProductById(id: string): ProductDetails | undefined {
  const product = products.find((p) => p.id === id);
  if (!product) return undefined;

  const numericId = product.id.replace(/\D/g, "").padStart(4, "0");

  return {
    ...product,
    sku: product.sku ?? `IMP-${product.id.toUpperCase()}-US`,
    barcode: product.barcode ?? `19425300${numericId}`,
    description: product.description ?? DEFAULT_DESCRIPTION,
    colors: product.colors ?? (CATEGORIES_WITH_COLOR.includes(product.cat) ? DEFAULT_COLORS : []),
    salesCount: product.salesCount ?? DEFAULT_SALES_COUNT,
    sizes:
      product.sizes ??
      (product.cat === "sneakers"
        ? DEFAULT_SIZES_SNEAKERS
        : product.cat === "moda"
          ? DEFAULT_SIZES_MODA
          : undefined),
    storage: product.storage ?? (product.cat === "tecnologia" ? DEFAULT_STORAGE_TECNOLOGIA : undefined),
    capacity: product.capacity ?? (product.cat === "hogar" ? DEFAULT_CAPACITY_HOGAR : undefined),
    volume: product.volume ?? (product.cat === "belleza" ? DEFAULT_VOLUME_BELLEZA : undefined),
  };
}

export const benefits: Benefit[] = [
  { ic: "shield-check", t: "Compras 100% seguras", d: "Trabajamos con proveedores y tiendas confiables de Estados Unidos." },
  { ic: "headphones", t: "Atención personalizada", d: "Te acompañamos durante todo el proceso, paso a paso." },
  { ic: "badge-check", t: "Productos originales", d: "Importamos directamente desde USA, sin réplicas ni intermediarios." },
  { ic: "piggy-bank", t: "Ahorra dinero", d: "Accede a promociones reales y precios mucho más bajos." },
  { ic: "truck", t: "Entregas en toda Colombia", d: "Envíos rápidos y seguros hasta la puerta de tu casa." },
  { ic: "credit-card", t: "Múltiples métodos de pago", d: "Transferencia, tarjetas, PSE y pago en cuotas." },
];

export const testimonials: Testimonial[] = [
  { quote: "Pedí un Apple Watch en promoción y llegó en 9 días a Medellín. Original y más barato que acá. Volveré a comprar.", name: "Laura Restrepo", city: "Medellín · Tecnología", rating: 5 },
  { quote: "Les mandé el link de unos tenis de Nike y me cotizaron en 10 minutos. El proceso fue clarísimo de principio a fin.", name: "Andrés Gómez", city: "Bogotá · Personal Shopper", rating: 5 },
  { quote: "Uso el casillero para mis compras de Amazon. Consolidan todo y me ahorro un montón en envíos. Súper recomendados.", name: "Valentina Cano", city: "Cali · Casillero USA", rating: 5 },
  { quote: "Importé inventario para mi tienda con su asesoría aduanera. Todo legal, rápido y sin dolores de cabeza.", name: "Juan D. Marín", city: "Barranquilla · Empresas", rating: 5 },
  { quote: "Compré maquillaje de Sephora que no se consigue en Colombia. Llegó perfecto y bien empacado. Encantada.", name: "Daniela Ruiz", city: "Bucaramanga · Belleza", rating: 5 },
  { quote: "La atención por WhatsApp es lo mejor. Respondieron todas mis dudas antes de pagar. Confianza total.", name: "Camilo Ortega", city: "Pereira · Moda", rating: 5 },
];

export const faqs: Faq[] = [
  { q: "¿Cuánto demora un pedido?", a: "En promedio entre 8 y 15 días hábiles desde que se confirma la compra, dependiendo de la tienda de origen y la ciudad de entrega en Colombia." },
  { q: "¿Cómo se realiza el pago?", a: "Para productos publicados realizas un abono del 50% al solicitar y cancelas el saldo al recibir. Aceptamos transferencia, tarjetas, PSE y pago en cuotas." },
  { q: "¿Los productos son originales?", a: "Sí. Importamos directamente desde tiendas y proveedores confiables de Estados Unidos. Todos nuestros productos son 100% originales." },
  { q: "¿Qué pasa si el producto llega defectuoso?", a: "Te acompañamos en el proceso de garantía o reposición según las políticas de la tienda. Documenta el problema y escríbenos por WhatsApp." },
  { q: "¿Hacen envíos nacionales?", a: "Sí, enviamos a toda Colombia de forma rápida y segura. También puedes recoger en nuestra oficina si prefieres." },
  { q: "¿Puedo enviar varios paquetes al casillero?", a: "Claro. Consolidamos todos tus paquetes en un solo envío para que ahorres en costos de transporte e importación." },
  { q: "¿Cómo cotizo una compra personalizada?", a: "Pega el link del producto en la sección de Personal Shopper o escríbenos por WhatsApp. Te respondemos en aproximadamente 15 minutos en horario comercial." },
  { q: "¿Pueden comprar por mí?", a: "Sí. Con nuestro servicio de Personal Shopper compramos cualquier producto de USA por ti y lo traemos hasta tu puerta." },
  { q: "¿Se puede pagar con tarjeta de crédito?", a: "Sí, aceptamos tarjetas de crédito y débito, además de transferencia, PSE y opciones de pago en cuotas." },
];
