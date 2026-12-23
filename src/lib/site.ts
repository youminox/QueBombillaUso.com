export const SITE_DOMAIN = "QueBombillaUso.com";
export const SITE_NAME = "Qué Bombilla Uso";
export const SITE_URL = "https://quebombillauso.com";
export const SITE_TAGLINE =
  "Calculadora de Bombillas, Lúmenes y Guía Especializada en Iluminación LED e Inteligente";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-21";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "bombillas-led-casquillos-y-eficiencia",
    name: "Bombillas LED, Casquillos y Eficiencia",
    shortName: "Bombillas LED y Casquillos",
    icon: "💡",
    badge: "E27 · E14 · GU10 · G9 · R7s · Clase A",
    description:
      "Guías técnicas y rankings de bombillas LED por casquillo, clase energética A Ultra Efficient, CRI 90+, regulables sin parpadeo, filamento vintage y tubos T8.",
    seoTitle: "Bombillas LED por Casquillo, Potencia y Eficiencia Energética",
    seoDescription:
      "Compara bombillas LED E27, E14, GU10, G9, R7s, G4 y MR16 en Amazon: Philips Ultra Efficient, OSRAM Vintage 1906, Ledvance y modelos regulables CRI 90+.",
  },
  {
    id: "bombillas-e-iluminacion-inteligente",
    name: "Bombillas e Iluminación Inteligente",
    shortName: "Iluminación Inteligente",
    icon: "📱",
    badge: "Wi-Fi · Zigbee · Matter · Thread",
    description:
      "Análisis a fondo de bombillas, interruptores sin neutro, dimmers y relés inteligentes de Philips Hue, TP-Link Tapo, WiZ, Xiaomi, Govee, Nanoleaf, Aqara y Sonoff.",
    seoTitle: "Bombillas e Iluminación Inteligente: Philips Hue, Tapo, WiZ y Matter",
    seoDescription:
      "Elige la mejor iluminación smart para Alexa, Google Home y Apple HomeKit: comparativas de Philips Hue, TP-Link Tapo L535E, WiZ SpaceSense y relés sin neutro.",
  },
  {
    id: "tiras-led-rgbic-y-ambilight-tv",
    name: "Tiras LED, RGBIC y Ambilight TV",
    shortName: "Tiras LED y Ambilight TV",
    icon: "🌈",
    badge: "COB 24V · RGBIC · HDMI / Cámara TV",
    description:
      "Todo sobre tiras LED COB sin puntos visibles, tiras direccionables RGBIC con Matter, sistemas Ambilight TV con cámara o Sync Box, neón flexible y cálculo de fuentes 24V.",
    seoTitle: "Tiras LED COB, RGBIC Inteligentes y Sistemas Ambilight para TV",
    seoDescription:
      "Compara Govee M1 Matter, Govee Envisual T2, Philips Hue Gradient, Tapo L930-5 y tiras LED COB 24V CRI 90+ junto con guías de corte, perfiles y caída de tensión.",
  },
  {
    id: "lamparas-escritorio-lectura-y-dormitorio",
    name: "Lámparas de Escritorio, Monitor y Dormitorio",
    shortName: "Escritorio, Monitor y Lectura",
    icon: "🖥️",
    badge: "ScreenBar · CRI 95+ · Circadiana",
    description:
      "Barras de luz asimétricas para monitor sin reflejos, flexos LED de estudio, lámparas de mesita táctiles, lámparas de pie esquineras RGBIC y despertadores solares.",
    seoTitle: "Lámparas de Escritorio, Barras de Monitor y Lectura sin Fatiga Visual",
    seoDescription:
      "Analizamos BenQ ScreenBar Halo, Xiaomi Monitor Light Bar, Quntis Pro+, Govee Floor Lamp 2, Philips Hue Go y lámparas de lectura ámbar 1800K para cuidar el sueño.",
  },
  {
    id: "plafones-downlights-e-iluminacion-interior",
    name: "Plafones LED, Downlights e Interior",
    shortName: "Plafones y Downlights",
    icon: "🏠",
    badge: "Techo · Cocina · Baño IP44",
    description:
      "Plafones inteligentes y regulables con mando, downlights empotrables extraplanos, regletas LED bajo mueble de cocina, apliques de baño IP44 y ventiladores con luz LED DC.",
    seoTitle: "Plafones LED de Techo, Downlights Empotrables y Luces de Cocina y Baño",
    seoDescription:
      "Guía de compra e instalación de plafones Yeelight Arwen, Govee Ceiling, Philips Hue Enrave, regletas sensor USB-C para cocina y focos empotrables antideslumbrantes.",
  },
  {
    id: "sensores-movimiento-y-automatizacion",
    name: "Sensores de Movimiento y Automatización",
    shortName: "Sensores y Automatización",
    icon: "📡",
    badge: "mmWave · PIR · Radar HF · Crepuscular",
    description:
      "Sensores de presencia humana mmWave que detectan aunque estés inmóvil, detectores PIR cableados Steinel y Garza, interruptores con sensor y luces nocturnas automáticas.",
    seoTitle: "Sensores de Movimiento PIR, Radar Microondas y Presencia mmWave",
    seoDescription:
      "Compara Aqara Presence Sensor FP2 y FP1E, Philips Hue Motion, Steinel IS 140-2 y Sonoff SNZB-06P, además de guías de cableado y ajuste TIME/LUX/SENS.",
  },
  {
    id: "luces-solares-y-exterior-jardin",
    name: "Luces Solares y Exterior IP65",
    shortName: "Luces Solares y Exterior",
    icon: "☀️",
    badge: "IP65/IP67 · Solares · Proyectores",
    description:
      "Focos solares con sensor de movimiento para jardín y fachada, proyectores LED cableados IP66, guirnaldas Edison IP65 irrompibles, iluminación permanente y piscinas IP68.",
    seoTitle: "Luces Solares de Exterior, Proyectores IP65 y Guirnaldas de Jardín",
    seoDescription:
      "Rankings y análisis de Govee Permanent Outdoor Lights 2, Steinel XLED Home 2, Ledvance Endura Flood, focos solares Litom/Aootek y guías de grados IP y baterías.",
  },
  {
    id: "iluminacion-comercial-estudio-y-cultivo",
    name: "Iluminación Comercial, Estudio y Cultivo",
    shortName: "Comercial, Estudio y Cultivo",
    icon: "🏢",
    badge: "UGR<19 · Estancas IP65 · Grow LED",
    description:
      "Pantallas estancas IP65 para garajes y talleres, paneles LED 60x60 UGR<19 para oficinas, campanas UFO industriales, key lights para vídeo/streaming, luces de cultivo y luxómetros.",
    seoTitle: "Iluminación Comercial, Oficinas, Talleres, Streaming y Cultivo LED",
    seoDescription:
      "Equipa talleres, oficinas, tiendas y setups con pantallas Ledvance Damp Proof, Philips CoreLine 60x60, Elgato Key Light, SANSI Grow LED, Spider Farmer y luxómetros UNI-T.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
