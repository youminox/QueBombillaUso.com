export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "ES" | "US";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate URL with automatic region support:
 * - Spain / Europe (ES): amazon.es with tag=charlielingan-21
 * - USA & Latin America (US): amazon.com with tag=charlielingan-20
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinES" | "asinUS" | "queryES" | "queryUS">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(product.queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(product.queryUS)}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the visitor is in Spain/Europe or Americas/Latam
 * based on browser timezone and locale.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "ES";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      tz.startsWith("Europe/") ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "ES";
  }
}

export const FEATURED_AMAZON_CATALOG: Record<string, AmazonProductRecommendation> = {
  "bombillas-led-casquillos-y-eficiencia": {
    id: "philips-ultra-efficient-e27",
    badge: "🏆 Clase A · 210 lm/W Ultra Eficiente",
    title: "Philips LED Ultra Efficient A60 E27 (4W = 840 lm · Clase A)",
    subtitle:
      "Consume un 60% menos que una bombilla LED convencional y ofrece hasta 50.000 horas de vida útil con confort visual EyeComfort sin parpadeo.",
    features: [
      "Solo 4 W reales para 840 lúmenes (equivalente a incandescente de 60 W)",
      "Etiqueta energética europea Clase A auténtica con vida estimada de 50.000 h",
      "Disponible en blanco cálido 2700K y neutro 4000K para lámparas abiertas",
    ],
    queryES: "Philips LED Ultra Efficient E27 4W 840 lumenes Clase A",
    queryUS: "Philips Ultra Efficient LED A19 E26 light bulb warm white",
    ctaLabel: "Ver precio en Amazon",
  },
  "bombillas-e-iluminacion-inteligente": {
    id: "tp-link-tapo-l535e",
    badge: "⚡ Líder Calidad-Precio con Matter",
    title: "TP-Link Tapo L535E — Bombilla LED Inteligente E27 Matter (1055 lm)",
    subtitle:
      "Más luminosa que la media (1055 lúmenes, equivalente a 75W), con blanco ajustable 2500K–6500K, 16 millones de colores y monitorización de consumo sin hub.",
    features: [
      "Certificación Matter: compatible con Apple Home, Alexa, Google Home y SmartThings",
      "1055 lúmenes reales (8.6 W) con atenuación suave del 1% al 100% y medición energética",
      "Conexión directa por Wi-Fi 2.4 GHz sin necesidad de comprar puente adicional",
    ],
    queryES: "TP-Link Tapo L535E bombilla inteligente E27 Matter 1055 lumenes",
    queryUS: "TP-Link Tapo L535E Matter smart LED light bulb 1055 lumens",
    ctaLabel: "Ver oferta en Amazon",
  },
  "tiras-led-rgbic-y-ambilight-tv": {
    id: "govee-envisual-t2",
    badge: "🎬 Efecto Ambilight Doble Cámara",
    title: "Govee Envisual TV Backlight T2 (H605C) — Kit Retroiluminación TV RGBIC",
    subtitle:
      "Captura los colores de tu televisor de 55 a 65 pulgadas mediante doble cámara óptica sin pasar por HDMI, logrando sincronización fluida con 60 LEDs/m.",
    features: [
      "Compatible con cualquier televisor Smart TV, TDT, consolas y apps nativas sin HDMI Sync Box",
      "Densidad de 60 LEDs/m RGBIC con mayor fidelidad cromática y menos fatiga ocular nocturna",
      "Integración DreamView con otras lámparas Govee, Alexa y Google Assistant",
    ],
    queryES: "Govee Envisual TV Backlight T2 H605C tira LED televisor",
    queryUS: "Govee Envisual TV Backlight T2 dual camera RGBIC LED strip",
    ctaLabel: "Ver precio en Amazon",
  },
  "lamparas-escritorio-lectura-y-dormitorio": {
    id: "xiaomi-monitor-light-bar",
    badge: "🖥️ Cero Reflejos en Pantalla",
    title: "Xiaomi Mi Computer Monitor Light Bar (MJGJD01YL) — CRI 95 con Mando",
    subtitle:
      "Óptica asimétrica magnética que ilumina el escritorio y teclado con fidelidad de color Ra95 sin proyectar un solo reflejo sobre el monitor.",
    features: [
      "Mando inalámbrico rotatorio de 2.4 GHz sobre la mesa para brillo y Kelvin (2700K–6500K)",
      "Índice de reproducción cromática Ra95 ideal para teletrabajo, diseño y lectura prolongada",
      "Cuerpo metálico con alimentación USB-C que libera por completo el espacio del escritorio",
    ],
    queryES: "Xiaomi Mi Computer Monitor Light Bar barra luz monitor",
    queryUS: "Xiaomi Mi Computer Monitor Light Bar wireless remote CRI 95",
    ctaLabel: "Ver en Amazon",
  },
  "plafones-downlights-e-iluminacion-interior": {
    id: "yeelight-arwen-450s",
    badge: "🏠 Luz Principal + Halo Ambiental",
    title: "Yeelight Arwen Ceiling Light 450S — Plafón LED Inteligente CRI 95",
    subtitle:
      "Plafón de techo ultrafino con luz frontal regulable (2700K–6500K), luz de ambiente trasera RGB indirecta hacia el techo y modo luz de luna nocturno.",
    features: [
      "Hasta 3500 lúmenes reales con CRI 95 (colores naturales en salones y dormitorios de 15–25 m²)",
      "Compatible con Apple HomeKit, Alexa, Google Home, mando Bluetooth y app Mi Home",
      "Modo Moonlight ultratenue ideal para descanso nocturno sin deslumbrar",
    ],
    queryES: "Yeelight Arwen 450S plafon LED techo inteligente HomeKit",
    queryUS: "Yeelight smart LED ceiling light CRI 95 HomeKit Alexa",
    ctaLabel: "Ver disponibilidad en Amazon",
  },
  "sensores-movimiento-y-automatizacion": {
    id: "aqara-fp2",
    badge: "📡 Radar mmWave Multizona",
    title: "Aqara Presence Sensor FP2 — Sensor de Presencia Humana mmWave",
    subtitle:
      "A diferencia de los sensores PIR clásicos, detecta presencia real aunque estés sentado leyendo o trabajando sin moverte, con hasta 30 zonas independientes.",
    features: [
      "Tecnología radar de ondas milimétricas (mmWave) con detección de hasta 5 personas simultáneas",
      "Sensor de luz ambiental (lux) integrado para encender luces solo cuando falta luz natural",
      "Compatible con Apple Home, Alexa, Google Home y Home Assistant vía Wi-Fi",
    ],
    queryES: "Aqara Presence Sensor FP2 sensor presencia humana mmWave",
    queryUS: "Aqara Presence Sensor FP2 mmWave radar multi zone HomeKit",
    ctaLabel: "Ver oferta en Amazon",
  },
  "luces-solares-y-exterior-jardin": {
    id: "govee-permanent-outdoor-2",
    badge: "☀️ Exterior IP67 Todo el Año",
    title: "Govee Permanent Outdoor Lights 2 (H705A) — Iluminación Fachada IP67",
    subtitle:
      "Sistema arquitectónico exterior permanente con lentes triangulares de lavado de pared, blanco cálido/frío dedicado (40 lm por punto) y soporte Matter.",
    features: [
      "Protección IP67 en luminarias (IP65 fuente) resistente a lluvia, sol intenso y -20°C a 60°C",
      "Más de 100 escenas preconfiguradas y luz blanca cálida diaria para realzar aleros y patios",
      "Compatible con Matter, Alexa y Google Home con vida útil estimada de 50.000 horas",
    ],
    queryES: "Govee Permanent Outdoor Lights 2 H705A luces exteriores IP67",
    queryUS: "Govee Permanent Outdoor Lights 2 RGBIC Matter IP67",
    ctaLabel: "Ver en Amazon",
  },
  "iluminacion-comercial-estudio-y-cultivo": {
    id: "ledvance-damp-proof",
    badge: "🏭 Garajes, Talleres y Almacenes",
    title: "Ledvance Damp Proof LED IP65 (120 cm · 4000K) — Pantalla Estanca",
    subtitle:
      "Sustitución profesional directa de pantallas fluorescentes 2x36W con estanqueidad total contra polvo y chorros de agua IP65 e impacto IK08.",
    features: [
      "Eficacia luminosa elevada (~120–135 lm/W) con luz neutra 4000K uniforme sin parpadeos",
      "Carcasa de policarbonato IK08 sellada IP65 para garajes, lavaderos, talleres y trasteros",
      "Instalación rápida con clips de acero inoxidable y cableado pasante en línea continua",
    ],
    queryES: "Ledvance Damp Proof pantalla estanca LED IP65 120cm 4000K",
    queryUS: "LED vapor tight shop light 4ft IP65 4000K garage workshop",
    ctaLabel: "Ver precio en Amazon",
  },
};

export function getFeaturedProductForCluster(clusterId: string): AmazonProductRecommendation {
  return (
    FEATURED_AMAZON_CATALOG[clusterId] ||
    FEATURED_AMAZON_CATALOG["bombillas-led-casquillos-y-eficiencia"]
  );
}
