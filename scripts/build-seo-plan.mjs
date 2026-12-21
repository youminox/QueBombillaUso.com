#!/usr/bin/env node
/**
 * Builds the approved 300-article anti-cannibalization SEO plan for QueBombillaUso.com:
 * - 160 transactional (22 top-ranking, 16 brand, 50 product-type, 52 single-product, 20 vs-comparison)
 * - 140 informational (0 images)
 * - 20 images strictly on 20 featured Day-1 transactional items
 * - 60 Day-1 indexed (20%: 20 img trans + 16 key no-img trans + 24 foundational info = 7–8 per cluster)
 * - 240 vault (80%: released uniformly at 2 articles/day = 60/month = 20%/month Round-Robin across clusters)
 */
import fs from "node:fs";
import path from "node:path";

const LAUNCH_DATE = "2026-12-21";
const OUT_PATH = path.join(process.cwd(), "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function addDaysIso(baseIso, days) {
  const d = new Date(`${baseIso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// Helper for concise definitions
const T = (
  cluster,
  subtype,
  slug,
  primaryKeyword,
  title,
  metaDescription,
  brands,
  opts = {}
) => ({
  type: "transactional",
  transactionalSubtype: subtype,
  cluster,
  slug,
  primaryKeyword,
  secondaryKeywords: opts.sec || [
    `${primaryKeyword} amazon`,
    `${primaryKeyword} opiniones`,
    `${primaryKeyword} especificaciones`,
  ],
  searchIntentSummary: opts.intent || `Intención comercial (${subtype}) para ${primaryKeyword}`,
  title,
  metaDescription,
  amazonBrandsModels: brands,
  targetWords: "1200-1800",
  minWords: 1100,
  requiresImage: Boolean(opts.img),
  uniqueVisualBrief: opts.img || null,
  day1Priority: Boolean(opts.img || opts.day1),
});

const I = (cluster, slug, primaryKeyword, title, metaDescription, brands, opts = {}) => ({
  type: "informational",
  transactionalSubtype: null,
  cluster,
  slug,
  primaryKeyword,
  secondaryKeywords: opts.sec || [
    `${primaryKeyword} guia`,
    `${primaryKeyword} calculo`,
    `${primaryKeyword} consejos`,
  ],
  searchIntentSummary: opts.intent || `Guía informativa técnica sobre ${primaryKeyword}`,
  title,
  metaDescription,
  amazonBrandsModels: brands,
  targetWords: "900-1300",
  minWords: 850,
  requiresImage: false,
  uniqueVisualBrief: null,
  day1Priority: Boolean(opts.day1),
});

const C1 = "bombillas-led-casquillos-y-eficiencia";
const C2 = "bombillas-e-iluminacion-inteligente";
const C3 = "tiras-led-rgbic-y-ambilight-tv";
const C4 = "lamparas-escritorio-lectura-y-dormitorio";
const C5 = "plafones-downlights-e-iluminacion-interior";
const C6 = "sensores-movimiento-y-automatizacion";
const C7 = "luces-solares-y-exterior-jardin";
const C8 = "iluminacion-comercial-estudio-y-cultivo";

const RAW_ITEMS = [
  // =========================================================================
  // CLUSTER 1: BOMBILLAS LED, CASQUILLOS Y EFICIENCIA (24 Trans + 22 Info = 46)
  // =========================================================================
  // top-ranking (3)
  T(
    C1,
    "top-ranking",
    "mejores-bombillas-led-e27-bajo-consumo",
    "mejores bombillas led e27 bajo consumo",
    "Mejores Bombillas LED E27 de Bajo Consumo: Top Calidad-Precio",
    "Comparamos las bombillas LED E27 más eficientes en Amazon: Philips Ultra Efficient Clase A, OSRAM y Ledvance por lúmenes reales, CRI y ahorro anual.",
    ["Philips LED Ultra Efficient A60 E27 4W", "Philips LED Classic E27 EyeComfort", "OSRAM Ledvance Star A60 E27", "Garza LED E27 1521 lm"],
    {
      img: "Three modern frosted and clear glass E27 LED light bulbs glowing warmly at 2700K arranged neatly on a light travertine tabletop beside a minimalist ceramic pendant fixture",
    }
  ),
  T(
    C1,
    "top-ranking",
    "mejores-bombillas-led-filamento-vintage-edison",
    "mejores bombillas led filamento vintage edison",
    "Mejores Bombillas LED Filamento Vintage Edison (ST64 y G95)",
    "Ranking de bombillas Edison LED decorativas de cristal ámbar y transparente: OSRAM Vintage 1906, Philips Classic y modelos regulables sin parpadeo.",
    ["OSRAM Vintage 1906 Edison ST64", "OSRAM Vintage 1906 Globe G95", "Philips LED Classic Filamento Ámbar", "V-TAC Filamento G125 Regulable"],
    { day1: true }
  ),
  T(
    C1,
    "top-ranking",
    "mejores-bombillas-led-cri-90-luz-natural",
    "mejores bombillas led cri 90",
    "Mejores Bombillas LED CRI 90 y 95+ para Colores Reales",
    "Selección de bombillas con alto índice de reproducción cromática Ra90–97 para salones, espejos y estudios: Philips ExpertColor, GE Reveal y V-TAC.",
    ["Philips Master LEDspot ExpertColor CRI 97", "Philips LED EyeComfort CRI 90 E27", "GE Reveal HD+ CRI 90+", "V-TAC Samsung Chip CRI 95"],
    { day1: true }
  ),
  // brand (3)
  T(
    C1,
    "brand",
    "mejores-bombillas-philips-led-ultra-efficient-master",
    "mejores bombillas philips led",
    "Mejores Bombillas Philips LED: Ultra Efficient, WarmGlow y Master",
    "Guía completa de la gama Philips LED en Amazon: diferencias reales entre Ultra Efficient Clase A, EyeComfort, WarmGlow regulable y Master ExpertColor.",
    ["Philips LED Ultra Efficient Clase A", "Philips WarmGlow E27/E14", "Philips Master LEDspot GU10", "Philips CorePro LED"]
  ),
  T(
    C1,
    "brand",
    "mejores-bombillas-osram-ledvance-catalogo",
    "mejores bombillas osram ledvance",
    "Mejores Bombillas OSRAM / Ledvance: Guía de Gamas y Modelos",
    "Analizamos el catálogo OSRAM y Ledvance en Amazon: líneas Star, Superstar regulable, Parathom Pro, Vintage 1906 y tubos SubstiTUBE T8.",
    ["OSRAM Superstar LED Regulable", "OSRAM Vintage 1906 E27", "Ledvance Parathom GU10", "Ledvance SubstiTUBE T8"]
  ),
  T(
    C1,
    "brand",
    "mejores-bombillas-led-garza-paulmann-vtac",
    "mejores bombillas garza paulmann v-tac",
    "Bombillas LED Garza, Paulmann y V-TAC: Comparativa de Marcas",
    "Comparamos tres marcas superventas en Amazon en casquillos especiales, packs ahorro y chips Samsung para saber qué línea conviene en cada estancia.",
    ["Garza Pack LED E27/G9", "Paulmann LED Regulable CRI 90", "V-TAC Samsung Chip LED", "Aigostar LED Multipack"]
  ),
  // product-type (11)
  T(
    C1,
    "product-type",
    "mejores-bombillas-led-gu10-empotrables-cri90",
    "mejores bombillas led gu10",
    "Mejores Bombillas LED GU10 Empotrables: Regulables y CRI 90+",
    "Comparamos los mejores focos LED GU10 de 230V para ojos de buey en cocina, baño y salón por ángulo de apertura (36° a 120°), lúmenes y durabilidad.",
    ["Philips Master LEDspot ExpertColor GU10", "Philips CorePro LEDspot GU10 5W", "OSRAM Parathom GU10 Regulable", "V-TAC GU10 Samsung Chip 6.5W"],
    {
      img: "Recessed ceiling GU10 LED spotlights mounted cleanly in a smooth matte white plaster ceiling casting balanced neutral 4000K light cones over a kitchen counter",
    }
  ),
  T(
    C1,
    "product-type",
    "mejores-bombillas-led-e14-vela-esferica-regulables",
    "mejores bombillas led e14 vela regulables",
    "Mejores Bombillas LED E14 Vela y Esféricas (Casquillo Fino)",
    "Selección de bombillas LED E14 de rosca fina para lámparas de araña, apliques y mesitas: modelos Philips WarmGlow, OSRAM y packs regulables sin zumbido.",
    ["Philips WarmGlow E14 Vela 470 lm", "OSRAM LED Star Classic B E14", "Philips Ultra Efficient E14 Clase A", "Paulmann E14 Filamento Regulable"]
  ),
  T(
    C1,
    "product-type",
    "mejores-bombillas-led-g9-regulables-sin-parpadeo",
    "mejores bombillas led g9 sin parpadeo",
    "Mejores Bombillas LED G9 Compactas Sin Parpadeo y Regulables",
    "Qué bombillas LED G9 de base cerámica caben en tulipas estrechas sin sobrecalentarse ni parpadear: análisis de modelos de 3W a 7W en Amazon.",
    ["Garza Bombilla LED G9 4W Cerámica", "OSRAM LED Pin G9 3.8W", "Paulmann LED G9 Regulable 2700K", "V-TAC G9 LED CRI 80+"]
  ),
  T(
    C1,
    "product-type",
    "mejores-bombillas-led-r7s-118mm-78mm-regulables",
    "mejores bombillas led r7s 118mm regulables",
    "Mejores Bombillas LED R7s (118 mm y 78 mm) Regulables y Finas",
    "Sustituye lineales halógenos de 150W–300W en lámparas de pie con bombillas LED R7s estrechas de 118 mm y 78 mm que sí caben en el reflector.",
    ["OSRAM Ledvance Superstar R7s 118mm", "Philips CorePro LEDlinear R7s 118mm", "V-TAC R7s 78mm Compacta", "Paulmann R7s LED 118mm Regulable"]
  ),
  T(
    C1,
    "product-type",
    "mejores-bombillas-led-g4-12v-sin-parpadeo",
    "mejores bombillas led g4 12v",
    "Mejores Bombillas LED G4 12V AC/DC Sin Parpadeo para Muebles",
    "Análisis de cápsulas LED G4 de 12V compatibles con vitrinas, campanas y autocaravanas: modelos Philips CorePro, OSRAM y requisitos de transformador.",
    ["Philips CorePro LEDcapsule G4 12V", "OSRAM LED Star Pin G4 12V", "Paulmann G4 LED 12V Cálida", "Garza G4 LED 12V Pack"]
  ),
  T(
    C1,
    "product-type",
    "mejores-focos-led-mr16-gu53-12v-transformador",
    "mejores focos led mr16 gu5.3 12v",
    "Mejores Focos LED MR16 (GU5.3) de 12V Compatibles con Transformador",
    "Guía de compra de bombillas dicroicas MR16 12V con alta compatibilidad en transformadores electrónicos: Philips MasterLED, OSRAM y Paulmann.",
    ["Philips Master LEDspot LV MR16 12V", "OSRAM Parathom MR16 GU5.3", "Ledvance Superstar MR16 Regulable", "V-TAC MR16 12V CRI 80"]
  ),
  T(
    C1,
    "product-type",
    "mejores-tubos-led-t8-120cm-150cm-bajo-consumo",
    "mejores tubos led t8 120cm",
    "Mejores Tubos LED T8 (60, 120 y 150 cm) para Cocinas y Garajes",
    "Comparamos los mejores tubos LED T8 de cristal con cebador incluido: Philips CorePro LEDtube y Ledvance SubstiTUBE por lúmenes reales y garantía.",
    ["Ledvance SubstiTUBE T8 EM 120cm", "Philips CorePro LEDtube T8 1200mm", "Ledvance SubstiTUBE T8 150cm", "V-TAC Tubo LED T8 Samsung Chip 120cm"]
  ),
  T(
    C1,
    "product-type",
    "mejores-bombillas-led-horno-300-grados-campana",
    "mejores bombillas horno 300 grados",
    "Mejores Bombillas para Horno (300 °C), Frigorífico y Campana",
    "Qué bombillas resistentes a 300 °C (E14/G9 halógenas e incandescentes) necesitas en un horno y qué LED compactas poner en frigorífico y campana.",
    ["OSRAM Especial Horno 300°C E14", "Philips Appliance Oven 300°C E14", "OSRAM Halopin G9 Horno 300°C", "Philips CorePro E14 LED Frigorífico"]
  ),
  T(
    C1,
    "product-type",
    "mejores-bombillas-led-12v-24v-camper-solar",
    "mejores bombillas led 12v camper solar",
    "Mejores Bombillas LED 12V y 24V para Camper, Barco y Solar Aislada",
    "Comparativa de bombillas E27, G4 y focos empotrables de 12V/24V DC directos a batería con mínimo consumo en amperios y luz cálida sin zumbidos.",
    ["V-TAC Bombilla E27 12V-24V DC", "OSRAM G4 LED 12V Camper", "Acegoo Foco Empotrable 12V Regulable", "Dream Lighting Luz Techo 12V RV"]
  ),
  T(
    C1,
    "product-type",
    "mejores-bombillas-led-alta-potencia-20w-40w",
    "mejores bombillas led alta potencia 20w 40w",
    "Mejores Bombillas LED E27 de Alta Potencia (20W a 40W / 2500–4000 lm)",
    "Necesitas iluminar un patio, nave o techo muy alto con un solo casquillo E27: comparamos bombillas LED de 20W a 40W y formato T-Bulb o maíz.",
    ["Philips TrueForce Core LED E27 25W", "V-TAC LED Alta Potencia 30W E27", "Aigostar LED E27 24W 2450 lm", "OSRAM Ledvance High Wattage E27"]
  ),
  T(
    C1,
    "product-type",
    "mejores-bombillas-led-b22-bayoneta-regulables",
    "mejores bombillas led b22 bayoneta",
    "Mejores Bombillas LED B22 (Casquillo Bayoneta) de Bajo Consumo",
    "Guía de compra de bombillas LED B22 con anclaje de bayoneta para lámparas antiguas o importadas: Philips EyeComfort, OSRAM y modelos inteligentes.",
    ["Philips LED Classic B22 806 lm", "OSRAM LED Star B22 2700K", "Philips Hue White & Color B22", "TP-Link Tapo L530B B22"]
  ),
  // single-product (5)
  T(
    C1,
    "single-product",
    "philips-ultra-efficient-led-e27-clase-a-analisis",
    "philips ultra efficient led e27 clase a opiniones",
    "Philips LED Ultra Efficient E27 Clase A (4W 840 lm): Análisis Real",
    "Analizamos a fondo la bombilla Philips Ultra Efficient Clase A de 4 W y 50.000 horas: consumo real, luz 2700K/4000K, pros, contras y amortización.",
    ["Philips LED Ultra Efficient A60 E27 4W", "Philips LED Classic E27 7W", "OSRAM Star A60 E27"],
    {
      img: "Single clear glass ultra-efficient filament LED E27 bulb emitting crisp warm 2700K light inside a modern brass pendant lamp against a textured warm plaster wall",
    }
  ),
  T(
    C1,
    "single-product",
    "philips-master-ledspot-expertcolor-gu10-cri97-analisis",
    "philips master ledspot expertcolor gu10 cri 97",
    "Philips Master LEDspot ExpertColor GU10 (CRI 97): Análisis y Opiniones",
    "Ponemos bajo la lupa el foco GU10 profesional de Philips con CRI 97 y regulación profunda: fidelidad de color, ángulos de 25°/36° y rivales en Amazon.",
    ["Philips Master LEDspot ExpertColor GU10 5.5W", "OSRAM Parathom Pro GU10 CRI 97", "Philips CorePro GU10 5W"]
  ),
  T(
    C1,
    "single-product",
    "philips-warmglow-led-e27-regulable-opiniones",
    "philips warmglow e27 opiniones",
    "Philips WarmGlow LED E27 Regulable (2700K a 2200K): Análisis",
    "Cómo funciona el efecto Dim-to-Warm de Philips WarmGlow al bajar el dimmer: compatibilidad con reguladores de pared, pros, contras y alternativas.",
    ["Philips WarmGlow LED E27 806 lm", "OSRAM Glowdim E27 Regulable", "Philips Hue White Ambiance E27"]
  ),
  T(
    C1,
    "single-product",
    "osram-vintage-1906-globe-g95-e27-analisis",
    "osram vintage 1906 globe g95 e27 opiniones",
    "OSRAM Vintage 1906 Globe G95 E27: Análisis de Diseño y Luz",
    "Reseña completa del globo decorativo OSRAM Vintage 1906 G95 en acabado oro y ahumado: lúmenes reales, temperatura 2400K y alternativas regulables.",
    ["OSRAM Vintage 1906 Globe G95 E27", "Philips LED Classic Giant G95 Ámbar", "Paulmann Vintage G95 Regulable"]
  ),
  T(
    C1,
    "single-product",
    "ledvance-substitube-t8-em-1200mm-analisis",
    "ledvance substitube t8 em 1200mm opiniones",
    "Ledvance SubstiTUBE T8 EM 1200 mm: Análisis, Instalación y Rivales",
    "Evaluamos el tubo LED Ledvance SubstiTUBE de 120 cm con cebador incluido: lúmenes reales, rendimiento en cocinas y garajes, y comparativa con Philips.",
    ["Ledvance SubstiTUBE T8 EM 1200mm 15W", "Philips CorePro LEDtube T8 1200mm", "V-TAC Tubo LED T8 18W"]
  ),
  // vs-comparison (2)
  T(
    C1,
    "vs-comparison",
    "philips-ultra-efficient-clase-a-vs-philips-led-classic",
    "philips ultra efficient vs philips led classic",
    "Philips Ultra Efficient Clase A vs LED Classic: ¿Compensa el Precio?",
    "Calculamos cuántos meses tarda en amortizarse la Philips Ultra Efficient (4W) frente a la Philips LED Classic (7W) según las horas diarias de encendido.",
    ["Philips LED Ultra Efficient E27 4W Clase A", "Philips LED Classic E27 7W 806 lm"]
  ),
  T(
    C1,
    "vs-comparison",
    "osram-ledvance-vs-philips-bombillas-led",
    "osram vs philips bombillas led",
    "OSRAM / Ledvance vs Philips LED: Comparativa de Calidad y Duración",
    "Enfrentamos a los dos gigantes de la iluminación en E27, GU10 y tubos T8: eficacia lm/W, CRI, comportamiento en reguladores y precio por pack.",
    ["Philips LED EyeComfort / Master", "OSRAM / Ledvance Superstar / Parathom"]
  ),
  // Cluster 1 Informational (22)
  I(
    C1,
    "cuantos-lumenes-por-metro-cuadrado-necesita-cada-habitacion",
    "cuantos lumenes por metro cuadrado necesita cada habitacion",
    "Cuántos Lúmenes por Metro Cuadrado Necesita Cada Habitación",
    "Tabla maestra UNE-EN e IES de lúmenes/m² (lux) para salón, cocina, dormitorio, baño, oficina y garaje, con fórmula paso a paso y corrección por altura.",
    ["Philips LED Ultra Efficient E27 840 lm"],
    { day1: true }
  ),
  I(
    C1,
    "diferencia-entre-lumenes-lux-candelas-y-vatios",
    "diferencia entre lumenes lux candelas y vatios",
    "Diferencia entre Lúmenes, Lux, Candelas y Vatios Explicada Fácil",
    "Aprende a interpretar cualquier caja de bombillas LED en 2 minutos: qué mide cada unidad fotométrica y por qué ya no debes comprar solo por vatios.",
    ["Philips LED Classic E27 EyeComfort"],
    { day1: true }
  ),
  I(
    C1,
    "guia-tipos-casquillos-bombillas-e27-e14-gu10-g9-r7s",
    "tipos de casquillos de bombillas",
    "Guía Completa de Tipos de Casquillos de Bombillas (E27 a T8)",
    "Identifica sin error tu casquillo o rosca antes de comprar: medidas exactas y voltajes de E27, E26, E14, GU10, MR16, G9, G4, R7s, B22 y T8.",
    ["Philips CorePro LEDspot GU10"],
    { day1: true }
  ),
  I(
    C1,
    "tabla-equivalencia-vatios-lumenes-halogena-led",
    "tabla equivalencia vatios lumenes led",
    "Tabla de Equivalencia Vatios a Lúmenes: Halógena, CFL y LED",
    "Convierte bombillas antiguas de 40W, 60W, 75W y 100W o halógenos de 50W a su equivalente exacto en lúmenes y vatios LED reales.",
    ["OSRAM Star A60 LED E27"]
  ),
  I(
    C1,
    "por-que-bombilla-led-queda-encendida-tenue-o-parpadea-apagada",
    "por que una bombilla led se queda encendida apagada",
    "Por Qué una Bombilla LED Queda Encendida Tenue o Parpadea Apagada",
    "Causas eléctricas reales (corriente residual inducida, piloto de neón, corte de neutro) y cómo solucionarlo definitivamente con condensador antiparpadeo.",
    ["Condensador Antiparpadeo LED / Philips LED"]
  ),
  I(
    C1,
    "como-calcular-consumo-electrico-bombillas-kwh-mes",
    "como calcular consumo electrico bombillas kwh",
    "Cómo Calcular el Consumo Eléctrico de tus Bombillas al Mes en kWh",
    "Fórmula simple para saber cuánto cuesta cada bombilla en tu factura en España (€) y Latinoamérica ($ USD) y cuánto ahorras al pasar a LED Clase A.",
    ["Philips LED Ultra Efficient E27 Clase A"]
  ),
  I(
    C1,
    "nueva-etiqueta-energetica-bombillas-led-clase-a",
    "nueva etiqueta energetica bombillas led",
    "Nueva Etiqueta Energética en Bombillas LED: Por Qué Casi Ninguna es A",
    "Explicamos el reescalado europeo de eficiencia luminosa en lm/W: por qué una LED buena es clase D o E y qué tecnología logran las Clase A reales.",
    ["Philips LED Ultra Efficient Clase A"]
  ),
  I(
    C1,
    "angulo-apertura-bombillas-focos-led-36-60-120",
    "angulo de apertura bombillas focos led",
    "Ángulo de Apertura en Focos LED (24°, 36°, 60°, 120°): Cuál Elegir",
    "Cómo afecta el ángulo de haz a las sombras del techo y al efecto foco de museo: tabla práctica según altura de techo y separación entre ojos de buey.",
    ["Philips Master LEDspot GU10"]
  ),
  I(
    C1,
    "que-es-cri-ra-indice-reproduccion-cromatica-iluminacion",
    "que es cri indice reproduccion cromatica",
    "Qué es el CRI (Ra) en Iluminación LED y Cuándo Importa CRI 90+",
    "Diferencia visual real entre CRI 80, CRI 90 y CRI 97 (valor R9 en tonos piel y madera) para no equivocarte en baños, cocinas, vestidores y comercios.",
    ["Philips Master LEDspot ExpertColor CRI 97"]
  ),
  I(
    C1,
    "como-sustituir-halogenos-mr16-12v-por-led-gu10-230v",
    "cambiar halogenos mr16 12v a led gu10 230v",
    "Cómo Cambiar Focos Halógenos MR16 (12V) por LED GU10 (230V)",
    "Paso a paso seguro para retirar el transformador antiguo, conectar portalámparas cerámicos GU10 a 230V y eliminar zumbidos y consumo fantasma.",
    ["Portalámparas Cerámico GU10 + Philips GU10"]
  ),
  I(
    C1,
    "por-que-zumban-parpadean-led-con-dimmer-regulador",
    "por que parpadean bombillas led con dimmer",
    "Por Qué Zumban o Parpadean las Bombillas LED con un Regulador Antiguo",
    "Diferencia entre reguladores Leading Edge (RL) y Trailing Edge (RC), carga mínima y cómo comprobar si tu bombilla es realmente dimmable.",
    ["Philips WarmGlow E27 Regulable"]
  ),
  I(
    C1,
    "como-cambiar-tubo-fluorescente-antiguo-a-tubo-led-t8",
    "como cambiar tubo fluorescente por tubo led",
    "Cómo Cambiar un Tubo Fluorescente Antiguo a Tubo LED T8 Paso a Paso",
    "Diferencia entre reactancia magnética con cebador (cambio en 1 minuto) y balasto electrónico (cableado directo a un extremo) sin provocar cortocircuitos.",
    ["Ledvance SubstiTUBE T8 EM 1200mm"]
  ),
  I(
    C1,
    "diferencia-voltaje-220v-e27-vs-110v-e26-espana-latam",
    "diferencia voltaje 220v e27 vs 110v e26",
    "Voltaje 220V E27 vs 110V E26 en España y Latinoamérica: Qué Revisar",
    "Guía imprescindible para evitar quemar bombillas importadas de Amazon: qué países usan 110–127V o 220–240V y cuándo funciona una LED multivoltaje.",
    ["Philips LED Multivoltaje / E27"]
  ),
  I(
    C1,
    "que-es-parpadeo-flicker-led-como-detectarlo-movil",
    "que es el flicker parpadeo bombillas led",
    "Qué es el Flicker (Parpadeo Invisible LED) y Cómo Detectarlo con tu Móvil",
    "Por qué algunas bombillas baratas provocan dolor de cabeza y fatiga visual aunque parezcan fijas, y el test de cámara lenta de 10 segundos.",
    ["Philips EyeComfort LED E27"]
  ),
  I(
    C1,
    "por-que-se-queman-rapido-bombillas-led-plafones-cerrados",
    "por que se queman rapido las bombillas led",
    "Por Qué se Queman Rápido las Bombillas LED en Plafones Cerrados",
    "El enemigo número uno del driver LED es el calor acumulado: cómo influyen la ventilación de la tulipa, la humedad del baño y el índice L70B50.",
    ["Philips Ultra Efficient LED E27"]
  ),
  I(
    C1,
    "como-influye-color-paredes-y-techo-en-lumenes-necesarios",
    "como influye color paredes en iluminacion",
    "Cómo Influye el Color de Paredes y Techos en los Lúmenes que Necesitas",
    "Tabla de factores de reflexión (LRV) para paredes blancas, grises, madera o ladrillo oscuro y cuánto debes aumentar la potencia lumínica real.",
    ["Philips LED E27 1521 lm"]
  ),
  I(
    C1,
    "formas-bulbo-bombillas-a60-c35-p45-g95-st64",
    "formas de bombillas a60 c35 g95 st64",
    "Formas de Bombilla Explicadas: A60, C35, P45, G95, G125 y ST64",
    "Guía de medidas en milímetros de cada silueta de bulbo para asegurarte de que la bombilla encaja dentro de tu lámpara o sobresale con estilo.",
    ["OSRAM Vintage 1906 G95 / ST64"]
  ),
  I(
    C1,
    "diferencia-led-smd-filamento-cog-y-cob",
    "diferencia led smd cob y filamento",
    "Diferencia entre Tecnología LED SMD, COB y Filamento COG",
    "Comparamos ángulo de emisión, disipación térmica, deslumbramiento y vida útil de los tres formatos de diodo presentes en bombillas y focos actuales.",
    ["OSRAM Vintage 1906 Filamento COG"]
  ),
  I(
    C1,
    "que-es-tecnologia-dim-to-warm-atenuacion-calida",
    "que es dim to warm bombillas",
    "Qué es Dim-to-Warm: Bombillas que se Vuelven Más Cálidas al Atenuar",
    "Cómo imitan la curva cálida de las incandescentes clásicas bajando de 2700K a 2200K y en qué se diferencian de una bombilla regulable estándar.",
    ["Philips WarmGlow LED E27"]
  ),
  I(
    C1,
    "como-sacar-casquillo-bombilla-roto-portalamparas",
    "como sacar casquillo bombilla roto",
    "Cómo Sacar un Casquillo de Bombilla Roto del Portalámparas sin Riesgo",
    "Protocolo de seguridad eléctrica paso a paso tras cortar la luz en el cuadro general y las 3 herramientas seguras para desenroscar la base metálica.",
    ["Philips LED Policarbonato Irrompible"]
  ),
  I(
    C1,
    "adaptadores-casquillo-e14-e27-gu10-cuando-son-seguros",
    "adaptadores de casquillo e14 a e27 seguridad",
    "Adaptadores de Casquillo (E14 a E27, GU10): Cuándo Son Seguros",
    "Cuándo conviene usar un convertidor cerámico certificado y cuándo supone un riesgo de sobrepeso, exceso de temperatura o mal contacto eléctrico.",
    ["Philips LED E14 806 lm Compacta"]
  ),
  I(
    C1,
    "como-reciclar-bombillas-led-fluorescentes-y-bajo-consumo",
    "donde tirar y reciclar bombillas led y fluorescentes",
    "Cómo y Dónde Reciclar Bombillas LED, Tubos Fluorescentes y CFL",
    "Por qué las bombillas bajo consumo contienen mercurio, qué hacer si se rompe una en casa y cómo desechar LED y halógenas correctamente.",
    ["Philips Ultra Efficient 50.000 h"]
  ),

  // =========================================================================
  // CLUSTER 2: BOMBILLAS E ILUMINACIÓN INTELIGENTE (31 Trans + 20 Info = 51)
  // =========================================================================
  // top-ranking (3)
  T(
    C2,
    "top-ranking",
    "mejores-bombillas-inteligentes-calidad-precio",
    "mejores bombillas inteligentes calidad precio",
    "Mejores Bombillas Inteligentes Calidad-Precio: Top Amazon",
    "Comparativa actualizada de las bombillas smart más fiables en Amazon: TP-Link Tapo L535E Matter, Philips Hue, WiZ, Govee y Xiaomi para Alexa y HomeKit.",
    ["TP-Link Tapo L535E Matter", "Philips Hue White & Color E27", "WiZ A60 E27 RGBIC", "Govee H6008 Matter", "Xiaomi Smart LED Bulb Essential"],
    {
      img: "Smart LED E27 bulb illuminating a modern Scandinavian living room corner with a subtle warm amber and soft indigo accent glow beside a sleek minimalist table lamp",
    }
  ),
  T(
    C2,
    "top-ranking",
    "mejores-sistemas-domotica-iluminacion-alexa-google-home",
    "mejores sistemas iluminacion inteligente alexa google home",
    "Mejores Ecosistemas de Iluminación Inteligente para Casa Completa",
    "Comparamos ecosistemas completos de bombillas, interruptores y sensores para toda la vivienda: Philips Hue, TP-Link Tapo, Aqara Zigbee y WiZ.",
    ["Philips Hue Kit Inicio Bridge", "TP-Link Tapo Ecosistema Matter", "Aqara Hub M3 + Interruptores H1", "WiZ SpaceSense Wi-Fi"],
    { day1: true }
  ),
  T(
    C2,
    "top-ranking",
    "mejores-bombillas-inteligentes-baratas-menos-25-euros",
    "mejores bombillas inteligentes baratas",
    "Mejores Bombillas Inteligentes Baratas (Packs Menos de 25 € / $)",
    "Selección de packs ahorro económicos de 2 y 4 bombillas Wi-Fi fiables sin puente: Tapo L530E, Tapo L510E, Govee y Garza Smart.",
    ["TP-Link Tapo L530E Pack 2", "TP-Link Tapo L510E Pack 2", "Govee H6008 Pack 2", "Garza Smart Wi-Fi E27"],
    { day1: true }
  ),
  // brand (5)
  T(
    C2,
    "brand",
    "mejores-bombillas-luces-philips-hue-guia-gama",
    "mejores bombillas philips hue",
    "Mejores Bombillas y Luces Philips Hue: Guía de Toda la Gama",
    "Diferencias exactas entre Philips Hue White, White Ambiance y White & Color (800 vs 1100 vs 1600 lm), Bluetooth vs Bridge y modelos estrella en Amazon.",
    ["Philips Hue White & Color E27 1100lm", "Philips Hue White Ambiance E27", "Philips Hue GU10 Color", "Philips Hue Bridge", "Philips Hue Go V2"],
    { day1: true }
  ),
  T(
    C2,
    "brand",
    "catalogo-iluminacion-tp-link-tapo-cual-elegir",
    "bombillas tp-link tapo comparativa modelos",
    "Iluminación TP-Link Tapo: Comparativa de Modelos L510E a L930-5",
    "Guía definitiva del catálogo Tapo en Amazon: diferencias entre L510E, L530E, L535E Matter, L630 GU10, tiras L920/L930 e interruptor dimmer S505D.",
    ["TP-Link Tapo L510E", "TP-Link Tapo L530E", "TP-Link Tapo L535E Matter", "TP-Link Tapo L630 GU10", "TP-Link Tapo S505D"]
  ),
  T(
    C2,
    "brand",
    "mejores-bombillas-inteligentes-wiz-spacesense",
    "mejores bombillas wiz opiniones",
    "Mejores Bombillas Inteligentes WiZ (Signify): Análisis y SpaceSense",
    "Todo sobre las bombillas Wi-Fi de Signify sin puente: detección de movimiento SpaceSense, modos circadianos y mejores modelos E27, E14 y GU10.",
    ["WiZ A60 E27 RGBIC", "WiZ C37 E14 Vela Color", "WiZ GU10 Color", "WiZ Filamento ST64 Ámbar"]
  ),
  T(
    C2,
    "brand",
    "mejores-bombillas-lamparas-inteligentes-xiaomi-yeelight",
    "mejores bombillas y lamparas xiaomi yeelight",
    "Mejores Bombillas y Lámparas Inteligentes Xiaomi y Yeelight",
    "Analizamos el ecosistema de iluminación Mi Home / Yeelight disponible en Amazon: bombillas Essential, barra de monitor, flexo 1S y plafones Arwen.",
    ["Xiaomi Smart LED Bulb Essential", "Xiaomi Mi Computer Monitor Light Bar", "Xiaomi Mi LED Desk Lamp 1S", "Yeelight Arwen 450S"]
  ),
  T(
    C2,
    "brand",
    "mejores-bombillas-interruptores-aqara-meross-sonoff",
    "iluminacion inteligente aqara meross sonoff",
    "Iluminación Domótica Aqara, Meross y Sonoff: Guía para HomeKit y Zigbee",
    "Comparamos las tres marcas favoritas para automatización local: interruptores sin neutro Aqara H1, bombillas HomeKit Meross MSL120 y relés Sonoff ZBMINIL2.",
    ["Aqara Smart Wall Switch H1", "Aqara LED Bulb T1", "Meross MSL120 Matter", "Sonoff ZBMINIL2 Extreme"]
  ),
  // product-type (7)
  T(
    C2,
    "product-type",
    "mejores-interruptores-inteligentes-sin-neutro",
    "mejores interruptores inteligentes sin neutro",
    "Mejores Interruptores Inteligentes Sin Neutro (Zigbee y Wi-Fi)",
    "Automatiza las luces de viviendas antiguas sin pasar cable azul: comparamos Aqara H1, Tapo S210/S220, Sonoff ZBMINIL2 y Meross con esquema real.",
    ["Aqara Smart Wall Switch H1 Sin Neutro", "TP-Link Tapo S210 / S220", "Sonoff ZBMINIL2 Extreme", "BSEED Zigbee Sin Neutro"],
    {
      img: "Sleek matte white minimalist smart wall light switch installed cleanly on a smooth architectural interior wall with a soft warm ambient light reflection",
    }
  ),
  T(
    C2,
    "product-type",
    "mejores-bombillas-inteligentes-matter-thread",
    "mejores bombillas inteligentes matter thread",
    "Mejores Bombillas Inteligentes con Matter y Thread (Control Local)",
    "Selección de bombillas compatibles con el estándar universal Matter para unificar Apple Home, Alexa y Google Home sin apps cerradas.",
    ["TP-Link Tapo L535E Matter", "Nanoleaf Essentials Matter Thread E27", "Govee H6008 Matter", "Meross MSL120 Matter"]
  ),
  T(
    C2,
    "product-type",
    "mejores-bombillas-inteligentes-apple-homekit-sin-hub",
    "mejores bombillas inteligentes apple homekit sin hub",
    "Mejores Bombillas Inteligentes para Apple HomeKit Sin Puente",
    "Controla tus luces desde Siri y la app Casa de iPhone sin comprar hub extra: comparativa de Nanoleaf Thread, Tapo L535E Matter y Meross.",
    ["Nanoleaf Essentials Matter Thread", "TP-Link Tapo L535E Matter", "Meross MSL120 HomeKit", "WiZ Matter E27"]
  ),
  T(
    C2,
    "product-type",
    "mejores-focos-gu10-inteligentes-wifi-zigbee",
    "mejores focos gu10 inteligentes",
    "Mejores Focos GU10 Inteligentes (Philips Hue, Tapo L630 y WiZ)",
    "Comparativa de ojos de buey GU10 inteligentes regulables y RGB para salones y cocinas: lúmenes reales, profundidad del foco y sincronización en grupo.",
    ["Philips Hue White & Color GU10", "TP-Link Tapo L630 GU10", "WiZ GU10 Color Wi-Fi", "Ledvance Smart+ GU10 Zigbee"]
  ),
  T(
    C2,
    "product-type",
    "mejores-bombillas-e14-inteligentes-vela-alexa",
    "mejores bombillas e14 inteligentes vela",
    "Mejores Bombillas E14 Inteligentes Tipo Vela y Esférica (Alexa/Home)",
    "Comparamos las bombillas inteligentes de casquillo fino E14 más compactas y luminosas en Amazon: Philips Hue E14, WiZ C37, Meross y Ledvance.",
    ["Philips Hue White & Color E14 Vela", "WiZ E14 Vela Color", "Ledvance Smart+ E14 WiFi", "Meross E14 Smart Candle"]
  ),
  T(
    C2,
    "product-type",
    "mejores-reguladores-dimmer-wifi-zigbee-led",
    "mejores reguladores dimmer wifi zigbee led",
    "Mejores Reguladores Dimmer Inteligentes Wi-Fi y Zigbee para LED",
    "Regula lámparas convencionales o grupos de focos empotrados desde la pared y el móvil: análisis de Tapo S505D, Shelly Dimmer 2 y módulos Zigbee.",
    ["TP-Link Tapo S505D Matter Dimmer", "Shelly Dimmer 2", "Sonoff D1 Smart Dimmer", "Moes Zigbee Rotary Dimmer"]
  ),
  T(
    C2,
    "product-type",
    "mejores-reles-inteligentes-ocultos-cajas-interruptor",
    "mejores reles inteligentes ocultos luces",
    "Mejores Relés Inteligentes Ocultos para Mantener tus Interruptores",
    "Haz inteligentes tus luces sin cambiar los marcos ni mecanismos de pared: comparamos Sonoff ZBMINIL2, Shelly 1 Mini Gen3, Aqara T1 y Philips Hue Wall Switch.",
    ["Sonoff ZBMINIL2 Extreme", "Shelly 1 Mini Gen3", "Philips Hue Módulo Interruptor Pared", "Aqara Single Switch Module T1"]
  ),
  // single-product (11)
  T(
    C2,
    "single-product",
    "tp-link-tapo-l530e-analisis-opiniones",
    "tp-link tapo l530e opiniones analisis",
    "TP-Link Tapo L530E: Análisis, Especificaciones y Opiniones Reales",
    "Evaluamos a fondo la bombilla inteligente superventas Tapo L530E (806 lm Wi-Fi): calidad del blanco, colores, consumo en reposo y rivales directos.",
    ["TP-Link Tapo L530E", "TP-Link Tapo L535E Matter", "WiZ A60 E27 Color"],
    { day1: true }
  ),
  T(
    C2,
    "single-product",
    "tp-link-tapo-l535e-matter-analisis-opiniones",
    "tp-link tapo l535e matter opiniones",
    "TP-Link Tapo L535E Matter (1055 lm): Análisis y Comparativa",
    "Reseña técnica de la Tapo L535E con certificación Matter, 1055 lúmenes reales y medición energética: cuándo compensa pagar un poco más sobre la L530E.",
    ["TP-Link Tapo L535E Matter", "TP-Link Tapo L530E", "Nanoleaf Essentials Matter E27"],
    { day1: true }
  ),
  T(
    C2,
    "single-product",
    "tp-link-tapo-l630-gu10-analisis",
    "tp-link tapo l630 gu10 opiniones",
    "TP-Link Tapo L630 GU10: Análisis del Foco Inteligente Multicolor",
    "Probamos el foco GU10 Wi-Fi de TP-Link Tapo (350 lm, 2200K–6500K): rendimiento en techos de cocina y salón, agrupación y comparativa con Hue GU10.",
    ["TP-Link Tapo L630 GU10", "Philips Hue GU10 Color", "WiZ GU10 Color"]
  ),
  T(
    C2,
    "single-product",
    "tp-link-tapo-s505d-dimmer-matter-analisis",
    "tp-link tapo s505d dimmer opiniones",
    "TP-Link Tapo S505D (Dimmer Matter): Análisis e Instalación",
    "Evaluamos el interruptor atenuador inteligente Tapo S505D compatible con Matter: requisitos de cable neutro, compatibilidad LED y alternativas.",
    ["TP-Link Tapo S505D Matter", "Shelly Dimmer 2", "Kasa Smart HS220 Dimmer"]
  ),
  T(
    C2,
    "single-product",
    "philips-hue-white-color-ambiance-e27-1100lm-analisis",
    "philips hue white and color ambiance e27 1100 lm",
    "Philips Hue White & Color Ambiance E27 (1100 lm): Análisis a Fondo",
    "¿Justifica su precio la bombilla estrella de Philips Hue? Analizamos su brillo de 1100 lm, atenuación ultrabaja, Zigbee/Bluetooth y rivales.",
    ["Philips Hue White & Color E27 1100lm", "TP-Link Tapo L535E Matter", "WiZ A60 E27 RGBIC"]
  ),
  T(
    C2,
    "single-product",
    "philips-hue-bridge-analisis-cuando-es-necesario",
    "philips hue bridge para que sirve analisis",
    "Philips Hue Bridge: Qué Desbloquea y Cuándo Merece la Pena Comprarlo",
    "Análisis del puente Zigbee de Philips Hue: límite de 50 luces, soporte Matter/HomeKit, sincronización TV y cuándo basta usar solo Bluetooth.",
    ["Philips Hue Bridge", "Philips Hue Kit Inicio 2 Bombillas", "Aqara Hub M3"]
  ),
  T(
    C2,
    "single-product",
    "philips-hue-dimmer-switch-v2-opiniones",
    "philips hue dimmer switch v2 opiniones",
    "Philips Hue Dimmer Switch V2: Análisis del Mando Magnético de Pared",
    "Reseña del interruptor inalámbrico de Philips Hue: instalación sin cables sobre el interruptor clásico, escenas con un clic, batería y alternativas.",
    ["Philips Hue Dimmer Switch V2", "Philips Hue Tap Dial Switch", "Philips Hue Módulo Interruptor Pared"]
  ),
  T(
    C2,
    "single-product",
    "xiaomi-smart-led-bulb-essential-analisis",
    "xiaomi smart led bulb essential opiniones",
    "Xiaomi Smart LED Bulb Essential (950 lm): Análisis y Opiniones",
    "Analizamos la bombilla inteligente más popular de Xiaomi (White & Color, 9W, 950 lm): integración con Mi Home, Alexa, puntos fuertes y carencias.",
    ["Xiaomi Smart LED Bulb Essential", "TP-Link Tapo L530E", "WiZ A60 E27"]
  ),
  T(
    C2,
    "single-product",
    "wiz-a60-e27-rgbic-spacesense-analisis",
    "wiz a60 e27 opiniones spacesense",
    "WiZ A60 E27 Color con SpaceSense: Análisis Real Sin Puente",
    "Evaluamos la bombilla inteligente WiZ de Signify: calidad de luz circadiana, función SpaceSense que detecta movimiento por Wi-Fi y comparativa con Tapo.",
    ["WiZ A60 E27 Color", "TP-Link Tapo L535E Matter", "Philips Hue White & Color"]
  ),
  T(
    C2,
    "single-product",
    "nanoleaf-essentials-matter-thread-e27-analisis",
    "nanoleaf essentials matter thread e27 opiniones",
    "Nanoleaf Essentials Matter Thread E27: Análisis para Apple Home",
    "Reseña técnica de la bombilla con protocolo Thread y Matter de Nanoleaf: velocidad de respuesta local, requisitos de Border Router y rivales.",
    ["Nanoleaf Essentials Matter Thread E27", "TP-Link Tapo L535E Matter", "Philips Hue E27"]
  ),
  T(
    C2,
    "single-product",
    "sonoff-zbminil2-extreme-sin-neutro-analisis",
    "sonoff zbminil2 extreme analisis opiniones",
    "Sonoff ZBMINIL2 Extreme (Sin Neutro): Análisis e Instalación en Caja",
    "Probamos el micro relé Zigbee sin cable neutro más vendido en Amazon: tamaño ultracompacto, funcionamiento sin bypass y comparativa con Shelly.",
    ["Sonoff ZBMINIL2 Extreme", "Shelly 1 Mini Gen3", "Aqara Single Switch T1"]
  ),
  // vs-comparison (5)
  T(
    C2,
    "vs-comparison",
    "philips-hue-vs-tp-link-tapo",
    "philips hue vs tp-link tapo",
    "Philips Hue vs TP-Link Tapo: Comparativa Real y Cuál Comprar",
    "Enfrentamos al líder premium Zigbee frente al rey calidad-precio Wi-Fi/Matter en brillo, atenuación mínima, coste para 10 bombillas y estabilidad.",
    ["Philips Hue White & Color E27", "TP-Link Tapo L535E / L530E"],
    {
      img: "Split lighting design comparison showing a minimalist dining nook lit by rich warm smart ceiling globes and wireless wall dimmer control in evening ambience",
    }
  ),
  T(
    C2,
    "vs-comparison",
    "tp-link-tapo-l530e-vs-tapo-l535e-matter",
    "tapo l530e vs tapo l535e",
    "TP-Link Tapo L530E vs Tapo L535E Matter: Diferencias y Cuál Elegir",
    "Comparamos 806 lm vs 1055 lm, compatibilidad Apple Home vía Matter, consumo y precio de las dos bombillas inteligentes más vendidas de TP-Link.",
    ["TP-Link Tapo L530E (806 lm)", "TP-Link Tapo L535E Matter (1055 lm)"],
    {
      img: "Two glowing smart LED bulbs side by side on a clean walnut shelf contrasting cozy 2700K warm white against crisp 4000K neutral white illumination",
    }
  ),
  T(
    C2,
    "vs-comparison",
    "philips-hue-vs-wiz-comparativa-signify",
    "philips hue vs wiz diferencias",
    "Philips Hue vs WiZ: Diferencias entre las Dos Marcas de Signify",
    "Ambas pertenecen a Signify, pero una usa Zigbee + Bridge y la otra Wi-Fi + SpaceSense. Descubre cuál encaja mejor con tu presupuesto y domótica.",
    ["Philips Hue White & Color", "WiZ A60 E27 Color"]
  ),
  T(
    C2,
    "vs-comparison",
    "philips-hue-vs-govee-iluminacion-inteligente",
    "philips hue vs govee comparativa",
    "Philips Hue vs Govee: Estabilidad Domótica frente a Efectos RGBIC",
    "Comparamos bombillas, tiras LED y sincronización TV de Philips Hue y Govee: cuándo gana Hue en fiabilidad y cuándo arrasa Govee en precio y efectos.",
    ["Philips Hue Ecosistema", "Govee Iluminación RGBIC Matter"]
  ),
  T(
    C2,
    "vs-comparison",
    "sonoff-zbminil2-vs-shelly-dimmer-2",
    "sonoff zbminil2 vs shelly dimmer 2",
    "Sonoff ZBMINIL2 vs Shelly Dimmer 2: Qué Relé Oculto Elegir",
    "Duelo técnico entre el relé Zigbee sin neutro de Sonoff y el atenuador Wi-Fi de Shelly: espacio en caja de mecanismo, dimming y control local.",
    ["Sonoff ZBMINIL2 Extreme", "Shelly Dimmer 2"]
  ),
  // Cluster 2 Informational (20)
  I(
    C2,
    "bombillas-inteligentes-vs-interruptores-inteligentes-cual-elegir",
    "bombillas inteligentes vs interruptores inteligentes",
    "Bombillas Inteligentes vs Interruptores o Relés: Qué Conviene Más",
    "Guía de decisión práctica según el número de focos por circuito, presupuesto, necesidad de cambiar Kelvin/colores y convivencia en familia.",
    ["TP-Link Tapo L535E Matter / Sonoff ZBMINIL2"],
    { day1: true }
  ),
  I(
    C2,
    "wifi-vs-zigbee-vs-matter-thread-iluminacion-inteligente",
    "wifi vs zigbee vs matter thread bombillas",
    "Wi-Fi vs Zigbee vs Matter y Thread en Iluminación Inteligente",
    "Comparamos latencia, red en malla, límite de dispositivos en el router doméstico y consumo en reposo para elegir el protocolo adecuado desde el principio.",
    ["Philips Hue Bridge / Nanoleaf Thread"],
    { day1: true }
  ),
  I(
    C2,
    "como-evitar-que-apaguen-interruptor-bombilla-inteligente",
    "interruptor apagado bombilla inteligente solucion",
    "Qué Pasa si Apagan el Interruptor de una Bombilla Inteligente (4 Soluciones)",
    "Desde tapas magnéticas y mandos inalámbricos hasta módulos de pared y relés en modo desacoplado para que tus bombillas smart nunca pierdan conexión.",
    ["Philips Hue Dimmer Switch V2"],
    { day1: true }
  ),
  I(
    C2,
    "como-saber-si-tengo-cable-neutro-en-interruptor",
    "como saber si tengo cable neutro interruptor",
    "Cómo Saber si Hay Cable Neutro en tu Interruptor (y Opciones sin Neutro)",
    "Aprende a identificar los colores de cables en instalaciones de España y Latinoamérica con seguridad y cómo domotizar sin neutro ni parpadeos.",
    ["Aqara Smart Wall Switch H1 Sin Neutro"]
  ),
  I(
    C2,
    "que-es-matter-en-iluminacion-inteligente-como-funciona",
    "que es matter en bombillas inteligentes",
    "Qué es Matter en Iluminación Inteligente y Cómo Unifica tus Luces",
    "Explicación práctica de Matter sobre Wi-Fi y Thread: qué hub controlador necesitas ya en casa (Echo, Apple TV, Nest) y ventajas del control local.",
    ["TP-Link Tapo L535E Matter"]
  ),
  I(
    C2,
    "cuanto-consume-una-bombilla-inteligente-apagada-standby",
    "cuanto consume bombilla inteligente apagada",
    "Cuánto Consume una Bombilla Inteligente Apagada en Standby al Año",
    "Cálculo real en kWh y euros/dólares del consumo en espera (0,3W–0,5W) al tener 10, 20 o 30 bombillas Wi-Fi o Zigbee instaladas en toda la vivienda.",
    ["TP-Link Tapo L535E con Medidor Consumo"]
  ),
  I(
    C2,
    "por-que-bombilla-wifi-no-conecta-router-24ghz-solucion",
    "bombilla inteligente wifi no se conecta solucion",
    "Por Qué una Bombilla Inteligente Wi-Fi No se Conecta al Router (Solución)",
    "Cómo resolver conflictos de doble banda 2.4 GHz / 5 GHz (Band Steering), cifrado WPA3, aislamiento AP y secuencia exacta de reseteo de fábrica.",
    ["TP-Link Tapo L530E"]
  ),
  I(
    C2,
    "como-crear-rutinas-simulacion-presencia-luces-vacaciones",
    "simulacion presencia luces inteligentes vacaciones",
    "Cómo Configurar Simulación de Presencia con Luces Inteligentes en Vacaciones",
    "Crea encendidos aleatorios creíbles al anochecer con Alexa, Google Home, Tapo o Philips Hue sin parecer un temporizador mecánico repetitivo.",
    ["TP-Link Tapo L535E / Philips Hue"]
  ),
  I(
    C2,
    "como-agrupar-varias-bombillas-en-alexa-google-apple-home",
    "como agrupar bombillas inteligentes alexa google home",
    "Cómo Agrupar Varias Bombillas de una Misma Lámpara en Alexa y Home",
    "Configura grupos sincronizados sin retardo tipo efecto palomitas para lámparas de varios casquillos E14 o techos con 6 focos GU10.",
    ["TP-Link Tapo L630 GU10"]
  ),
  I(
    C2,
    "diferencia-rgb-rgbw-rgbww-y-rgbic-iluminacion",
    "diferencia entre rgb rgbw rgbww y rgbic",
    "Diferencia entre RGB, RGBW, RGBWW y RGBIC en Bombillas y Tiras LED",
    "Por qué las bombillas RGB puras generan un blanco azulado artificial y por qué los diodos blancos cálidos y fríos dedicados (RGBWW) marcan la diferencia.",
    ["Govee H6008 RGBWW / Philips Hue"]
  ),
  I(
    C2,
    "como-configurar-comportamiento-tras-corte-luz-bombillas",
    "bombillas inteligentes se encienden tras corte de luz",
    "Cómo Evitar que las Bombillas Inteligentes se Enciendan Tras un Corte de Luz",
    "Activa el ajuste Power-On Behavior (Último Estado o Apagado) en Philips Hue, Tapo, WiZ, Xiaomi y Govee para no despertarte a las 3 AM.",
    ["Philips Hue White & Color"]
  ),
  I(
    C2,
    "iluminacion-circadiana-automatica-como-programarla",
    "como programar iluminacion circadiana casa",
    "Iluminación Circadiana (HCL): Cómo Programar tus Luces Según el Sol",
    "Configura transiciones automáticas de 4000K por la mañana a 2200K al anochecer con Apple Adaptive Lighting, Hue Natural Light y WiZ Circadian.",
    ["Philips Hue White Ambiance / WiZ"]
  ),
  I(
    C2,
    "necesito-puente-philips-hue-bridge-o-basta-bluetooth",
    "necesito philips hue bridge o bluetooth",
    "¿Necesitas el Philips Hue Bridge o Basta con Bluetooth / Echo Zigbee?",
    "Tabla clara de funciones que funcionan sin puente frente a las que requieren obligatoriamente el Hue Bridge (control fuera de casa, rutinas, Sync, Matter).",
    ["Philips Hue Bridge"]
  ),
  I(
    C2,
    "controlar-luces-inteligentes-con-botones-fisicos-invitados",
    "botones inalambricos para luces inteligentes",
    "Cómo Controlar Luces Inteligentes con Botones Físicos para Invitados y Niños",
    "Mantén la comodidad instantánea de pulsar un interruptor sin sacar el móvil usando mandos Zigbee/Matter programables por pulsación simple, doble o larga.",
    ["Philips Hue Dimmer Switch V2 / Tapo S200B"]
  ),
  I(
    C2,
    "como-integrar-bombillas-zigbee-home-assistant-control-local",
    "bombillas zigbee home assistant zigbee2mqtt",
    "Cómo Integrar Iluminación Inteligente en Home Assistant 100% Local",
    "Ventajas de usar Zigbee2MQTT o ZHA con coordinador USB frente a la nube del fabricante: velocidad instantánea, privacidad y cero caídas por internet.",
    ["Sonoff ZBMINIL2 / Aqara T1"]
  ),
  I(
    C2,
    "enchufe-inteligente-para-lamparas-tradicionales-cuando-conviene",
    "enchufe inteligente para lampara de pie o mesa",
    "Cuándo Usar un Enchufe Inteligente para Automatizar Lámparas Clásicas",
    "Ideal para lámparas de filamento múltiples, guirnaldas o flexos con bombilla integrada: límites de carga y medición real con Tapo P110.",
    ["TP-Link Tapo P110 Medidor Energía"]
  ),
  I(
    C2,
    "como-sincronizar-luces-con-musica-y-juegos-pc-sin-retraso",
    "sincronizar luces led con musica y juegos pc",
    "Cómo Sincronizar Luces Inteligentes con Juegos de PC y Música Sin Latencia",
    "Comparamos la captura por micrófono interno frente a la integración directa por software (Hue Sync PC, Razer Chroma, Govee Desktop y DreamView).",
    ["Govee Flow Plus H6056 / Philips Hue Play"]
  ),
  I(
    C2,
    "como-automatizar-luces-con-sensores-puerta-y-lux",
    "automatizar luces con sensor de puerta y lux",
    "Cómo Encender Luces Automáticamente al Abrir Puertas Solo de Noche",
    "Combina sensores de apertura magnéticos con la condición de atardecer o sensor de lux para automatizar recibidores, despensas y vestidores.",
    ["TP-Link Tapo T110 + Tapo L535E"]
  ),
  I(
    C2,
    "es-seguro-domotizar-conmutada-pasillo-reles-inteligentes",
    "domotizar conmutada pasillo interruptor inteligente",
    "Cómo Domotizar una Conmutada o Cruzamiento de Pasillo y Dormitorio",
    "Esquema claro para instalar un solo relé oculto en la caja donde sale el retorno de lámpara sin romper la funcionalidad de los 2 o 3 interruptores existentes.",
    ["Sonoff ZBMINIL2 / Shelly 1 Mini Gen3"]
  ),
  I(
    C2,
    "cuantas-bombillas-wifi-aguanta-router-domestico",
    "cuantas bombillas wifi soporta un router",
    "Cuántas Bombillas Inteligentes Wi-Fi Soporta tu Router sin Saturarse",
    "Cuándo empezar a notar desconexiones en routers de operadora (20–30 dispositivos IoT) y cómo dar el salto a Zigbee, Thread o red Wi-Fi Mesh.",
    ["Philips Hue Bridge / TP-Link Tapo"]
  ),

  // =========================================================================
  // CLUSTER 3: TIRAS LED, RGBIC Y AMBILIGHT TV (25 Trans + 16 Info = 41)
  // =========================================================================
  // top-ranking (3)
  T(
    C3,
    "top-ranking",
    "mejores-tiras-led-inteligentes-rgbic",
    "mejores tiras led inteligentes rgbic",
    "Mejores Tiras LED Inteligentes RGBIC: Comparativa Top Amazon",
    "Analizamos las tiras LED inteligentes mejor valoradas en Amazon: Govee M1 Matter, Govee COB Pro, Philips Hue Lightstrip Plus y TP-Link Tapo L930-5.",
    ["Govee M1 Matter H61E1", "Govee COB Strip Light Pro H61F5", "Philips Hue Lightstrip Plus V4", "TP-Link Tapo L930-5", "Govee RGBIC Pro H619A"],
    {
      img: "Continuous indirect LED strip light glowing smoothly along a modern recessed architectural living room ceiling cove casting rich warm and subtle sunset accent reflections",
    }
  ),
  T(
    C3,
    "top-ranking",
    "mejores-sistemas-ambilight-tv-cualquier-televisor",
    "mejores sistemas ambilight tv",
    "Mejores Sistemas Ambilight para Cualquier Televisor (Cámara vs HDMI)",
    "Comparamos los kits de retroiluminación sincronizada para TV de 55 a 85 pulgadas: Govee Envisual T2, TV Backlight 3 Lite, Nanoleaf 4D y Hue Sync Box 8K.",
    ["Govee Envisual TV Backlight T2 H605C", "Govee TV Backlight 3 Lite H6099", "Govee AI Sync Box Kit 2", "Philips Hue Play Gradient + Sync Box 8K", "Nanoleaf 4D Screen Mirror Kit"],
    { day1: true }
  ),
  T(
    C3,
    "top-ranking",
    "mejores-paneles-barras-led-gaming-pared",
    "mejores paneles y barras led gaming pared",
    "Mejores Paneles LED Modulares y Barras de Luz para Setup Gaming",
    "Selección de paneles hexagonales, líneas geométricas y barras de escritorio sincronizables: Nanoleaf Shapes/Lines, Govee Glide Hexa y Hue Play Bars.",
    ["Nanoleaf Shapes Hexagons", "Nanoleaf Lines 60 Degrees", "Govee Glide Hexa Pro", "Govee Flow Plus Light Bars H6056", "Philips Hue Play Light Bars"],
    { day1: true }
  ),
  // brand (2)
  T(
    C3,
    "brand",
    "mejores-tiras-led-luces-govee-comparativa-modelos",
    "mejores tiras led govee modelos",
    "Mejores Tiras LED Govee: Diferencias entre H618A, H619A, M1 y COB",
    "Descifra los códigos de modelo de Govee en Amazon para no equivocarte: recubrimiento de silicona, densidad de 60 LEDs/m, Matter y tecnología RGBIC+.",
    ["Govee H618A RGBIC Básica", "Govee H619A RGBIC Pro", "Govee M1 H61E1 Matter", "Govee COB Strip Pro H61F5"]
  ),
  T(
    C3,
    "brand",
    "mejores-paneles-tiras-nanoleaf-shapes-lines-4d",
    "mejores luces nanoleaf shapes lines 4d",
    "Mejores Luces Nanoleaf en Amazon: Shapes, Lines, Blocks y Kit 4D",
    "Guía completa de compra de Nanoleaf: cómo funcionan sus módulos táctiles, integración con Thread/Matter y cuándo compensa frente a Govee.",
    ["Nanoleaf Shapes Triangles/Hexagons", "Nanoleaf Lines Smarter Kit", "Nanoleaf 4D Screen Mirror Kit", "Nanoleaf Essentials Lightstrip Matter"]
  ),
  // product-type (6)
  T(
    C3,
    "product-type",
    "mejores-tiras-led-cob-24v-sin-puntos",
    "mejores tiras led cob 24v sin puntos",
    "Mejores Tiras LED COB 24V Sin Puntos Visibles (Blanco y RGBIC)",
    "Haz lineal tu iluminación sin puntos visibles: analizamos las tiras FCOB 24V de BTF-Lighting CRI 90+, Govee COB Strip Pro y opciones regulables.",
    ["BTF-Lighting FCOB 24V CRI 90+", "Govee COB Strip Light Pro H61F5", "PAUTIX Tira LED COB 24V Regulable", "Paulmann Tira LED COB"],
    {
      img: "Close-up architectural detail of a spotless continuous 24V COB LED light strip glowing inside a brushed aluminum diffuser profile under a floating modern kitchen cabinet",
    }
  ),
  T(
    C3,
    "product-type",
    "mejores-tiras-led-blancas-cri90-encimera-cocina",
    "mejores tiras led blancas cri 90 cocina",
    "Mejores Tiras LED Blancas CRI 90+ para Encimera de Cocina y Foseado",
    "Comparamos tiras LED monocolor y CCT (2700K–6500K) de alta potencia 24V y CRI 90+ ideales para trabajar en encimeras y foseados arquitectónicos.",
    ["BTF-Lighting FCOB CCT 24V CRI 90+", "PAUTIX COB 24V Blanco Neutro 4000K", "Philips Hue Lightstrip Plus V4", "Ledvance LED Strip Performance"]
  ),
  T(
    C3,
    "product-type",
    "mejores-tiras-led-exterior-impermeables-ip65-ip67",
    "mejores tiras led exterior impermeables ip65 ip67",
    "Mejores Tiras LED Impermeables IP65 e IP67 para Exterior y Baño",
    "Qué tiras LED resisten lluvia directa, sol y humedad en terrazas, pérgolas y duchas: Govee Outdoor Strip, Philips Hue Outdoor y 24V silicona IP67.",
    ["Govee Outdoor LED Strip Lights IP65", "Philips Hue Lightstrip Outdoor IP67", "BTF-Lighting COB IP67 24V", "Novostella Tira LED Exterior IP65"]
  ),
  T(
    C3,
    "product-type",
    "mejores-perfiles-aluminio-difusor-tiras-led",
    "mejores perfiles aluminio difusor tiras led",
    "Mejores Perfiles de Aluminio con Difusor Opal para Tiras LED",
    "Guía de compra de canales de aluminio de superficie, esquina 45° y empotrables en pladur para disipar calor y conseguir un haz continuo profesional.",
    ["Muzata Canal Aluminio U108 Sin Puntos", "Muzata Perfil Esquina V101 45°", "Paulmann Perfil Aluminio Delta", "LUKYBO Kit 10 Perfiles Aluminio 1m"]
  ),
  T(
    C3,
    "product-type",
    "mejores-tiras-neon-led-flexible-pared-setup",
    "mejores tiras neon led flexible pared",
    "Mejores Tiras Neón LED Flexibles Inteligentes para Decorar Paredes",
    "Crea formas orgánicas y siluetas luminosas sin puntos LED: comparamos Govee Neon Rope Light 2 Matter, Philips Hue Ambiance Gradient y opciones 24V.",
    ["Govee Neon Rope Light 2 H61D5", "Govee Neon Rope Light Desk", "Lepro Neon LED RGBIC", "BTF-Lighting Neón Silicona 24V"]
  ),
  T(
    C3,
    "product-type",
    "mejores-fuentes-alimentacion-transformadores-24v-tiras-led",
    "mejores fuentes alimentacion transformador 24v tira led",
    "Mejores Fuentes de Alimentación y Transformadores 12V/24V para Tiras LED",
    "Evita parpadeos y calentamientos peligrosos: analizamos fuentes Mean Well LPV/LRS, transformadores ultrafinos IP67 y drivers regulables Triac 24V.",
    ["Mean Well LPV-100-24 IP67", "Mean Well LRS-150-24", "BTF-Lighting Fuente 24V 5A", "Snappy Driver LED 24V Ultrafino"]
  ),
  // single-product (10)
  T(
    C3,
    "single-product",
    "govee-envisual-t2-h605c-analisis-opiniones",
    "govee envisual t2 h605c analisis opiniones",
    "Govee Envisual TV Backlight T2 (H605C): Análisis Real y Calibración",
    "Evaluamos a fondo el sistema Ambilight de doble cámara Govee T2: precisión de color en cine y deportes, instalación en TV 55–65\" y frente a 3 Lite.",
    ["Govee Envisual TV Backlight T2 H605C", "Govee TV Backlight 3 Lite H6099", "Nanoleaf 4D Screen Mirror Kit"],
    {
      img: "Modern dark home cinema living room with a wall-mounted flat television casting vibrant synced cinematic orange and teal ambient backlight onto a matte plaster wall",
    }
  ),
  T(
    C3,
    "single-product",
    "govee-m1-h61e1-matter-tira-led-analisis",
    "govee m1 h61e1 matter tira led analisis",
    "Govee M1 Matter (H61E1): Análisis de la Tira LED RGBIC+ de 60 LEDs/m",
    "Probamos la tira LED estrella de Govee con chips 4-en-1 RGBW, doble brillo real y soporte Matter nativo: pros, contras y frente a Philips Hue.",
    ["Govee M1 Matter H61E1 5m", "Philips Hue Lightstrip Plus V4", "Govee COB Strip Pro H61F5"]
  ),
  T(
    C3,
    "single-product",
    "govee-cob-strip-light-pro-h61f5-analisis",
    "govee cob strip light pro h61f5 opiniones",
    "Govee COB Strip Light Pro (H61F5): Análisis de sus 1.260 LEDs/m",
    "Reseña completa de la tira COB direccionable de Govee con soporte Matter: haz continuo sin perfil, brillo real en blanco cálido y rivales.",
    ["Govee COB Strip Light Pro H61F5", "Govee M1 H61E1 Matter", "BTF-Lighting FCOB 24V"]
  ),
  T(
    C3,
    "single-product",
    "govee-rgbic-pro-h619a-analisis-opiniones",
    "govee h619a rgbic pro opiniones",
    "Govee RGBIC Pro (H619A 5 m): Análisis, Ventajas y Frente a H618A",
    "Analizamos la tira LED recubierta en silicona más popular de Govee: efectos segmentados RGBIC, app Govee Home, cortes y cuándo subir a la M1.",
    ["Govee RGBIC Pro H619A 5m", "Govee RGBIC Básica H618A", "TP-Link Tapo L930-5"]
  ),
  T(
    C3,
    "single-product",
    "govee-tv-backlight-3-lite-h6099-analisis",
    "govee tv backlight 3 lite h6099 analisis",
    "Govee TV Backlight 3 Lite (H6099): Análisis del Ambilight Económico",
    "Evaluamos la cámara ojo de pez con corrección gravitacional y tira RGBICW del Govee 3 Lite: compatibilidad con teles ultradelgadas y frente al T2.",
    ["Govee TV Backlight 3 Lite H6099", "Govee Envisual T2 H605C", "Nanoleaf 4D Kit"]
  ),
  T(
    C3,
    "single-product",
    "govee-neon-rope-light-2-h61d5-analisis",
    "govee neon rope light 2 h61d5 opiniones",
    "Govee Neon Rope Light 2 (H61D5 Matter): Análisis y Montaje en Pared",
    "Probamos el tubo neón LED flexible de segunda generación de Govee: clips mejorados, mapeo de forma por cámara IA, Matter y alternativas.",
    ["Govee Neon Rope Light 2 H61D5", "Govee Glide Wall Light", "Nanoleaf Lines"]
  ),
  T(
    C3,
    "single-product",
    "philips-hue-lightstrip-plus-v4-analisis",
    "philips hue lightstrip plus v4 opiniones",
    "Philips Hue Lightstrip Plus V4: Análisis de Brillo, Cortes y Extensiones",
    "Reseña a fondo de la tira LED de 1600 lúmenes de Philips Hue: fidelidad de blancos, extensibilidad hasta 10 metros, Zigbee y frente a Govee M1.",
    ["Philips Hue Lightstrip Plus V4 2m", "Philips Hue Solo Lightstrip", "Govee M1 H61E1 Matter"]
  ),
  T(
    C3,
    "single-product",
    "philips-hue-play-hdmi-sync-box-8k-analisis",
    "philips hue play hdmi sync box 8k analisis",
    "Philips Hue Play HDMI Sync Box 8K: Análisis para PS5, Xbox y Cine",
    "Todo sobre la nueva caja HDMI 2.1 (4K 120Hz / 8K 60Hz) de Philips Hue: latencia cero, requisitos de Bridge y tira Gradient, y comparativa con Govee Sync Box 2.",
    ["Philips Hue Play HDMI Sync Box 8K", "Philips Hue Play Gradient Lightstrip TV", "Govee AI Sync Box Kit 2"]
  ),
  T(
    C3,
    "single-product",
    "tp-link-tapo-l930-5-tira-led-homekit-analisis",
    "tp-link tapo l930-5 opiniones analisis",
    "TP-Link Tapo L930-5 (5 m HomeKit): Análisis de la Tira LED RGBIC",
    "Evaluamos la tira LED de 50 zonas de color con LEDs blancos dedicados y Apple HomeKit de TP-Link Tapo: brillo, recubrimiento PU y frente a Govee H619A.",
    ["TP-Link Tapo L930-5", "TP-Link Tapo L920-5", "Govee RGBIC Pro H619A"]
  ),
  T(
    C3,
    "single-product",
    "nanoleaf-4d-screen-mirror-kit-analisis",
    "nanoleaf 4d screen mirror kit opiniones",
    "Nanoleaf 4D Screen Mirror Kit: Análisis del Ambilight con Cámara Inferior",
    "Analizamos el kit de cámara de Nanoleaf recortable hasta 65\" u 85\": opción de montaje discreto debajo del televisor, Sync+ y comparativa con Govee T2.",
    ["Nanoleaf 4D Screen Mirror Kit", "Govee Envisual T2 H605C", "Govee TV Backlight 3 Lite"]
  ),
  // vs-comparison (4)
  T(
    C3,
    "vs-comparison",
    "govee-envisual-t2-vs-tv-backlight-3-lite",
    "govee t2 vs govee 3 lite",
    "Govee Envisual T2 vs TV Backlight 3 Lite: Diferencias y Cuál Comprar",
    "Comparamos doble cámara + 60 LEDs/m frente a cámara única con chip RGBICW + Matter: precisión cromática, montaje en TV OLED fina y relación precio.",
    ["Govee Envisual TV Backlight T2 H605C", "Govee TV Backlight 3 Lite H6099"]
  ),
  T(
    C3,
    "vs-comparison",
    "govee-envisual-t2-vs-philips-hue-play-gradient",
    "govee t2 vs philips hue play gradient sync box",
    "Govee Envisual T2 vs Philips Hue Play Gradient + Sync Box: Duelo TV",
    "Cámara óptica económica compatible con apps nativas de Smart TV frente a precisión HDMI 2.1 con ecosistema Hue: pros, contras y coste total.",
    ["Govee Envisual T2 H605C", "Philips Hue Play Gradient + Sync Box 8K"]
  ),
  T(
    C3,
    "vs-comparison",
    "govee-m1-h61e1-vs-philips-hue-lightstrip-plus",
    "govee m1 vs philips hue lightstrip plus",
    "Govee M1 (H61E1) vs Philips Hue Lightstrip Plus V4: Comparativa Real",
    "5 metros RGBIC+ Matter de alta densidad frente a 2 metros Zigbee con blanco ultrapreciso: brillo por metro, cortes y qué tira elegir por estancia.",
    ["Govee M1 Matter H61E1 5m", "Philips Hue Lightstrip Plus V4"]
  ),
  T(
    C3,
    "vs-comparison",
    "tp-link-tapo-l930-5-vs-govee-h619a",
    "tapo l930-5 vs govee h619a",
    "TP-Link Tapo L930-5 vs Govee RGBIC Pro H619A: Duelo de Tiras 5 m",
    "Comparamos Apple HomeKit y blanco dedicado de Tapo frente a la riqueza de escenas y DreamView de Govee en la franja calidad-precio de 5 metros.",
    ["TP-Link Tapo L930-5", "Govee RGBIC Pro H619A"]
  ),
  // Cluster 3 Informational (16)
  I(
    C3,
    "tiras-led-12v-vs-24v-vs-220v-cuando-usar-cada-una",
    "tiras led 12v vs 24v vs 220v diferencias",
    "Tiras LED de 12V vs 24V vs 220V Directo: Cuál Elegir en tu Proyecto",
    "Por qué 24V reduce a la mitad la caída de tensión en tiradas largas, cuándo usar 12V en coche/muebles y los riesgos de las tiras a 220V directo.",
    ["BTF-Lighting Tira LED COB 24V"],
    { day1: true }
  ),
  I(
    C3,
    "como-calcular-fuente-alimentacion-transformador-tira-led",
    "como calcular fuente alimentacion transformador tira led",
    "Cómo Calcular la Fuente de Alimentación (Vatios y Amperios) de una Tira LED",
    "Fórmula exacta con margen de seguridad del 20% (W/m × metros × 1,2) para evitar que el transformador arda, zumbe o acorte la vida de tu tira LED.",
    ["Mean Well LPV-100-24 Fuente 24V"],
    { day1: true }
  ),
  I(
    C3,
    "como-instalar-tiras-led-foseado-falso-techo-sin-sombras",
    "como instalar tiras led en foseado falso techo",
    "Cómo Instalar Tiras LED en Foseado de Falso Techo Sin Sombras ni Cortes",
    "Medidas recomendadas de la candileja, inclinación del perfil de aluminio a 45° o vertical y ubicación oculta del transformador para registro fácil.",
    ["Muzata Perfil Aluminio + BTF-Lighting 24V"],
    { day1: true }
  ),
  I(
    C3,
    "que-es-caida-de-tension-tiras-led-como-evitarla",
    "caida de tension tiras led solucion",
    "Qué es la Caída de Tensión en Tiras LED y Cómo Inyectar Corriente",
    "Por qué una tira de 10 metros brilla menos o se vuelve amarillenta al final del rollo y cómo cablear alimentación por ambos extremos o en paralelo.",
    ["BTF-Lighting FCOB 24V CRI 90+"]
  ),
  I(
    C3,
    "como-cortar-empalmar-y-soldar-tira-led-esquinas-90",
    "como cortar y empalmar tira led esquinas 90",
    "Dónde Cortar y Cómo Empalmar una Tira LED o COB en Esquinas de 90°",
    "Guía práctica de marcas de tijera, conectores rápidos sin soldadura vs estaño, y el aviso vital sobre dónde NO se puede cortar una tira RGBIC.",
    ["Conectores Sin Soldadura COB / Govee M1"]
  ),
  I(
    C3,
    "por-que-tira-led-necesita-perfil-aluminio-difusor",
    "por que usar perfil de aluminio en tiras led",
    "Por Qué Toda Tira LED Potente Necesita Perfil de Aluminio y Difusor",
    "Diferencia térmica real sobre madera vs aluminio, cálculo de profundidad del canal para lograr efecto neón continuo sin puntos y tipos de difusor.",
    ["Muzata Perfil Aluminio U108"]
  ),
  I(
    C3,
    "como-instalar-tiras-led-bajo-muebles-cocina-ocultando-cables",
    "como instalar tiras led bajo muebles cocina",
    "Cómo Instalar Tiras LED Bajo Muebles de Cocina Ocultando Cables y Fuente",
    "Distancia ideal desde el frente del mueble para evitar reflejos en encimeras de granito o silestone, grado IP cerca del fregadero y paso de cables.",
    ["PAUTIX COB 24V 4000K + Perfil 45°"]
  ),
  I(
    C3,
    "por-que-se-despegan-tiras-led-como-pegarlas-bien",
    "por que se despegan las tiras led solucion",
    "Por Qué se Despegan las Tiras LED de la Pared y Qué Cinta Usar (3M VHB)",
    "Cómo preparar pintura plástica, gotelé o melamina con alcohol isopropílico y cuándo usar cinta acrílica 3M VHB, grapas o perfil atornillado.",
    ["Cinta 3M VHB + Perfil Aluminio"]
  ),
  I(
    C3,
    "diferencia-chips-tiras-led-2835-5050-cob-ws2812b",
    "diferencia tiras led 2835 5050 cob ws2812b",
    "Chips en Tiras LED: Diferencia entre SMD 2835, 5050, COB y WS2812B",
    "Qué chip LED entrega más lúmenes por metro en blanco puro, cuál sirve para RGBIC direccionable y por qué los COB dominan la iluminación lineal.",
    ["BTF-Lighting COB 24V / Govee M1"]
  ),
  I(
    C3,
    "como-calibrar-camara-ambilight-govee-t2-sin-reflejos",
    "como calibrar camara govee t2 ambilight",
    "Cómo Calibrar un Sistema Ambilight con Cámara (Govee T2 / 3 Lite / 4D)",
    "Ajustes clave de saturación, balance de blancos, brillo relativo y colocación inferior vs superior para evitar falsos colores por reflejos de lámparas.",
    ["Govee Envisual TV Backlight T2"]
  ),
  I(
    C3,
    "bias-lighting-d65-6500k-detras-tv-vs-ambilight-rgb",
    "bias lighting 6500k detras tv vs ambilight",
    "Bias Lighting D65 (6500K) Detrás del TV vs Ambilight RGB: Qué Descansa Más",
    "Qué eligen los calibradores de cine en casa con televisores OLED/QLED para mejorar el contraste percibido sin distraer en escenas oscuras.",
    ["Govee TV Backlight 3 Lite / Tira CRI 95"]
  ),
  I(
    C3,
    "como-regular-tira-led-monocolor-dimmer-pwm-vs-triac",
    "como regular intensidad tira led dimmer pwm triac",
    "Cómo Regular una Tira LED Monocolor: Dimmer PWM vs Fuente Triac de Pared",
    "Diferencia de cableado y compatibilidad si quieres atenuar tus tiras de foseado desde el interruptor de pared clásico o desde domótica Zigbee.",
    ["Shelly RGBW2 / Fuente Regulable Triac 24V"]
  ),
  I(
    C3,
    "como-iluminar-escaleras-con-tiras-led-en-peldanos",
    "como poner tiras led en peldanos escalera",
    "Cómo Instalar Tiras LED en Peldaños de Escalera con Encendido Automático",
    "Perfil antigolpes en nariz de peldaño, colocación de sensores en primer y último escalón y previsión de tubo corrugado en obra o reforma.",
    ["BTF-Lighting COB 24V + Perfil Escalera"]
  ),
  I(
    C3,
    "como-iluminar-estanterias-vitrinas-y-armarios-con-tira-led",
    "como iluminar estanterias y vitrinas con tiras led",
    "Cómo Iluminar Estanterías, Librerías y Vitrinas con Tiras LED Sin Cables",
    "Posición frontal oculta vs trasera para dar profundidad a libros y colecciones sin deslumbrar desde el sofá y evitando exceso de calor.",
    ["Muzata Perfil Empotrable + Tira COB 24V"]
  ),
  I(
    C3,
    "como-conectar-tiras-led-al-interruptor-pared-de-casa",
    "como conectar tira led a interruptor de pared",
    "Cómo Conectar una Tira LED al Interruptor de la Pared de Forma Segura",
    "Pasos para alimentar el transformador de 24V desde el punto de luz conmutado de techo o caja de registro evitando dejar enchufes visibles.",
    ["Mean Well LPV-60-24"]
  ),
  I(
    C3,
    "cuantos-lumenes-por-metro-necesita-tira-led-indirecta",
    "cuantos lumenes por metro tira led indirecta",
    "Cuántos Lúmenes por Metro Necesita una Tira LED Decorativa vs Funcional",
    "Guía rápida de potencia en W/m y lm/m: 400–600 lm/m para ambiente suave, 1000–1400 lm/m para luz indirecta principal y 1500+ lm/m para encimeras.",
    ["BTF-Lighting COB 24V 14W/m"]
  ),

  // =========================================================================
  // CLUSTER 4: LÁMPARAS ESCRITORIO, MONITOR Y DORMITORIO (22 Trans + 16 Info = 38)
  // =========================================================================
  // top-ranking (3)
  T(
    C4,
    "top-ranking",
    "mejores-barras-luz-monitor-screenbar",
    "mejores barras de luz para monitor",
    "Mejores Barras de Luz para Monitor (ScreenBar): Top Sin Reflejos",
    "Comparamos las mejores barras asimétricas LED para monitor en Amazon: BenQ ScreenBar Halo, Xiaomi Monitor Light Bar y Quntis Pro+ por CRI y mando.",
    ["BenQ ScreenBar Halo", "Xiaomi Mi Computer Monitor Light Bar", "Quntis Monitor Light Bar Pro+", "BenQ ScreenBar Pro", "Yeelight Monitor Light Bar Pro"],
    {
      img: "Ergonomic home office desk at dusk illuminated cleanly by a sleek matte black asymmetric monitor light bar mounted atop an ultrawide screen with zero screen glare",
    }
  ),
  T(
    C4,
    "top-ranking",
    "mejores-lamparas-escritorio-led-estudio-teletrabajo",
    "mejores lamparas de escritorio led estudio",
    "Mejores Lámparas de Escritorio LED para Estudiar y Teletrabajar",
    "Ranking de flexos LED con CRI 90–95+, regulación de temperatura y brazo articulado sin sombras: Xiaomi Desk Lamp 1S, BenQ e-Reading y Lepro.",
    ["Xiaomi Mi LED Desk Lamp 1S", "BenQ e-Reading LED Desk Lamp", "Xiaomi Mi Smart LED Desk Lamp Pro", "Lepro Flexo LED Pinza Arquitecto", "Slator Lámpara Escritorio LED"],
    {
      img: "Minimalist architect LED desk lamp on a natural oak study table casting crisp 4000K neutral light across an open notebook and ceramic mug in a serene home studio",
    }
  ),
  T(
    C4,
    "top-ranking",
    "mejores-lamparas-mesita-noche-tactiles-inteligentes",
    "mejores lamparas mesita de noche led",
    "Mejores Lámparas de Mesita de Noche Táctiles e Inteligentes",
    "Selección de lámparas de dormitorio regulables para leer sin molestar y descansar mejor: Xiaomi Bedside Lamp 2, Philips Hue Go V2 y Govee Aura.",
    ["Xiaomi Mi Bedside Lamp 2", "Philips Hue Go V2", "Govee Table Lamp 2 Matter", "Aukey Lámpara Táctil Regulable"],
    { day1: true }
  ),
  // brand (2)
  T(
    C4,
    "brand",
    "mejores-lamparas-benq-screenbar-e-reading",
    "mejores lamparas benq screenbar",
    "Mejores Lámparas BenQ: ScreenBar Halo, Pro, Original y e-Reading",
    "Desglosamos toda la gama de iluminación ergonómica BenQ en Amazon: diferencias en mando inalámbrico, retroiluminación trasera, sensor radar y precio.",
    ["BenQ ScreenBar Halo", "BenQ ScreenBar Pro", "BenQ ScreenBar Original", "BenQ e-Reading Desk Lamp"]
  ),
  T(
    C4,
    "brand",
    "mejores-lamparas-pie-ambiente-govee-lyra-floor",
    "mejores lamparas de pie govee",
    "Mejores Lámparas de Pie Govee: Floor Lamp 2, Lyra, Pro y Basic",
    "Comparativa completa de las lámparas de pie esquineras RGBICW de Govee en Amazon: brillo en lúmenes (1000 a 2100 lm), Matter, altavoz y altura.",
    ["Govee Floor Lamp 2 H607C", "Govee Lyra H6072", "Govee Floor Lamp Pro H6079", "Govee Basic Corner Floor Lamp H6076"]
  ),
  // product-type (6)
  T(
    C4,
    "product-type",
    "mejores-luces-lectura-cama-pinza-ambar-sin-luz-azul",
    "mejores luces de lectura para cama sin luz azul",
    "Mejores Luces de Lectura para Cama Ámbar 1800K (Pinza y Cuello)",
    "Lee en la cama sin molestar a tu pareja ni alterar el sueño: comparamos Glocusent cuello/pinza, Gritin recargable USB-C y lámparas bloqueadoras de luz azul.",
    ["Glocusent Luz Lectura Cuello Ámbar", "Glocusent Mini Pinza Libro 1800K", "Gritin Luz Lectura Recargable 19 LED", "Vekkia Luz Lectura Ámbar"]
  ),
  T(
    C4,
    "product-type",
    "mejores-despertadores-luz-solar-amanecer",
    "mejores despertadores luz solar amanecer",
    "Mejores Despertadores de Luz Solar (Simulador de Amanecer)",
    "Despierta sin sobresaltos en invierno con simulación gradual de amanecer: comparamos Philips SmartSleep HF3531, HF3520, Lumie Bodyclock y opciones económicas.",
    ["Philips SmartSleep Wake-Up Light HF3531", "Philips Wake-Up Light HF3520", "Lumie Bodyclock Spark 100", "Beurer WL 75 Despertador Solar"]
  ),
  T(
    C4,
    "product-type",
    "mejores-lamparas-pie-esquineras-rgbic-salon",
    "mejores lamparas pie esquineras rgbic salon",
    "Mejores Lámparas de Pie Esquineras LED RGBIC para Salón y Setup",
    "Iluminación indirecta minimalista en esquina que transforma cualquier salón: comparativa de Govee Floor Lamp 2, Philips Hue Signe y alternativas económicas.",
    ["Govee Floor Lamp 2 H607C", "Philips Hue Gradient Signe Pie", "Govee Basic Floor Lamp H6076", "Lepro Lámpara Esquinera RGBIC"]
  ),
  T(
    C4,
    "product-type",
    "mejores-lamparas-pie-lectura-brazo-orientable",
    "mejores lamparas de pie lectura salon",
    "Mejores Lámparas de Pie de Lectura LED con Brazo Orientable y Dimmer",
    "Modelos de pie con foco superior indirecto + brazo flexible de lectura para sillones de salón: potencia real en lúmenes, regulación táctil y estabilidad.",
    ["Anten Lámpara Pie LED 27W + Lectura", "Depuley Lámpara Pie Regulable Mando", "Paulmann Lámpara Pie Lectura", "Tomons Lámpara Pie Trípode Madera"]
  ),
  T(
    C4,
    "product-type",
    "mejores-lamparas-mesa-inalambricas-recargables-usb",
    "mejores lamparas de mesa inalambricas recargables",
    "Mejores Lámparas de Mesa Inalámbricas Recargables USB-C (Interior/Terraza)",
    "Lleva luz cálida regulable a mesas sin enchufe, comedores y terrazas: autonomía real en horas, grado IP54 y materiales en aluminio o cristal.",
    ["Philips Hue Go V2 Portátil", "Kakanuo Lámpara Mesa Inalámbrica IP54", "Humble One Lámpara Recargable", "Umage / Zafferano Poldina Pro"]
  ),
  T(
    C4,
    "product-type",
    "mejores-flexos-led-lupa-costura-modelismo",
    "mejores flexos led con lupa costura modelismo",
    "Mejores Flexos LED con Lupa (5x / 10x) para Costura, Electrónica y Maquetas",
    "Comparamos lámparas de pinza con lente de vidrio real sin distorsión y anillo LED regulable CRI 90+ para manualidades, soldadura SMD y estética.",
    ["Neatfi XL Lámpara Lupa 2200 lm", "Tomshine Flexo LED Lupa 5X Vidrio", "Krstlv Lámpara Lupa 10X Brazo Largo", "DAYLIGHT Halo Go Lupa"]
  ),
  // single-product (8)
  T(
    C4,
    "single-product",
    "xiaomi-mi-computer-monitor-light-bar-analisis",
    "xiaomi mi computer monitor light bar opiniones",
    "Xiaomi Mi Computer Monitor Light Bar (MJGJD01YL): Análisis a Fondo",
    "Evaluamos la barra de luz para monitor más vendida de Amazon: óptica asimétrica magnética, CRI 95, mando rotatorio inalámbrico y compatibilidad con monitores curvos.",
    ["Xiaomi Mi Computer Monitor Light Bar", "Quntis Monitor Light Bar Pro+", "BenQ ScreenBar Halo"],
    { day1: true }
  ),
  T(
    C4,
    "single-product",
    "benq-screenbar-halo-analisis-opiniones",
    "benq screenbar halo opiniones analisis",
    "BenQ ScreenBar Halo: Análisis de la Barra de Monitor con Luz Trasera",
    "¿Merece la pena pagar el triple que por Xiaomi? Probamos la luz de sesgo trasera, el controlador táctil sin cables y el encaje en pantallas curvas.",
    ["BenQ ScreenBar Halo", "BenQ ScreenBar Pro", "Xiaomi Mi Computer Monitor Light Bar"]
  ),
  T(
    C4,
    "single-product",
    "quntis-monitor-light-bar-pro-plus-analisis",
    "quntis monitor light bar pro plus opiniones",
    "Quntis Monitor Light Bar Pro+: Análisis del Rival Calidad-Precio",
    "Reseña completa de la barra LED Quntis Pro+ con sensor de luz ambiental automático, CRI 95 y mando de disco: pros, contras y frente a Xiaomi.",
    ["Quntis Monitor Light Bar Pro+", "Xiaomi Mi Computer Monitor Light Bar", "BenQ ScreenBar Original"]
  ),
  T(
    C4,
    "single-product",
    "xiaomi-mi-led-desk-lamp-1s-analisis",
    "xiaomi mi led desk lamp 1s opiniones",
    "Xiaomi Mi LED Desk Lamp 1S: Análisis del Flexo Minimalista CRI 90",
    "Analizamos el icónico flexo metálico de Xiaomi con Apple HomeKit, 520 lúmenes reales, lente Fresnel sin parpadeo y 4 modos de enfoque.",
    ["Xiaomi Mi LED Desk Lamp 1S", "Xiaomi Mi Smart LED Desk Lamp Pro", "BenQ e-Reading Desk Lamp"]
  ),
  T(
    C4,
    "single-product",
    "xiaomi-mi-bedside-lamp-2-opiniones",
    "xiaomi mi bedside lamp 2 opiniones analisis",
    "Xiaomi Mi Bedside Lamp 2: Análisis de la Lámpara de Mesita HomeKit",
    "Reseña de la lámpara cilíndrica de Xiaomi: brillo mínimo de 2 lúmenes para dormir, control táctil frontal, compatibilidad Siri/Alexa y rivales.",
    ["Xiaomi Mi Bedside Lamp 2", "Philips Hue Go V2", "Govee Table Lamp 2"]
  ),
  T(
    C4,
    "single-product",
    "philips-hue-go-v2-portatil-analisis",
    "philips hue go v2 opiniones analisis",
    "Philips Hue Go V2 Portátil: Análisis de Batería, Brillo y Usos Reales",
    "Evaluamos la lámpara portátil con batería integrada de Philips Hue (520 lm, Bluetooth y Zigbee): autonomía real por escena, uso en terraza y rivales.",
    ["Philips Hue Go V2", "Xiaomi Mi Bedside Lamp 2", "Govee Table Lamp 2"]
  ),
  T(
    C4,
    "single-product",
    "govee-floor-lamp-2-h607c-matter-analisis",
    "govee floor lamp 2 h607c analisis opiniones",
    "Govee Floor Lamp 2 (H607C Matter · 1725 lm): Análisis Completo",
    "Probamos la lámpara de pie esquinera renovada de Govee con base luminosa, 1725 lúmenes reales de blanco cálido/frío y certificación Matter.",
    ["Govee Floor Lamp 2 H607C", "Govee Lyra H6072", "Philips Hue Gradient Signe"]
  ),
  T(
    C4,
    "single-product",
    "philips-smartsleep-wake-up-light-hf3531-analisis",
    "philips smartsleep wake up light hf3531 opiniones",
    "Philips SmartSleep Wake-Up Light HF3531: Análisis del Despertador Solar",
    "Reseña en profundidad del despertador solar de gama alta de Philips: curva cromática rojo-ámbar-amarillo de 300 lux, sonidos naturales y frente al HF3520.",
    ["Philips SmartSleep Wake-Up Light HF3531", "Philips Wake-Up Light HF3520", "Lumie Bodyclock Spark 100"]
  ),
  // vs-comparison (3)
  T(
    C4,
    "vs-comparison",
    "xiaomi-monitor-light-bar-vs-benq-screenbar-halo",
    "xiaomi monitor light bar vs benq screenbar halo",
    "Xiaomi Monitor Light Bar vs BenQ ScreenBar Halo: ¿Cuál Comprar?",
    "Comparamos dos referentes del teletrabajo: óptica asimétrica, luz trasera ambiental de BenQ, compatibilidad con monitores curvos y diferencia de precio.",
    ["Xiaomi Mi Computer Monitor Light Bar", "BenQ ScreenBar Halo"],
    {
      img: "Side-by-side editorial desk setup showing balanced asymmetric monitor bar lighting illuminating a wooden workstation keyboard without reflections on a dark display",
    }
  ),
  T(
    C4,
    "vs-comparison",
    "xiaomi-monitor-light-bar-vs-quntis-pro-plus",
    "xiaomi monitor light bar vs quntis pro plus",
    "Xiaomi Monitor Light Bar vs Quntis Pro+: Duelo por Menos de 60 €/$",
    "Enfrentamos las dos mejores barras económicas para monitor: calidad del mando inalámbrico, sensor auto-dimming de Quntis y acabado metálico de Xiaomi.",
    ["Xiaomi Mi Computer Monitor Light Bar", "Quntis Monitor Light Bar Pro+"]
  ),
  T(
    C4,
    "vs-comparison",
    "philips-hue-go-v2-vs-xiaomi-mi-bedside-lamp-2",
    "philips hue go vs xiaomi bedside lamp 2",
    "Philips Hue Go V2 vs Xiaomi Mi Bedside Lamp 2: Lámpara de Ambiente",
    "Portabilidad con batería y ecosistema Zigbee frente a difusor 360° económico con HomeKit nativo: cuál encaja mejor en tu mesita o salón.",
    ["Philips Hue Go V2", "Xiaomi Mi Bedside Lamp 2"]
  ),
  // Cluster 4 Informational (16)
  I(
    C4,
    "tabla-temperatura-color-kelvin-1800k-a-6500k",
    "tabla temperatura de color kelvin iluminacion",
    "Tabla de Temperatura de Color en Kelvin (1800K a 6500K): Guía Completa",
    "Comprende cada tramo de grados Kelvin con ejemplos de estancias reales para elegir sin fallar entre luz ámbar, cálida, neutra y luz día fría.",
    ["Philips Hue White Ambiance E27"],
    { day1: true }
  ),
  I(
    C4,
    "luz-calida-vs-luz-neutra-vs-luz-fria-en-cada-habitacion",
    "luz calida o luz fria para cada habitacion",
    "Luz Cálida (2700K), Neutra (4000K) o Fría (6000K): Cuál Usar en Cada Cuarto",
    "Regla práctica estancia por estancia en casa y los 3 errores de combinación que crean efecto hospital o sombras amarillentas.",
    ["TP-Link Tapo L535E Ajustable 2500K-6500K"],
    { day1: true }
  ),
  I(
    C4,
    "como-iluminar-escritorio-teletrabajo-sin-fatiga-ocular",
    "como iluminar escritorio teletrabajo sin fatiga visual",
    "Cómo Iluminar un Escritorio de Teletrabajo Sin Reflejos ni Fatiga Ocular",
    "Posición correcta del flexo según si eres diestro o zurdo, ventaja de las barras asimétricas sobre el monitor y ratio de contraste pantalla-pared.",
    ["Xiaomi Mi Computer Monitor Light Bar"],
    { day1: true }
  ),
  I(
    C4,
    "como-afecta-luz-azul-nocturna-melatonina-sueno",
    "luz azul bombillas nocturna melatonina sueno",
    "Cómo Afecta la Luz Azul Nocturna a la Melatonina y Qué Bombillas Usar",
    "Evidencia práctica sobre espectros por debajo de 2200K en las 2 horas previas a dormir y cómo adaptar tu dormitorio sin quedarte a oscuras.",
    ["Glocusent Luz Lectura Ámbar 1800K"]
  ),
  I(
    C4,
    "como-iluminar-dormitorio-por-capas-relajante",
    "como iluminar un dormitorio moderno relajante",
    "Cómo Iluminar un Dormitorio por Capas (Techo, Cabecero y Cortesía)",
    "Evita el error de depender solo de una lámpara central sobre la cama: diseña iluminación de lectura independiente, luz indirecta y balizas nocturnas.",
    ["Xiaomi Mi Bedside Lamp 2"]
  ),
  I(
    C4,
    "iluminacion-por-capas-regla-tres-capas-interiorismo",
    "iluminacion por capas interiorismo casa",
    "Iluminación por Capas en Interiorismo: General, Puntual y de Acento",
    "La técnica que usan los arquitectos para que un salón parezca de revista combinando luz base difusa, focos de tarea y acentos cálidos en paredes.",
    ["Govee Floor Lamp 2 H607C"]
  ),
  I(
    C4,
    "como-iluminar-cuarto-infantil-y-bebes-luz-quitamiedos",
    "como iluminar cuarto bebe infantil luz quitamiedos",
    "Cómo Iluminar un Cuarto Infantil y de Bebés: Seguridad y Luz Quitamiedos",
    "Por qué elegir luz nocturna roja o ámbar tenue en tomas nocturnas, luminarias sin cristal ni cables accesibles y grado de protección en enchufes.",
    ["Xiaomi Mi Bedside Lamp 2"]
  ),
  I(
    C4,
    "altura-y-tamano-exacto-lampara-colgante-mesa-comedor",
    "altura lampara colgante sobre mesa comedor",
    "A Qué Altura y Qué Diámetro Debe Tener una Lámpara Sobre la Mesa del Comedor",
    "Fórmula exacta de centímetros desde el tablero (75–85 cm) y proporción respecto al ancho de la mesa o isla de cocina para no deslumbrar al sentarse.",
    ["Philips WarmGlow E27 Regulable"]
  ),
  I(
    C4,
    "como-evitar-reflejos-en-pantallas-tv-oled-y-monitores",
    "evitar reflejos luces en pantalla tv monitor",
    "Cómo Evitar Reflejos de Lámparas en Pantallas OLED, QLED y Monitores",
    "Geometría básica de incidencia de luz en salones y despachos: dónde nunca colocar ojos de buey y cómo usar luz indirecta trasera.",
    ["BenQ ScreenBar Halo"]
  ),
  I(
    C4,
    "como-iluminar-cuadros-estanterias-y-paredes-piedra",
    "como iluminar cuadros y paredes de piedra",
    "Cómo Iluminar Cuadros, Librerías y Paredes de Piedra (Wall-Washing)",
    "Ángulo exacto de 30° en focos orientables, distancia desde el muro para resaltar texturas con luz rasante y elección de CRI 95+ sin radiación UV.",
    ["Philips Master LEDspot ExpertColor GU10"]
  ),
  I(
    C4,
    "que-temperatura-luz-favorece-paredes-blancas-grises-madera",
    "que temperatura de luz combina con paredes blancas grises",
    "Qué Temperatura de Luz Favorece Más a Paredes Blancas, Grises o Madera",
    "Por qué 2700K amarillea los grises fríos y 4000K apaga la madera de roble: guía de armonía cromática entre pintura, mobiliario y bombillas.",
    ["Philips Hue White Ambiance E27"]
  ),
  I(
    C4,
    "como-iluminar-salon-comedor-20-30-m2-paso-a-paso",
    "como iluminar salon comedor 20 30 metros",
    "Cómo Iluminar un Salón-Comedor de 20 a 30 m² Separando Ambientes",
    "Distribución práctica de circuitos independientes para zona de sofá, mesa de comedor y mueble TV con cálculo real de lúmenes totales.",
    ["Govee Floor Lamp 2 + Philips WarmGlow"]
  ),
  I(
    C4,
    "como-iluminar-piso-interior-oscuro-sin-luz-natural",
    "como iluminar casa oscura sin luz natural",
    "Cómo Iluminar un Piso Interior Oscuro para que Parezca Más Amplio",
    "Técnicas de bañado vertical de paredes, espejos estratégicos y transición de 3500K–4000K de día a 2700K de noche para eliminar la sensación de cueva.",
    ["Yeelight Arwen 450S / WiZ Circadian"]
  ),
  I(
    C4,
    "errores-iluminacion-que-envejecen-casa-recien-reformada",
    "errores comunes iluminacion casa reforma",
    "7 Errores de Iluminación que Arruinan una Reforma (Techo Queso Gruyer)",
    "Cómo evitar cuadrículas excesivas de focos empotrables, mezclar distintas temperaturas Kelvin en la misma estancia y olvidar interruptores conmutados.",
    ["Philips Master LEDspot GU10"]
  ),
  I(
    C4,
    "funcionan-realmente-despertadores-amanecer-y-lamparas-sad",
    "funcionan despertadores luz solar lamparas sad",
    "Despertadores de Amanecer vs Lámparas SAD 10.000 Lux: Diferencias Reales",
    "Cómo actúa la luz progresiva sobre el cortisol matutino, qué distancia real exige una lámpara de fototerapia invernal y precauciones oculares.",
    ["Philips SmartSleep Wake-Up Light HF3531"]
  ),
  I(
    C4,
    "como-limpiar-pantallas-lamparas-cristal-tela-y-tiras-led",
    "como limpiar pantallas lamparas tela cristal",
    "Cómo Limpiar Pantallas de Tela, Cristal Opal y Luminarias LED sin Dañarlas",
    "Mantenimiento seguro para recuperar hasta un 25% de lúmenes perdidos por polvo y grasa de cocina sin estropear recubrimientos ópticos.",
    ["Philips LED EyeComfort"]
  ),

  // =========================================================================
  // CLUSTER 5: PLAFONES LED, DOWNLIGHTS E INTERIOR (16 Trans + 18 Info = 34)
  // =========================================================================
  // top-ranking (3)
  T(
    C5,
    "top-ranking",
    "mejores-plafones-led-techo-salon-dormitorio",
    "mejores plafones led techo salon dormitorio",
    "Mejores Plafones LED de Techo para Salón y Dormitorio (Regulables)",
    "Ranking de plafones LED de techo con mando, Wi-Fi y CRI alto en Amazon: Yeelight Arwen 450S, Govee Ceiling H60A1, Philips Hue Enrave y Garza.",
    ["Yeelight Arwen Ceiling Light 450S", "Govee Ceiling Light H60A1 Matter", "Philips Hue Enrave Plafón", "Philips Mauve Plafón Superficie", "Garza Plafón LED 36W Mando"],
    {
      img: "Ultra-slim modern circular LED ceiling flush mount light glowing cleanly on a smooth white living room ceiling with a subtle soft ambient halo above a minimalist oak dining area",
    }
  ),
  T(
    C5,
    "top-ranking",
    "mejores-downlights-led-empotrables-extraplanos",
    "mejores downlights led empotrables extraplanos",
    "Mejores Downlights LED Empotrables Extraplanos (Pladur y Escayola)",
    "Comparamos focos empotrables ultrafinos por diámetro de corte (70 a 205 mm), selector CCT integrado y protección IP44 para cocinas, baños y pasillos.",
    ["Ledvance Downlight Slim 12W/18W", "Philips Meson Downlight LED Empotrable", "Aigostar Downlight Extraplano CCT", "Paulmann Coin Empotrable Extraplano"],
    { day1: true }
  ),
  T(
    C5,
    "top-ranking",
    "mejores-ventiladores-techo-luz-led-silenciosos-dc",
    "mejores ventiladores techo luz led silenciosos dc",
    "Mejores Ventiladores de Techo con Luz LED Silenciosos (Motor DC)",
    "Selección de ventiladores DC ultrasilenciosos con plafón LED regulable CCT para dormitorios y salones: Create WindCalm, Cecotec Aero y Faro Barcelona.",
    ["Create WindCalm DC Light", "Cecotec EnergySilence Aero 5200 Light", "Create WindClear Retráctil LED", "Sulion / Faro Ventilador DC LED"],
    { day1: true }
  ),
  // brand (1)
  T(
    C5,
    "brand",
    "mejores-plafones-inteligentes-yeelight-xiaomi-ledvance",
    "mejores plafones inteligentes yeelight xiaomi ledvance",
    "Plafones Inteligentes Yeelight, Xiaomi y Ledvance Orbis: Comparativa",
    "Analizamos los plafones conectados más vendidos en Amazon: diferencias en montaje rápido, compatibilidad HomeKit/Alexa, lúmenes reales y luz trasera.",
    ["Yeelight Arwen 450S / 550C", "Xiaomi Smart Ceiling Light D40", "Ledvance Smart+ WiFi Orbis", "Govee Ceiling Light H60A1"]
  ),
  // product-type (6)
  T(
    C5,
    "product-type",
    "mejores-regletas-led-bajo-mueble-cocina",
    "mejores regletas led bajo mueble cocina",
    "Mejores Regletas LED Bajo Mueble de Cocina (Con Sensor y Cableadas)",
    "Ilumina la encimera sin hacer obra ni sombras: comparamos barras magnéticas recargables USB-C con sensor (EZVALO, OUILA) y regletas cableadas 230V.",
    ["EZVALO Regleta LED Sensor USB-C", "OUILA Barra LED Armario Cocina Sensor", "Ledvance Linear Compact 230V", "Paulmann Regleta LED Cocina Switch"],
    {
      img: "Sleek modern kitchen countertop illuminated brightly by crisp 4000K under-cabinet LED linear light bars highlighting marble backsplash and clean minimalist kitchenware",
    }
  ),
  T(
    C5,
    "product-type",
    "mejores-apliques-led-espejo-bano-ip44-antivaho",
    "mejores apliques led espejo bano ip44",
    "Mejores Apliques LED para Espejo de Baño IP44 (Sin Sombras)",
    "Guía de compra de apliques de baño resistentes a humedad IP44 con luz neutra 4000K y CRI ≥ 85/90 para maquillarse y afeitarse con fidelidad.",
    ["Philips MyBathroom Aplique Espejo IP44", "Paulmann Aplique Espejo Baño IP44", "Aigostar Aplique LED Baño 12W IP44", "Ledvance Bath Wall LED IP44"]
  ),
  T(
    C5,
    "product-type",
    "mejores-carriles-focos-led-orientables-cocina-salon",
    "mejores carriles focos led orientables techo",
    "Mejores Carriles y Regletas de Focos LED Orientables GU10 para Techo",
    "Ilumina varios puntos desde una sola salida de techo sin bajar el falso techo: comparativa de carriles Paulmann URail, Philips Runner y regletas GU10.",
    ["Philips Hue Runner 3 Focos GU10", "Paulmann URail Sistema Carril 230V", "Philips Limbali Regleta 4 Focos GU10", "Lindby Carril Orientable 4 Focos"]
  ),
  T(
    C5,
    "product-type",
    "mejores-apliques-pared-interior-sin-cables-bateria",
    "mejores apliques pared interior sin cables bateria",
    "Mejores Apliques de Pared Interior Sin Cables Recargables (Magnéticos)",
    "Añade luz de lectura en cabeceros o pasillos sin regatas ni electricista: comparativa de apliques LED recargables USB-C con cabezal giratorio 360°.",
    ["WILLED Aplique Magnético 360° USB-C", "EZVALO Aplique Pared Sin Cables", "Govee Wall Sconces", "Arotelicht Aplique Cabecero Recargable"]
  ),
  T(
    C5,
    "product-type",
    "mejores-focos-led-empotrables-basculantes-antideslumbrantes",
    "mejores focos empotrables antideslumbrantes ugr",
    "Mejores Focos Empotrables Antideslumbrantes (Óptica Hundida / UGR Bajo)",
    "Evita ver el LED brillante al caminar por el salón: analizamos aros empotrables retranqueados con óptica profunda y focos GU10 de confort visual.",
    ["Paulmann Coin Deep Antideslumbrante", "Ledvance Spot Darklight UGR<19", "Philips Recessed Spot Deep", "Aro Empotrable Hundido GU10 + MasterLED"]
  ),
  T(
    C5,
    "product-type",
    "mejores-espejos-bano-luz-led-antivaho-cri90",
    "mejores espejos bano luz led antivaho",
    "Mejores Espejos de Baño con Luz LED Integrada y Antivaho IP44",
    "Comparamos espejos retroiluminados y con marco frontal LED regulable CCT, lámina antivaho y buen CRI para aseos modernos y baños principales.",
    ["EMKE Espejo Baño LED Antivaho CCT", "Artforma / Amorho Espejo LED CRI 90+", "LUVODI Espejo Baño LED Frontal + Trasero", "Briebe Espejo Baño IP44"]
  ),
  // single-product (5)
  T(
    C5,
    "single-product",
    "yeelight-arwen-ceiling-light-450s-550c-analisis",
    "yeelight arwen 450s 550c opiniones analisis",
    "Yeelight Arwen Ceiling Light 450S y 550C: Análisis del Plafón CRI 95",
    "Probamos el plafón inteligente estrella de Yeelight con luz trasera RGB hacia el techo, modo luna nocturno, CRI 95 y soporte Apple HomeKit.",
    ["Yeelight Arwen Ceiling Light 450S", "Yeelight Arwen 550C", "Govee Ceiling Light H60A1"]
  ),
  T(
    C5,
    "single-product",
    "govee-ceiling-light-rgbicww-h60a1-analisis",
    "govee ceiling light h60a1 opiniones analisis",
    "Govee Ceiling Light RGBICWW (H60A1 Matter · 2400 lm): Análisis",
    "Evaluamos el plafón de techo inteligente de 30 cm de Govee con luz frontal 2200K–6500K, halo trasero RGBIC y certificación Matter: pros y limitaciones.",
    ["Govee Ceiling Light H60A1 Matter", "Yeelight Arwen 450S", "Philips Hue Enrave"]
  ),
  T(
    C5,
    "single-product",
    "philips-hue-enrave-plafon-inteligente-analisis",
    "philips hue enrave plafon opiniones",
    "Philips Hue Enrave Plafón (M / L / XL): Análisis de Calidad y Lúmenes",
    "Reseña del plafón minimalista White Ambiance de Philips Hue con luz indirecta perimetral, mando Dimmer incluido y integración nativa Zigbee.",
    ["Philips Hue Enrave L (4300 lm)", "Philips Hue Infuse Plafón Color", "Yeelight Arwen 550C"]
  ),
  T(
    C5,
    "single-product",
    "create-windcalm-dc-ventilador-luz-led-analisis",
    "create windcalm dc luz led opiniones",
    "Create WindCalm DC con Luz LED: Análisis de Ruido, Flujo y Plafón",
    "Analizamos el ventilador de techo con aspas de madera y plafón LED 15W CCT más buscado en Amazon España: nivel sonoro en dormitorio y variantes.",
    ["Create WindCalm DC 132cm Light", "Cecotec EnergySilence Aero 5200", "Create WindClear Retráctil"]
  ),
  T(
    C5,
    "single-product",
    "ezvalo-regleta-led-armario-cocina-sensor-analisis",
    "ezvalo regleta led sensor cocina opiniones",
    "EZVALO Barra LED Bajo Mueble con Sensor USB-C: Análisis y Autonomía",
    "Ponemos a prueba las barras magnéticas inalámbricas EZVALO en muebles altos de cocina y armarios: duración real de batería, detección PIR y alternativas.",
    ["EZVALO Barra LED Sensor USB-C", "OUILA Luz Armario LED Sensor", "Ledvance Linear Compact 230V"]
  ),
  // vs-comparison (1)
  T(
    C5,
    "vs-comparison",
    "yeelight-arwen-450s-vs-govee-ceiling-light-h60a1",
    "yeelight arwen vs govee ceiling light",
    "Yeelight Arwen 450S vs Govee Ceiling Light H60A1: Qué Plafón Comprar",
    "Comparamos 3500 lm CRI 95 y HomeKit nativo de Yeelight frente al halo RGBIC dinámico y Matter de Govee para decidir el mejor plafón inteligente.",
    ["Yeelight Arwen Ceiling Light 450S", "Govee Ceiling Light H60A1 Matter"]
  ),
  // Cluster 5 Informational (18)
  I(
    C5,
    "como-calcular-cuantos-focos-empotrables-downlights-techo",
    "cuantos focos empotrables poner en un techo distancia",
    "Cómo Calcular Cuántos Focos Empotrables Poner y a Qué Distancia Separarlos",
    "Regla práctica de separación desde la pared (60–80 cm) y entre focos (altura de techo ÷ 2) para evitar zonas oscuras o techos sobrecargados.",
    ["Philips Meson Downlight / GU10"],
    { day1: true }
  ),
  I(
    C5,
    "zonas-seguridad-electrica-bano-volumenes-ip44-ip65",
    "zonas seguridad electrica bano grados ip44 ip65",
    "Zonas Eléctricas del Baño (Volúmenes 0, 1, 2 y 3) y Grado IP Exigido",
    "Qué luminarias e índices IP (IPX7, IP65, IP44) exige el reglamento sobre bañera, ducha y lavabo para instalar focos y espejos LED con total seguridad.",
    ["Philips MyBathroom IP44 / Downlight IP65"],
    { day1: true }
  ),
  I(
    C5,
    "como-iluminar-cocina-sin-sombras-sobre-encimera",
    "como iluminar una cocina sin sombras encimera",
    "Cómo Iluminar una Cocina sin Hacerte Sombra al Cortar en la Encimera",
    "Por qué un plafón central a tu espalda arruina la visibilidad al cocinar y cómo combinar downlights perimetrales con luz lineal bajo muebles.",
    ["EZVALO Regleta LED Bajo Mueble"],
    { day1: true }
  ),
  I(
    C5,
    "como-iluminar-bano-y-espejo-maquillaje-sin-sombras",
    "como iluminar espejo bano maquillarse sin sombras",
    "Cómo Iluminar el Espejo del Baño para Maquillarse o Afeitarse Sin Sombras",
    "Luz frontal lateral frente a focos cenitales que marcan ojeras: por qué 4000K con CRI ≥ 90 a ambos lados del rostro da el resultado más fiel.",
    ["Philips MyBathroom Aplique Espejo IP44"]
  ),
  I(
    C5,
    "como-medir-hueco-corte-pladur-downlight-empotrable",
    "como medir hueco corte downlight empotrable",
    "Cómo Medir el Hueco de Corte en Techo de Pladur Antes de Comprar Downlights",
    "Diferencia entre diámetro exterior del aro y diámetro de corte interior, profundidad libre de cámara en techo y solución con downlights ajustables.",
    ["Ledvance Downlight Slim Ajustable"]
  ),
  I(
    C5,
    "luminaria-led-integrado-vs-lampara-bombilla-reemplazable",
    "plafon led integrado vs bombilla reemplazable",
    "Plafón con LED Integrado vs Lámpara con Bombillas: Pros y Qué Hacer si Falla",
    "Cuándo compensa el diseño ultrafino integrado, cómo diagnosticar si falló solo el driver externo y cuándo conviene mantener casquillos E27/GU10.",
    ["Yeelight Arwen 450S / Philips Mauve"]
  ),
  I(
    C5,
    "como-conectar-varios-focos-downlights-en-paralelo-wago",
    "como conectar varios focos downlight en paralelo",
    "Cómo Conectar Varios Focos Downlight o GU10 en Paralelo con Clemas Wago",
    "Por qué nunca deben ir en serie, sección de cable recomendada (1,5 mm²) y esquema limpio de derivación en falso techo con conectores rápidos.",
    ["Conectores Wago 221 + Philips GU10"]
  ),
  I(
    C5,
    "como-iluminar-pasillo-largo-estrecho-o-recibidor",
    "como iluminar un pasillo largo y estrecho",
    "Cómo Iluminar un Pasillo Largo y Estrecho para Ensancharlo Visualmente",
    "Cómo evitar el efecto túnel con apliques de pared indirectos, separación asimétrica de focos y encendido manos libres con sensores.",
    ["Philips CorePro GU10 / Apliques Pared"]
  ),
  I(
    C5,
    "iluminacion-vestidores-y-armarios-cri90-4000k",
    "como iluminar vestidor y armario por dentro",
    "Cómo Iluminar un Vestidor o Armario para No Confundir Azul Marino y Negro",
    "El papel del índice CRI 90+ y la luz neutra de 4000K en ropa oscura, además de sensores de puerta y barras recargables sin cables.",
    ["OUILA Luz Armario LED Sensor"]
  ),
  I(
    C5,
    "iluminacion-techos-altos-mas-3-metros-duplex-buhardillas",
    "como iluminar techos altos mas de 3 metros",
    "Cómo Iluminar Techos Altos (Más de 3 m), Dúplex y Buhardillas Abuhardilladas",
    "Fórmula de compensación de flujo, uso de haces cerrados (24°–36°), lámparas colgantes de bajada regulable y carriles orientables.",
    ["Paulmann URail Carril Orientable"]
  ),
  I(
    C5,
    "ventilador-techo-con-luz-led-como-elegir-diametro-y-efecto-estroboscopico",
    "como elegir ventilador de techo con luz led",
    "Ventilador de Techo con Luz LED: Cómo Elegir Diámetro y Evitar Parpadeo de Aspas",
    "Tabla de diámetro de aspas por m², ventaja del motor DC con modo invierno y cómo evitar el molesto efecto estroboscópico si tienes focos empotrados cerca.",
    ["Create WindCalm DC Light"]
  ),
  I(
    C5,
    "que-significa-clase-i-tierra-vs-clase-ii-doble-aislamiento",
    "iluminacion clase i vs clase ii doble aislamiento",
    "Luminarias Clase I (Con Tierra) vs Clase II (Doble Aislamiento): Qué Implica",
    "Qué significan los símbolos del cuadrado doble y la toma de tierra al cambiar un plafón en viviendas antiguas que no tienen cable verde-amarillo.",
    ["Philips Mauve Plafón Clase II"]
  ),
  I(
    C5,
    "por-que-tarda-en-encender-un-plafon-o-bombilla-led",
    "por que tarda en encender luz led",
    "Por Qué un Plafón o Downlight LED Tarda 1 o 2 Segundos en Encender",
    "Explicación técnica del retardo de carga en drivers capacitivos o de corriente constante y cómo detectar cuándo anuncia el final del driver.",
    ["Ledvance Downlight Slim"]
  ),
  I(
    C5,
    "como-iluminar-escaleras-interiores-sin-deslumbrar",
    "como iluminar escaleras interiores casa",
    "Cómo Iluminar Escaleras Interiores de Forma Segura y Elegante",
    "Altura exacta de balizas empotradas a ras de peldaño (20–30 cm), luz indirecta en pasamanos y temporización automática al subir o bajar.",
    ["Balizas Empotrables Escalera LED"]
  ),
  I(
    C5,
    "carril-magnetico-48v-vs-carril-tradicional-230v",
    "carril magnetico 48v vs carril 230v diferencias",
    "Carril Magnético 48V vs Carril Tradicional 230V: Precio, Obra y Ventajas",
    "Comparamos ambos sistemas de focos en carril para reformas: necesidad de falso techo para empotrar, ubicación del driver 48V y flexibilidad estética.",
    ["Paulmann URail Sistema Carril 230V"]
  ),
  I(
    C5,
    "que-es-selector-cct-en-plafones-y-downlights",
    "que es selector cct en focos downlights",
    "Qué es el Selector CCT (3000K / 4000K / 6000K) en Plafones y Downlights",
    "Cómo funciona el interruptor físico trasero que te permite cambiar la temperatura de color antes de instalar sin devolver el pedido.",
    ["Aigostar Downlight Extraplano CCT"]
  ),
  I(
    C5,
    "como-iluminar-salones-con-techo-de-vigas-madera",
    "como iluminar techo vigas madera sin falso techo",
    "Cómo Iluminar Techos con Vigas de Madera sin Bajar el Techo",
    "Soluciones reales con carriles negros entre vigas, tiras indirectas superiores bañando el entrevigado y apliques de pared bidireccionales.",
    ["Philips Limbali Regleta Focos"]
  ),
  I(
    C5,
    "como-cambiar-driver-quemado-downlight-panel-led",
    "como cambiar driver transformador downlight led",
    "Cómo Cambiar el Driver Quemado de un Downlight o Panel LED Paso a Paso",
    "Aprende a leer miliamperios constantes (300 mA / 600 mA) y rango de voltios DC en la etiqueta del driver averiado para no comprar un repuesto incompatible.",
    ["Driver LED Corriente Constante / Philips Meson"]
  ),

  // =========================================================================
  // CLUSTER 6: SENSORES DE MOVIMIENTO Y AUTOMATIZACIÓN (15 Trans + 16 Info = 31)
  // =========================================================================
  // top-ranking (2)
  T(
    C6,
    "top-ranking",
    "mejores-sensores-movimiento-presencia-casa",
    "mejores sensores de movimiento y presencia casa",
    "Mejores Sensores de Movimiento y Presencia para Luces en Casa",
    "Comparamos sensores PIR, radar y presencia humana mmWave en Amazon: Aqara FP2, Philips Hue Motion, Steinel IS 140-2, Tapo T100 y Sonoff SNZB-06P.",
    ["Aqara Presence Sensor FP2", "Philips Hue Motion Sensor", "Steinel IS 140-2", "TP-Link Tapo T100", "Sonoff SNZB-06P"],
    {
      img: "Minimalist modern architectural hallway illuminated automatically by soft recessed baseboard step lights and a discreet matte white ceiling presence sensor",
    }
  ),
  T(
    C6,
    "top-ranking",
    "mejores-luces-nocturnas-sensor-movimiento-pasillos-armarios",
    "mejores luces nocturnas sensor movimiento pasillo",
    "Mejores Luces Nocturnas con Sensor de Movimiento para Pasillos y Armarios",
    "Evita encender luces cegadoras de madrugada: ranking de quitamiedos enchufables con sensor crepuscular y barras USB-C magnéticas para escaleras y roperos.",
    ["OUILA Pack Luces Armario Sensor USB-C", "Gritin Luz Nocturna Enchufe Sensor", "Philips Luz Nocturna LED Sensor", "Xiaomi Mi Motion-Activated Night Light 2"],
    { day1: true }
  ),
  // brand (1)
  T(
    C6,
    "brand",
    "mejores-sensores-movimiento-steinel-guia-modelos",
    "mejores sensores movimiento steinel",
    "Mejores Sensores de Movimiento Steinel: IS 1, IS 140-2, IR 180 y HF",
    "Guía de compra de la marca alemana referencia en detectores cableados de pared, techo y empotrables: diferencias entre infrarrojo PIR y alta frecuencia HF.",
    ["Steinel IS 140-2 Exterior IP54", "Steinel IS 1 Detector Pared", "Steinel IR 180 UP Empotrable", "Steinel HF 3360 Radar Techo"]
  ),
  // product-type (5)
  T(
    C6,
    "product-type",
    "mejores-sensores-presencia-humana-mmwave-domotica",
    "mejores sensores presencia humana mmwave",
    "Mejores Sensores de Presencia Humana mmWave (No Apagan al Quedarte Quieto)",
    "Olvida mover los brazos en el baño o despacho: comparamos Aqara FP2, Aqara FP1E, Sonoff SNZB-06P y Everything Presence para automatización real.",
    ["Aqara Presence Sensor FP2", "Aqara Presence Sensor FP1E", "Sonoff SNZB-06P Zigbee", "Tuya ZY-M100 mmWave Zigbee"],
    { day1: true }
  ),
  T(
    C6,
    "product-type",
    "mejores-detectores-movimiento-empotrables-techo-360",
    "mejores detectores movimiento techo 360 empotrables",
    "Mejores Detectores de Movimiento Empotrables en Techo 360° (PIR y Radar)",
    "Automatiza pasillos, portales, trasteros y baños de oficina con sensores discretos de techo 360°: Steinel, Garza y Ledvance compatibles con carga LED.",
    ["Garza Detector Movimiento Techo 360°", "Steinel IS 360-3 Techo", "Ledvance Sensor Ceiling 360°", "Orbis Dicromat Empotrable Techo"]
  ),
  T(
    C6,
    "product-type",
    "mejores-interruptores-pared-sensor-movimiento-integrado",
    "mejores interruptores pared sensor movimiento",
    "Mejores Interruptores de Pared con Sensor de Movimiento Integrado",
    "Sustituye el interruptor clásico de trastero, despensa o garaje por un detector empotrado en caja universal: Steinel IR 180, Garza y modelos de 2/3 hilos.",
    ["Steinel IR 180 UP Empotrado", "Garza Interruptor Sensor PIR 160°", "Orbis Orbimat Interruptor Sensor", "Legrand / Simon Detector Caja Universal"]
  ),
  T(
    C6,
    "product-type",
    "mejores-sensores-crepusculares-fotocelula-exterior-ip65",
    "mejores sensores crepusculares fotocelula exterior",
    "Mejores Sensores Crepusculares (Fotocélula) e Interruptores Astronómicos",
    "Enciende fachadas, escaparates y farolas exactamente al anochecer todo el año: comparativa de células fotoeléctricas IP65 Steinel y relojes astronómicos DIN.",
    ["Steinel NightMatic 2000 Crepuscular", "Orbis Data Astro Reloj Astronómico DIN", "Perry Interruptor Crepuscular IP65", "Garza Sensor Crepuscular Exterior"]
  ),
  T(
    C6,
    "product-type",
    "mejores-plafones-led-sensor-radar-microondas-escaleras",
    "mejores plafones led sensor movimiento radar escaleras",
    "Mejores Plafones LED con Sensor Radar Microondas para Portales y Garajes",
    "Luminarias todo-en-uno con detector HF oculto tras el difusor ideales para comunidades de vecinos, rellanos y pasillos de garaje: Steinel RS y Ledvance.",
    ["Steinel RS 16 LED Plafón Sensor HF", "Ledvance Surface Circular Sensor 18W", "Philips Mauve Sensor Movimiento", "Aigostar Plafón LED Radar Microondas"]
  ),
  // single-product (5)
  T(
    C6,
    "single-product",
    "aqara-presence-sensor-fp2-analisis-opiniones",
    "aqara presence sensor fp2 analisis opiniones",
    "Aqara Presence Sensor FP2: Análisis del Radar mmWave Multizona",
    "Evaluamos a fondo el sensor de presencia más avanzado para domótica doméstica: hasta 30 zonas independientes, sensor de lux, HomeKit y rivales.",
    ["Aqara Presence Sensor FP2", "Aqara Presence Sensor FP1E", "Sonoff SNZB-06P"],
    {
      img: "Discreet compact matte white mmWave presence sensor mounted neatly on a modern study wall automatically activating warm architectural desk and shelf lighting",
    }
  ),
  T(
    C6,
    "single-product",
    "aqara-presence-sensor-fp1e-zigbee-analisis",
    "aqara presence sensor fp1e opiniones",
    "Aqara Presence Sensor FP1E (Zigbee + IA): Análisis y Diferencias con FP2",
    "Probamos la versión económica y simplificada del radar de Aqara: aprendizaje espacial por IA para ignorar ventiladores o cortinas y requisitos de hub.",
    ["Aqara Presence Sensor FP1E", "Aqara Presence Sensor FP2", "Sonoff SNZB-06P"]
  ),
  T(
    C6,
    "single-product",
    "philips-hue-motion-sensor-interior-exterior-analisis",
    "philips hue motion sensor opiniones analisis",
    "Philips Hue Motion Sensor (Interior y Exterior IP54): Análisis Real",
    "Reseña del sensor PIR con medición de temperatura y luz ambiental de Philips Hue: velocidad de respuesta Zigbee, autonomía de pilas y frente a Tapo.",
    ["Philips Hue Motion Sensor Interior", "Philips Hue Outdoor Sensor IP54", "TP-Link Tapo T100"]
  ),
  T(
    C6,
    "single-product",
    "steinel-is-140-2-detector-movimiento-analisis",
    "steinel is 140-2 opiniones instalacion",
    "Steinel IS 140-2: Análisis del Detector de Movimiento Exterior IP54",
    "Analizamos uno de los sensores cableados más fiables del mercado: alcance de 14 m, cabezal orientable, ajuste TIME/LUX y compatibilidad con proyectores LED.",
    ["Steinel IS 140-2", "Steinel IS 1", "Garza Detector Pared IP44"]
  ),
  T(
    C6,
    "single-product",
    "sonoff-snzb-06p-sensor-presencia-mmwave-analisis",
    "sonoff snzb-06p opiniones analisis",
    "Sonoff SNZB-06P: Análisis del Sensor de Presencia Humana Zigbee Económico",
    "¿Funciona bien un sensor radar mmWave por menos de 20 €/$? Analizamos su detección a 5.8 GHz, alimentación USB-C, sensor de luminosidad y soporte Home Assistant.",
    ["Sonoff SNZB-06P Zigbee", "Aqara Presence Sensor FP1E", "Aqara Presence Sensor FP2"]
  ),
  // vs-comparison (2)
  T(
    C6,
    "vs-comparison",
    "aqara-fp2-vs-aqara-fp1e-comparativa-mmwave",
    "aqara fp2 vs aqara fp1e diferencias",
    "Aqara FP2 vs Aqara FP1E: Qué Sensor de Presencia mmWave Comprar",
    "Wi-Fi con 30 zonas y detección de caídas frente a Zigbee ultrarrápido con IA simplificada: tabla comparativa y decisión clara según tu habitación.",
    ["Aqara Presence Sensor FP2", "Aqara Presence Sensor FP1E"]
  ),
  T(
    C6,
    "vs-comparison",
    "philips-hue-motion-sensor-vs-tp-link-tapo-t100",
    "philips hue motion sensor vs tapo t100",
    "Philips Hue Motion Sensor vs TP-Link Tapo T100: Comparativa PIR",
    "Enfrentamos los dos detectores inalámbricos más populares: velocidad de disparo, sensor de lux integrado, necesidad de hub y coste del kit.",
    ["Philips Hue Motion Sensor", "TP-Link Tapo T100 + Hub H100"]
  ),
  // Cluster 6 Informational (16)
  I(
    C6,
    "sensor-pir-vs-radar-microondas-hf-vs-presencia-mmwave",
    "diferencia sensor pir radar microondas y mmwave",
    "Sensor PIR vs Radar Microondas HF vs Presencia mmWave: Cuál Elegir",
    "Por qué un PIR falla en días de 35 °C, por qué el microondas HF atraviesa puertas y por qué el mmWave es el único ideal para baños y despachos.",
    ["Aqara Presence Sensor FP2 / Steinel IS 140-2"],
    { day1: true }
  ),
  I(
    C6,
    "como-regular-sensor-movimiento-time-lux-sens",
    "como regular tornillos sensor movimiento time lux sens",
    "Cómo Regular un Sensor de Movimiento (TIME, LUX y SENS) Sin Fallos",
    "Ajuste paso a paso de los 3 potenciómetros de cualquier detector cableado para evitar que salte de día, con mascotas o que apague demasiado rápido.",
    ["Steinel IS 140-2"],
    { day1: true }
  ),
  I(
    C6,
    "como-conectar-detector-movimiento-3-hilos-esquema",
    "como conectar sensor movimiento 3 hilos esquema",
    "Cómo Conectar un Sensor de Movimiento Cableado de 3 Hilos (Fase, Neutro y Retorno)",
    "Esquema claro de bornes L, N y L' (A) para sustituir un interruptor o controlar varios focos LED en paralelo respetando la carga capacitiva máxima.",
    ["Garza Detector Movimiento 360°"],
    { day1: true }
  ),
  I(
    C6,
    "como-conectar-dos-sensores-movimiento-en-paralelo-pasillo",
    "conectar dos sensores de movimiento en paralelo",
    "Cómo Conectar Dos Sensores de Movimiento en Paralelo en un Pasillo o Escalera",
    "Cableado exacto uniendo salidas L' en paralelo para encender las mismas lámparas desde los dos extremos sin cortocircuitos ni realimentaciones.",
    ["Steinel IS 1 / Garza 360°"]
  ),
  I(
    C6,
    "por-que-se-enciende-solo-sensor-movimiento-falsos-disparos",
    "por que salta solo sensor de movimiento solucion",
    "Por Qué Salta Solo un Sensor de Movimiento (Falsos Disparos y Soluciones)",
    "Corrientes de aire caliente, radiadores, ramas al viento, ventiladores en radar mmWave y picos de red: guía de diagnóstico y corrección.",
    ["Aqara Presence Sensor FP1E"]
  ),
  I(
    C6,
    "como-instalar-luz-automatica-trastero-sin-enchufe",
    "luz con sensor para trastero o armario sin enchufe",
    "Cómo Iluminar un Trastero, Despensa o Armario Sin Enchufe ni Obra",
    "Comparativa práctica entre barras USB-C recargables, plafones a pilas con sensor PIR y autonomía real según encendidos diarios.",
    ["OUILA Pack Luces LED Sensor USB-C"]
  ),
  I(
    C6,
    "interruptor-crepuscular-vs-reloj-astronomico-cuadro-electrico",
    "interruptor crepuscular vs reloj astronomico",
    "Interruptor Crepuscular vs Reloj Astronómico: Qué Conviene en Fachadas y Tiendas",
    "Cuándo conviene medir luz real con fotocélula exterior y cuándo gana el reloj astronómico en carril DIN que calcula orto y ocaso por coordenadas.",
    ["Orbis Data Astro / Steinel NightMatic"]
  ),
  I(
    C6,
    "que-carga-led-soporta-sensor-movimiento-pico-arranque",
    "carga maxima led sensor de movimiento",
    "Por Qué los Sensores de 1.000W Solo Soportan 200W en LED (Pico de Arranque)",
    "El peligro de la corriente inrush capacitiva de los drivers LED que suelda el relé interno del detector y cómo dimensionar con margen de seguridad.",
    ["Steinel IS 140-2 (Compatible LED)"]
  ),
  I(
    C6,
    "donde-colocar-sensor-movimiento-para-que-no-detecte-mascotas",
    "evitar que sensor movimiento detecte mascotas perros",
    "Dónde Colocar un Sensor de Movimiento para que No Salte con Perros o Gatos",
    "Altura de montaje, inclinación del haz PIR, máscaras adhesivas de recorte de lente y filtros de zona en sensores mmWave como Aqara FP2.",
    ["Aqara Presence Sensor FP2"]
  ),
  I(
    C6,
    "como-poner-luz-nocturna-tenue-automatica-madrugada-bano",
    "luz nocturna automatica tenue madrugada bano",
    "Cómo Configurar Luz Nocturna Ultratenue en el Baño de 00:00 a 07:00",
    "Automatiza que tus focos o tiras se enciendan al 100% 4000K de día y al 5% 2200K de madrugada con sensor de presencia para no espabilarte.",
    ["Philips Hue Motion Sensor + Hue GU10"]
  ),
  I(
    C6,
    "por-que-plafon-sensor-radar-detecta-detras-pared-como-ajustarlo",
    "sensor radar microondas detecta a traves de pared",
    "Por Qué un Plafón con Radar Microondas Detecta a Través del Tabique",
    "Comportamiento físico de la onda 5.8 GHz frente a pladur, madera y cristal, y cómo reducir el dial de alcance al 25–50% para confinarlo al pasillo.",
    ["Steinel RS 16 LED Sensor HF"]
  ),
  I(
    C6,
    "como-anular-temporalmente-sensor-movimiento-modo-fijo",
    "dejar fija luz con sensor de movimiento interruptor",
    "Cómo Dejar Fija una Luz con Sensor de Movimiento Cuando Quieras (Bypass)",
    "Instalación de un conmutador manual o función de doble pulsación en sensores modernos para mantener la luz encendida durante cenas o limpiezas.",
    ["Steinel IS 140-2"]
  ),
  I(
    C6,
    "cuanto-ahorra-poner-sensores-presencia-comunidad-vecinos-garaje",
    "ahorro sensores movimiento garaje comunidad vecinos",
    "Cuánto Ahorra Instalar Sensores y Plafones LED en Portales y Garajes",
    "Cálculo real de amortización en comunidades de vecinos frente a pulsadores minutero antiguos y fluorescentes encendidos 24 horas.",
    ["Ledvance Surface Circular Sensor 18W"]
  ),
  I(
    C6,
    "sensor-de-movimiento-2-hilos-sin-neutro-inconvenientes-led",
    "sensor movimiento 2 hilos sin neutro led parpadeo",
    "Sensores de Movimiento de 2 Hilos (Sin Neutro): Por Qué Fallan con LED Bajo Consumo",
    "Cómo fluye la corriente de alimentación a través de la bombilla en detectores de 2 hilos y cuándo necesitas añadir carga mínima o cable neutro.",
    ["Steinel IR 180 UP / Condensador Bypass"]
  ),
  I(
    C6,
    "automatizar-luces-por-geolocalizacion-salir-llegar-casa",
    "automatizar luces al salir y llegar a casa gps",
    "Cómo Apagar Todas las Luces al Salir de Casa y Encenderlas al Llegar",
    "Configuración paso a paso de geofencing fiable multi-usuario en Apple Home, Google Home, Alexa y Philips Hue sin apagar la casa cuando queda alguien.",
    ["Philips Hue Bridge / TP-Link Tapo"]
  ),
  I(
    C6,
    "altura-y-angulo-optimo-detector-movimiento-fachada-entrada",
    "altura optima instalar sensor movimiento exterior",
    "Altura y Orientación Óptima de un Detector de Movimiento en Exterior",
    "Por qué un PIR detecta mucho mejor el movimiento tangencial (cruzando) que frontal y la altura exacta de 2,0 a 2,5 m para cubrir entradas y garajes.",
    ["Steinel IS 140-2"]
  ),

  // =========================================================================
  // CLUSTER 7: LUCES SOLARES Y EXTERIOR IP65 (13 Trans + 16 Info = 29)
  // =========================================================================
  // top-ranking (3)
  T(
    C7,
    "top-ranking",
    "mejores-focos-solares-exterior-sensor-movimiento",
    "mejores focos solares exterior sensor movimiento",
    "Mejores Focos Solares Exterior con Sensor de Movimiento IP65",
    "Comparativa real de focos solares potentes para fachada, patio y garaje en Amazon: Litom 270°, Aootek, Linkind y modelos con panel solar separado.",
    ["Litom Foco Solar Exterior 270° IP65", "Aootek Foco Solar 182 LED Sensor", "Linkind Foco Solar Cabezal Orientable", "T-SUN Foco Solar Panel Separado 5m", "OOWOLF Aplique Solar 3 Cabezales"],
    {
      img: "Modern stone exterior home facade and garden patio at twilight illuminated warmly by a sleek matte black IP65 solar LED wall floodlight mounted above a wooden terrace door",
    }
  ),
  T(
    C7,
    "top-ranking",
    "mejores-proyectores-led-exterior-cableados-ip66",
    "mejores proyectores led exterior ip66",
    "Mejores Proyectores LED Exterior Cableados (20W a 100W · IP65/IP66)",
    "Potencia constante todo el invierno sin depender del sol: comparamos Ledvance Endura Flood, Steinel XLED Home 2, Philips Essential y V-TAC Samsung.",
    ["Ledvance Endura Flood 30W/50W IP65", "Steinel XLED Home 2 Sensor", "Philips Essential SmartBright Flood", "V-TAC Proyector LED Samsung 50W IP65"],
    { day1: true }
  ),
  T(
    C7,
    "top-ranking",
    "mejores-luces-solares-jardin-caminos-vallas",
    "mejores luces solares jardin exterior",
    "Mejores Luces Solares para Jardín, Caminos y Vallas (Todo el Año)",
    "Selección de focos de estaca, balizas de sendero y apliques solares para valla que aguantan lluvia y ofrecen buena autonomía incluso en días nublados.",
    ["Linkind Focos Solares Estaca Jardín", "T-SUN Focos Solares Paisajismo", "Solpex Balizas Solares Camino", "GIGALUMI Luces Solares Valla/Escalón"],
    { day1: true }
  ),
  // product-type (5)
  T(
    C7,
    "product-type",
    "mejores-guirnaldas-luces-exterior-ip65-terraza",
    "mejores guirnaldas luces exterior terraza ip65",
    "Mejores Guirnaldas de Luces Exterior IP65 para Terraza y Pérgola",
    "Comparamos guirnaldas Edison G40/S14 irrompibles enchufables, solares y RGBIC inteligentes: Govee Outdoor String Lights 2, Svater y Bomcosy.",
    ["Govee Outdoor String Lights 2 H7033", "Svater Guirnalda Exterior G40 IP65", "Bomcosy Guirnalda LED S14 Irrompible", "Ollny Guirnalda Solar G40 Terraza"],
    {
      img: "Warm 2200K Edison style IP65 outdoor LED string lights draped gracefully over a wooden Mediterranean terrace pergola during blue hour twilight",
    }
  ),
  T(
    C7,
    "product-type",
    "mejores-balizas-estacas-solares-camino-jardin",
    "mejores balizas estacas solares camino jardin",
    "Mejores Balizas y Estacas Solares LED para Marcar Caminos de Jardín",
    "Guía de compra de balizas solares con cuerpo de acero inoxidable o ABS UV, baterías reemplazables y luz cálida 3000K para senderos y entrada de coche.",
    ["Linkind StarRay Estacas Solares", "Solpex Balizas Solares Acero Inox", "Tomons Balizas Jardín Solares", "Philips Hue Calla Bolardo 24V"]
  ),
  T(
    C7,
    "product-type",
    "mejores-apliques-solares-pared-decorativos-fachada",
    "mejores apliques solares pared fachada decorativos",
    "Mejores Apliques Solares de Pared Bidireccionales para Fachada",
    "Realza muros y columnas sin tirar cable eléctrico: comparativa de apliques solares up-down de luz cálida 3000K con certificación IP65 real.",
    ["Aigostar Aplique Solar Bidireccional", "Linkind Aplique Solar Up-Down IP65", "Ledvance Endura Style Solar Wall", "Philips Tyla Aplique Solar Ultra Efficient"]
  ),
  T(
    C7,
    "product-type",
    "mejores-luces-led-permanentes-exterior-aleros",
    "mejores luces led permanentes exterior aleros",
    "Mejores Luces LED Permanentes de Exterior para Aleros y Fachadas",
    "Iluminación arquitectónica inteligente IP67 para dejar instalada los 365 días del año: Govee Permanent Outdoor Lights 2, Pro y alternativas RGBICW.",
    ["Govee Permanent Outdoor Lights 2 H705A", "Govee Permanent Outdoor Lights Pro H706A", "Eufy Permanent Outdoor Lights E22", "Enbrighten Eternity Permanent Lights"]
  ),
  T(
    C7,
    "product-type",
    "mejores-focos-led-sumergibles-ip68-piscinas-fuentes",
    "mejores focos led sumergibles ip68 piscinas",
    "Mejores Focos LED Sumergibles IP68 (12V) para Piscinas, Fuentes y Estanques",
    "Seguridad SELV de 12V y estanqueidad real IP68: analizamos focos PAR56 de reemplazo para piscina de obra, focos magnéticos y luces de estanque.",
    ["Foco LED Piscina PAR56 12V IP68", "Foco Piscina Superficie Plano 12V IP68", "LyLmLe Foco Magnético Piscina IP68", "T-SUN Focos Sumergibles Estanque IP68"]
  ),
  // single-product (4)
  T(
    C7,
    "single-product",
    "govee-permanent-outdoor-lights-2-h705a-analisis",
    "govee permanent outdoor lights 2 h705a opiniones",
    "Govee Permanent Outdoor Lights 2 (H705A IP67): Análisis Completo",
    "Evaluamos el sistema exterior más vendido de Amazon: 40 lm por punto, blanco cálido diario, soporte Matter, montaje en alero y frente a la versión Pro.",
    ["Govee Permanent Outdoor Lights 2 H705A", "Govee Permanent Outdoor Lights Pro H706A", "Philips Hue Lily Outdoor"]
  ),
  T(
    C7,
    "single-product",
    "steinel-xled-home-2-proyector-sensor-analisis",
    "steinel xled home 2 opiniones analisis",
    "Steinel XLED Home 2: Análisis del Proyector LED Exterior con Sensor",
    "Reseña del foco proyector orientable alemán de 13.7W y 1550 lúmenes con sensor de 180° de alta precisión: durabilidad, óptica opal y frente a Ledvance.",
    ["Steinel XLED Home 2", "Ledvance Endura Flood Sensor 30W", "Philips Essential Flood Sensor"]
  ),
  T(
    C7,
    "single-product",
    "ledvance-endura-flood-sensor-led-ip65-analisis",
    "ledvance endura flood sensor led ip65 opiniones",
    "Ledvance Endura Flood Sensor LED IP65 (20W / 30W / 50W): Análisis",
    "Analizamos la gama de proyectores exteriores Ledvance con cristal templado, cuerpo de aluminio compacto y sensor orientable: pros, contras y rivales.",
    ["Ledvance Endura Flood Sensor 30W", "Steinel XLED Home 2", "V-TAC Proyector LED 50W Sensor"]
  ),
  T(
    C7,
    "single-product",
    "litom-foco-solar-exterior-270-ip65-analisis",
    "litom foco solar exterior 270 opiniones",
    "Litom Foco Solar Exterior 270° IP65: Análisis de Autonomía y Brillo",
    "Ponemos a prueba uno de los focos solares más vendidos en Amazon: ángulo gran angular 270°, 3 modos de encendido, rendimiento en invierno y rivales.",
    ["Litom Foco Solar Exterior 270° IP65", "Aootek Foco Solar 182 LED", "Linkind Foco Solar Cabezal Orientable"]
  ),
  // vs-comparison (1)
  T(
    C7,
    "vs-comparison",
    "govee-permanent-outdoor-lights-2-vs-philips-hue-lily",
    "govee permanent outdoor lights vs philips hue lily",
    "Govee Permanent Outdoor Lights 2 vs Philips Hue Lily: Exterior Smart",
    "Lavado arquitectónico de fachada desde el alero frente a proyectores de suelo 24V Zigbee en jardín: coste por metro, brillo y resistencia climática.",
    ["Govee Permanent Outdoor Lights 2 H705A", "Philips Hue Lily Outdoor Spot"]
  ),
  // Cluster 7 Informational (16)
  I(
    C7,
    "guia-grados-proteccion-ip-ip44-ip54-ip65-ip67-ip68-ik",
    "grados proteccion ip44 ip65 ip67 ip68 iluminacion",
    "Guía de Grados de Protección IP (IP20 a IP68) e Impacto IK en Iluminación",
    "Qué significa cada dígito IP para no quemar luces en porches, jardines, baños o piscinas: tabla exacta de equivalencias y zonas recomendadas.",
    ["Ledvance Endura Flood IP65"],
    { day1: true }
  ),
  I(
    C7,
    "por-que-luces-solares-jardin-duran-poco-invierno-solucion",
    "por que luces solares jardin duran poco invierno",
    "Por Qué tus Luces Solares Duran Poco en Invierno (y 5 Formas de Mejorarlas)",
    "Orientación del panel al sur/norte según hemisferio, degradación de pilas Ni-MH vs LiFePO4, limpieza de suciedad y cuándo usar panel separado con cable.",
    ["T-SUN Foco Solar Panel Separado 5m"],
    { day1: true }
  ),
  I(
    C7,
    "cuantos-lumenes-necesita-foco-exterior-jardin-patio-garaje",
    "cuantos lumenes necesita foco exterior jardin patio",
    "Cuántos Lúmenes Necesita un Foco Exterior para Patio, Entrada o Jardín",
    "Tabla práctica de lúmenes (500 a 5000 lm) y vatios LED según metros cuadrados y altura de fachada para iluminar con seguridad sin deslumbrar a los vecinos.",
    ["Ledvance Endura Flood 30W/50W"],
    { day1: true }
  ),
  I(
    C7,
    "luz-calida-ambar-exterior-atrae-menos-mosquitos-insectos",
    "que color de luz atrae menos mosquitos terraza",
    "Qué Luz Exterior Atrae Menos Mosquitos e Insectos en Terrazas y Jardines",
    "Base científica sobre el espectro UV y azul que atrae polillas e insectos nocturnos y por qué elegir LED 2200K–2700K reduce drásticamente las picaduras.",
    ["Svater Guirnalda G40 2200K IP65"]
  ),
  I(
    C7,
    "iluminacion-exterior-baja-tension-12v-24v-vs-230v-jardin",
    "iluminacion jardin 12v 24v vs 230v seguridad",
    "Iluminación de Jardín a 12V/24V vs 230V Enterrado: Seguridad y Coste",
    "Ventajas del paisajismo a baja tensión seguro con mascotas, niños y riego automático frente a canalizaciones entubadas a 230V.",
    ["Philips Hue Lily 24V Exterior"]
  ),
  I(
    C7,
    "como-iluminar-piscina-estanque-seguridad-selv-12v-ip68",
    "como iluminar piscina seguridad 12v ip68",
    "Cómo Iluminar una Piscina o Estanque con Seguridad (SELV 12V e IP68)",
    "Por qué es obligatorio el transformador de aislamiento 12V fuera del vaso, diferencia entre 12V AC y DC en focos PAR56 y sellado de pasamuros.",
    ["Foco LED Piscina PAR56 12V IP68"]
  ),
  I(
    C7,
    "como-iluminar-terraza-pequena-o-balcon-urbano",
    "como iluminar terraza pequena o balcon",
    "Cómo Iluminar una Terraza Pequeña o Balcón Sin Molestar a los Vecinos",
    "Ideas sin obra eléctrica combinando guirnaldas cálidas de bajo deslumbramiento, lámparas recargables IP54 y balizas solares en maceteros.",
    ["Svater Guirnalda Exterior G40"]
  ),
  I(
    C7,
    "cuantas-guirnaldas-exterior-se-pueden-empalmar-en-serie",
    "cuantas guirnaldas luces exterior se pueden conectar",
    "Cuántas Guirnaldas LED Exterior se Pueden Empalmar sin Fundir el Fusible",
    "Cómo calcular la suma máxima de vatios permitida por el cable del fabricante (ej. máx. 400W) y cómo sellar las uniones macho-hembra contra lluvia.",
    ["Bomcosy Guirnalda Exterior IP65"]
  ),
  I(
    C7,
    "como-cambiar-baterias-18650-nimh-focos-solares",
    "como cambiar bateria luces solares jardin 18650",
    "Cómo Cambiar las Baterías de Focos y Balizas Solares para que Duren Años",
    "Aprende a distinguir celdas 18650 de 3.7V, LiFePO4 de 3.2V y AA Ni-MH de 1.2V para revivir tus luces solares en vez de tirarlas al segundo año.",
    ["Litom Foco Solar Exterior IP65"]
  ),
  I(
    C7,
    "por-que-parpadea-proyector-led-exterior-tras-lluvia-sellar-caja",
    "proyector led exterior parpadea despues de lluvia",
    "Por Qué Parpadea un Foco Exterior Tras la Lluvia y Cómo Sellar Cajas IP68",
    "Cómo evitar filtraciones por capilaridad en el cable usando prensaestopas hacia abajo, bucles antigoteo y cajas estancas con gel aislante IP68.",
    ["Caja Estanca Gel IP68 + Ledvance Endura"]
  ),
  I(
    C7,
    "como-iluminar-fachada-entrada-casa-estetica-y-seguridad",
    "como iluminar fachada y entrada casa",
    "Cómo Iluminar la Fachada y Entrada de Casa: Estética y Disuasión",
    "Combinación ideal de apliques bidireccionales suaves de 2700K en fachada con proyectores de sensor orientados hacia el acceso vehicular.",
    ["Steinel XLED Home 2"]
  ),
  I(
    C7,
    "foco-solar-con-panel-integrado-vs-panel-separado-cable",
    "foco solar panel integrado vs panel separado",
    "Foco Solar con Panel Integrado vs Panel Separado con Cable de 5 Metros",
    "Cuándo es obligatorio elegir un foco solar con placa fotovoltaica independiente (porches techados, entradas a norte, pérgolas y cobertizos).",
    ["T-SUN Foco Solar Panel Separado"]
  ),
  I(
    C7,
    "contaminacion-luminica-exterior-como-cumplir-buenas-practicas",
    "como evitar contaminacion luminica jardin exterior",
    "Contaminación Lumínica en Jardines: Cómo Iluminar Hacia el Suelo sin Desperdiciar Luz",
    "Por qué las luminarias apantalladas de flujo hemisférico superior cero (<3000K) mejoran la seguridad nocturna, el cielo estrellado y la fauna.",
    ["Philips Tyla Aplique Solar"]
  ),
  I(
    C7,
    "como-instalar-luces-permanentes-aleros-govee-paso-a-paso",
    "como instalar luces permanentes exterior aleros",
    "Cómo Instalar Luces Permanentes en Aleros y Cornisas (Distancia a la Pared)",
    "Distancia exacta desde la fachada (5 a 10 cm) para lograr el cono arquitectónico perfecto, fijación con tornillos/clips y empalmes estancos.",
    ["Govee Permanent Outdoor Lights 2"]
  ),
  I(
    C7,
    "cable-exterior-manguera-negra-h07rn-f-iluminacion-jardin",
    "que cable usar para iluminacion exterior jardin",
    "Qué Cable Usar para Iluminación Exterior en Jardín (RZ1-K vs H07RN-F)",
    "Por qué el cable doméstico blanco se cuartea con los rayos UV en un verano y qué tubo corrugado reforzado exige la instalación enterrada.",
    ["Ledvance Endura Flood IP65"]
  ),
  I(
    C7,
    "como-colgar-guirnaldas-en-pergola-o-jardin-cable-acero-tensor",
    "como colgar guirnalda luces exterior sin que caiga",
    "Cómo Colgar Guirnaldas Exteriores en Terraza con Cable Tensor de Acero",
    "Evita que el viento rompa el cable eléctrico de la guirnalda usando kit tensor de acero inoxidable de 2 mm, bridas UV y caída suave catenaria.",
    ["Kit Tensor Acero + Svater Guirnalda G40"]
  ),

  // =========================================================================
  // CLUSTER 8: ILUMINACIÓN COMERCIAL, ESTUDIO Y CULTIVO (14 Trans + 16 Info = 30)
  // =========================================================================
  // top-ranking (2)
  T(
    C8,
    "top-ranking",
    "mejores-pantallas-estancas-led-ip65-garaje-taller",
    "mejores pantallas estancas led ip65 garaje taller",
    "Mejores Pantallas Estancas LED IP65 (120 y 150 cm) para Garaje y Taller",
    "Comparamos las luminarias estancas LED más luminosas y resistentes en Amazon: Ledvance Damp Proof, Philips CoreLine Waterproof y V-TAC Samsung.",
    ["Ledvance Damp Proof LED IP65 120cm", "Ledvance Damp Proof 150cm 55W", "Philips CoreLine Waterproof IP65", "V-TAC Pantalla Estanca Samsung 36W", "Aigostar Pantalla Estanca IP65 120cm"],
    {
      img: "Clean modern residential workshop and garage interior brightly and evenly illuminated by sleek 4000K IP65 waterproof linear LED battens mounted overhead",
    }
  ),
  T(
    C8,
    "top-ranking",
    "mejores-lamparas-led-cultivo-plantas-interior",
    "mejores lamparas led cultivo plantas interior",
    "Mejores Lámparas y Bombillas LED para Plantas de Interior (Full Spectrum)",
    "Ranking de luces de espectro completo con PPFD real para plantas tropicales, suculentas y semilleros: SANSI E27 24W/36W, Spider Farmer SF1000 y Barrina.",
    ["SANSI Bombilla LED Cultivo 36W E27", "SANSI 15W/24W E27 Full Spectrum", "Spider Farmer SF1000 EVO", "Mars Hydro TS 600", "Barrina T5 Barras LED Cultivo"],
    { day1: true }
  ),
  // brand (2)
  T(
    C8,
    "brand",
    "mejores-luces-streaming-elgato-key-light-logitech-litra",
    "mejores luces streaming elgato logitech litra",
    "Luces para Streaming y Videollamadas: Elgato Key Light vs Logitech Litra",
    "Comparamos el catálogo de iluminación de escritorio de Elgato, Logitech y Neewer en Amazon: difusión sin deslumbramiento, control desde PC y soporte.",
    ["Elgato Key Light", "Elgato Key Light Air", "Elgato Key Light Neo", "Logitech Litra Glow", "Logitech Litra Beam LX"],
    { day1: true }
  ),
  T(
    C8,
    "brand",
    "mejores-paneles-led-cultivo-sansi-spider-farmer-mars-hydro",
    "mejores luces cultivo sansi spider farmer mars hydro",
    "Iluminación LED de Cultivo: SANSI vs Spider Farmer vs Mars Hydro",
    "Guía de marcas líderes en Amazon para cultivo indoor y plantas de interior: cerámica óptica SANSI frente a Quantum Boards con diodos Samsung LM301H EVO.",
    ["SANSI 36W / 24W Full Spectrum", "Spider Farmer SF1000 EVO", "Mars Hydro TS 1000", "ViparSpectra P1000"]
  ),
  // product-type (4)
  T(
    C8,
    "product-type",
    "mejores-paneles-led-60x60-ugr19-oficinas-clinicas",
    "mejores paneles led 60x60 ugr 19 oficina",
    "Mejores Paneles LED 60x60 UGR<19 para Oficinas, Clínicas y Aulas",
    "Cumple la normativa de deslumbramiento en falsos techos Armstrong 60x60: comparamos Philips CoreLine, Ledvance Panel Performance y drivers sin flicker.",
    ["Philips CoreLine Panel LED 60x60 UGR<19", "Ledvance Panel LED 600 UGR<19 4000K", "V-TAC Panel LED 60x60 Backlit 40W", "Aigostar Panel LED 60x60 Sin Parpadeo"]
  ),
  T(
    C8,
    "product-type",
    "mejores-campanas-industriales-led-ufo-high-bay",
    "mejores campanas industriales led ufo high bay",
    "Mejores Campanas Industriales LED UFO High Bay (100W, 150W y 200W)",
    "Ilumina naves, almacenes y techos de 5 a 12 metros con eficacia superior a 140 lm/W e IP65: comparativa de Ledvance High Bay, Philips y V-TAC.",
    ["Ledvance High Bay Compact 150W", "Philips CoreLine Highbay", "V-TAC Campana UFO Samsung 150W", "Anten / UFO High Bay 200W IP65"]
  ),
  T(
    C8,
    "product-type",
    "mejores-focos-carril-comercial-cri90-tiendas-escaparates",
    "mejores focos carril comercial cri 90 tiendas",
    "Mejores Focos de Carril Comercial CRI 90+ para Tiendas y Escaparates",
    "Destaca prendas, calzado y producto fresco sin distorsionar colores: comparativa de proyectores de carril trifásico y monofásico de 20W a 40W.",
    ["Ledvance Tracklight Spot CRI 90+", "Philips StyliD / CoreLine Carril", "V-TAC Foco Carril Trifásico 30W CRI90", "Paulmann Foco Carril Comercial"]
  ),
  T(
    C8,
    "product-type",
    "mejores-luxometros-digitales-medir-iluminacion",
    "mejores luxometros digitales medir luz",
    "Mejores Luxómetros Digitales para Auditar la Iluminación Real",
    "Mide con precisión los lux en oficinas, estudios fotográficos, talleres o plantas: comparamos UNI-T UT383BT, Dr.Meter LX1330B y medidores Bluetooth.",
    ["UNI-T UT383BT Luxómetro Bluetooth", "Dr.Meter LX1330B Digital 200.000 Lux", "HoldPeak HP-881D Luxómetro", "BTMETER BT-881E"]
  ),
  // single-product (4)
  T(
    C8,
    "single-product",
    "elgato-key-light-air-analisis-videollamadas",
    "elgato key light air opiniones analisis",
    "Elgato Key Light Air (1400 lm): Análisis para Streaming y Videollamadas",
    "Probamos el panel LED edge-lit con difusor multicapa de Elgato: control Wi-Fi desde PC/Stream Deck, confort visual sin deslumbrar y frente a Litra.",
    ["Elgato Key Light Air", "Elgato Key Light Neo", "Logitech Litra Glow"]
  ),
  T(
    C8,
    "single-product",
    "logitech-litra-glow-analisis-opiniones",
    "logitech litra glow opiniones analisis",
    "Logitech Litra Glow: Análisis de la Luz Compacta TrueSoft para Monitor",
    "Reseña completa del foco USB-C económico de Logitech para Zoom, Teams y YouTube: difusión TrueSoft, sujeción en pantalla y frente a Elgato Key Light Air.",
    ["Logitech Litra Glow", "Logitech Litra Beam LX", "Elgato Key Light Air"]
  ),
  T(
    C8,
    "single-product",
    "sansi-36w-bombilla-led-cultivo-e27-analisis",
    "sansi 36w bombilla led cultivo e27 opiniones",
    "SANSI 36W LED Grow Bulb (E27): Análisis de PPFD y Plantas de Interior",
    "Evaluamos la bombilla cerámica de espectro completo 4000K de SANSI: potencia fotosintética real en monsteras y aromáticas, calor disipado y alternativas.",
    ["SANSI 36W LED Grow Bulb E27", "SANSI 24W Grow LED E27", "Spider Farmer SF1000 EVO"]
  ),
  T(
    C8,
    "single-product",
    "spider-farmer-sf1000-evo-led-cultivo-analisis",
    "spider farmer sf1000 evo opiniones analisis",
    "Spider Farmer SF1000 (Samsung LM301H EVO): Análisis del Panel 100W",
    "Analizamos el Quantum Board de 100W con diodos Samsung LM301H EVO y regulador integrado: eficiencia PPE, cobertura real y comparativa con Mars Hydro.",
    ["Spider Farmer SF1000 EVO 100W", "Mars Hydro TS 1000 150W", "ViparSpectra P1000"]
  ),
  // vs-comparison (2)
  T(
    C8,
    "vs-comparison",
    "elgato-key-light-air-vs-logitech-litra-glow",
    "elgato key light air vs logitech litra glow",
    "Elgato Key Light Air vs Logitech Litra Glow: Qué Luz Elegir para Cámara",
    "1400 lúmenes con pie telescópico y Wi-Fi frente a 250 lúmenes compactos por USB-C en el monitor: cuál te hace ver mejor en Zoom y Twitch.",
    ["Elgato Key Light Air", "Logitech Litra Glow"]
  ),
  T(
    C8,
    "vs-comparison",
    "spider-farmer-sf1000-vs-mars-hydro-ts-1000",
    "spider farmer sf1000 vs mars hydro ts 1000",
    "Spider Farmer SF1000 vs Mars Hydro TS 1000: Comparativa Cultivo LED",
    "Diodos Samsung LM301H EVO de máxima eficacia frente a 150W con reflector económico: PPFD real, temperatura en armario 60×60 y consumo eléctrico.",
    ["Spider Farmer SF1000 EVO", "Mars Hydro TS 1000"]
  ),
  // Cluster 8 Informational (16)
  I(
    C8,
    "que-es-deslumbramiento-ugr-19-oficinas-y-estudios",
    "que es ugr 19 iluminacion oficinas",
    "Qué es el Índice UGR (<19 vs <22) y Por Qué Evita Fatiga Visual en Oficinas",
    "Cómo mide el UGR el deslumbramiento molesto de pantallas y techos LED y por qué la normativa UNE-EN 12464-1 exige UGR<19 frente a ordenadores.",
    ["Philips CoreLine Panel LED 60x60 UGR<19"],
    { day1: true }
  ),
  I(
    C8,
    "normativa-iluminacion-oficinas-comercios-talleres-lux",
    "normativa iluminacion oficinas locales lux une 12464",
    "Normativa de Iluminación en Oficinas, Locales y Talleres (Lux Mínimos)",
    "Resumen práctico de niveles mínimos obligatorios según UNE-EN 12464-1 (España/UE) y NOM-025-STPS (México/Latam) por puesto de trabajo.",
    ["UNI-T UT383BT Luxómetro Digital"],
    { day1: true }
  ),
  I(
    C8,
    "que-son-par-ppfd-dli-lamparas-led-plantas-interior",
    "que es ppfd par dli luces cultivo plantas",
    "PAR, PPFD y DLI en Luces para Plantas: Por Qué los Lúmenes No Sirven",
    "Entiende qué espectro aprovecha realmente la clorofila y cuántos µmol/m²/s necesitan tus plantas de interior para crecer sanas sin quemarse.",
    ["SANSI 36W Bombilla LED Cultivo"],
    { day1: true }
  ),
  I(
    C8,
    "como-iluminar-tienda-ropa-joyeria-panaderia-cri-kelvin",
    "como iluminar tienda ropa panaderia joyeria",
    "Cómo Iluminar una Tienda de Ropa, Panadería, Frutería o Joyería para Vender Más",
    "Temperaturas Kelvin y espectros CRI 90+ específicos que realzan panes dorados, carnes frescas, diamantes y tejidos sin distorsión cromática.",
    ["Ledvance Tracklight Spot CRI 90+"]
  ),
  I(
    C8,
    "esquema-iluminacion-3-puntos-videollamadas-youtube-streaming",
    "iluminacion 3 puntos videollamadas streaming",
    "Esquema de Iluminación de 3 Puntos para Zoom, YouTube y Streaming en Casa",
    "Cómo colocar Key Light a 45°, Fill Light suave y luz de recorte trasera en una habitación pequeña sin parecer quemado ni reflejar en las gafas.",
    ["Elgato Key Light Air"]
  ),
  I(
    C8,
    "distancia-y-horas-lampara-led-cultivo-segun-planta",
    "distancia y horas luz led cultivo plantas interior",
    "A Qué Distancia y Cuántas Horas Poner una Luz LED para Plantas de Interior",
    "Guía práctica para monstera, potos, suculentas, orquídeas, semilleros y hierbas aromáticas evitando hojas amarillas o quemaduras foliares.",
    ["SANSI 24W / 36W Full Spectrum"]
  ),
  I(
    C8,
    "como-calcular-pantallas-estancas-o-campanas-ufo-garaje-nave",
    "cuantas pantallas estancas o campanas ufo necesita un garaje nave",
    "Cómo Calcular Pantallas Estancas o Campanas UFO para un Garaje o Nave",
    "Cálculo de puntos de luz según altura libre (2,5 m vs 6–10 m), separación óptima y comparación entre pantallas 120 cm IP65 y High Bay 150W.",
    ["Ledvance Damp Proof IP65 120cm"]
  ),
  I(
    C8,
    "como-evitar-bandas-negras-parpadeo-video-bajo-luces-led",
    "como evitar bandas negras parpadeo video luces led",
    "Cómo Evitar Bandas Negras (Rolling Shutter) al Grabar Vídeo Bajo Luces LED",
    "Relación entre velocidad de obturación (1/50 o 1/100 en 50Hz Europa vs 1/60 en 60Hz Latam) y drivers PWM de luminarias económicas.",
    ["Elgato Key Light / Logitech Litra"]
  ),
  I(
    C8,
    "como-iluminar-peluqueria-barberia-estudio-maquillaje",
    "como iluminar peluqueria barberia estudio maquillaje",
    "Cómo Iluminar una Peluquería, Barbería o Estudio de Maquillaje (CRI 95+)",
    "Por qué elegir 4000K–4500K con CRI ≥ 95 y R9 alto es vital para evaluar tintes rubios, degradados y tonos de piel sin sorpresas a la salida.",
    ["Philips CoreLine Panel CRI 90+"]
  ),
  I(
    C8,
    "como-iluminar-banco-trabajo-bricolaje-electronica-sin-sombras",
    "como iluminar banco de trabajo taller bricolaje",
    "Cómo Iluminar un Banco de Trabajo de Bricolaje o Electrónica Sin Sombras",
    "Combinación de iluminación lineal doble sobre el banco a 4000K–5000K con flexo articulado de alta densidad para trabajos finos.",
    ["Ledvance Damp Proof + Neatfi Lupa"]
  ),
  I(
    C8,
    "como-usar-luxometro-o-movil-auditar-iluminacion-real",
    "como medir lux con luxometro o movil",
    "Cómo Usar un Luxómetro (o tu Móvil) para Auditar la Luz Real de tu Espacio",
    "Protocolo de medición a 80 cm de altura en escritorios, calibración frente al sensor del smartphone y cuándo conviene comprar un luxómetro real.",
    ["UNI-T UT383BT Luxómetro Digital"]
  ),
  I(
    C8,
    "iluminacion-de-emergencia-autonoma-locales-y-comunidades",
    "iluminacion de emergencia autonoma normativa locales",
    "Iluminación de Emergencia Autónoma en Locales y Comunidades: Claves Técnicas",
    "Qué significa permanente vs no permanente, autonomía mínima de 1 hora, lúmenes exigidos en vías de evacuación y mantenimiento de baterías.",
    ["Normalux / Legrand Emergencia LED"]
  ),
  I(
    C8,
    "amortizacion-roi-cambiar-paneles-fluorescentes-60x60-a-led",
    "ahorro cambiar paneles fluorescentes 60x60 a led",
    "Cuándo Compensa Cambiar Tubos Fluorescentes 60×60 de Oficina a Paneles LED",
    "Ejemplo numérico real de consumo (4×18W + balasto = 86W frente a panel LED de 36W) y meses exactos de retorno de la inversión en jornada laboral.",
    ["Philips CoreLine Panel 60x60"]
  ),
  I(
    C8,
    "como-iluminar-vitrinas-colecciones-y-acuarios-plantados",
    "como iluminar vitrinas colecciones y acuarios led",
    "Cómo Iluminar Vitrinas, Colecciones y Acuarios sin Calor ni Algas",
    "Ventajas de los LED sin radiación UV/infrarroja para no decolorar figuras ni libros y cómo dosificar fotoperiodo y Kelvin (6500K) en acuarios.",
    ["BTF-Lighting COB 24V / Pantalla LED Acuario"]
  ),
  I(
    C8,
    "que-es-factor-potencia-cos-phi-iluminacion-comercial",
    "que es factor de potencia cos phi iluminacion led",
    "Factor de Potencia (cos φ) en Iluminación LED: Cuándo Importa en Locales",
    "Diferencia entre energía activa y reactiva en oficinas o talleres con decenas de luminarias y por qué elegir drivers con PF > 0.90 evita recargos.",
    ["Philips CoreLine / Ledvance Damp Proof"]
  ),
  I(
    C8,
    "que-es-consistencia-cromatica-macadam-sdcm-en-led",
    "que es macadam sdcm consistencia color led",
    "Elipses de MacAdam (SDCM < 3 vs > 6): Por Qué Dos Focos 3000K Se Ven Distintos",
    "Cómo interpretar el parámetro SDCM en fichas profesionales para garantizar que todos los focos de un pasillo o tienda tengan exactamente el mismo tono.",
    ["Philips Master LEDspot ExpertColor"]
  ),
];

// =========================================================================
// ASSIGN DAY-1 INDEXED (60 = 20%) vs VAULT (240 = 80%, 2/day Round-Robin)
// =========================================================================
const CLUSTERS_ORDER = [C1, C2, C3, C4, C5, C6, C7, C8];

// Verify exact counts
const transAll = RAW_ITEMS.filter((x) => x.type === "transactional");
const infoAll = RAW_ITEMS.filter((x) => x.type === "informational");
if (RAW_ITEMS.length !== 300 || transAll.length !== 160 || infoAll.length !== 140) {
  throw new Error(
    `Count mismatch: total=${RAW_ITEMS.length}, trans=${transAll.length}, info=${infoAll.length}`
  );
}

// 1) Pick 60 Day-1 indexed:
//    - ALL 20 requiresImage:true transactional
//    - 16 priority no-image transactional (total 36 trans Day-1)
//    - 24 informational (3 per cluster)
const day1Set = new Set();
for (const item of RAW_ITEMS) {
  if (item.requiresImage) day1Set.add(item.slug);
}
// Add 3 priority info per cluster (= 24)
for (const c of CLUSTERS_ORDER) {
  const cInfos = infoAll.filter((x) => x.cluster === c);
  const picked = cInfos.filter((x) => x.day1Priority).slice(0, 3);
  for (const p of picked) day1Set.add(p.slug);
}
// Add 16 more key transactional spread evenly across clusters so every cluster has 7–8 active Day-1
const day1TargetPerCluster = {
  [C1]: 8,
  [C2]: 8,
  [C3]: 8,
  [C4]: 8,
  [C5]: 7,
  [C6]: 7,
  [C7]: 7,
  [C8]: 7,
};
for (const c of CLUSTERS_ORDER) {
  const currentInCluster = RAW_ITEMS.filter((x) => x.cluster === c && day1Set.has(x.slug)).length;
  const need = day1TargetPerCluster[c] - currentInCluster;
  const candidates = transAll.filter((x) => x.cluster === c && !day1Set.has(x.slug));
  // Prefer day1Priority first, then top-ranking / brand / single-product
  candidates.sort((a, b) => Number(b.day1Priority) - Number(a.day1Priority));
  for (const cand of candidates.slice(0, Math.max(0, need))) {
    day1Set.add(cand.slug);
  }
}

if (day1Set.size !== 60) {
  throw new Error(`Day-1 indexed count is ${day1Set.size}, expected 60`);
}

// 2) Build Round-Robin 240 Vault queue: 2 articles/day (1 trans + 1 info from 2 distinct clusters)
const vaultTransByCluster = Object.fromEntries(
  CLUSTERS_ORDER.map((c) => [c, transAll.filter((x) => x.cluster === c && !day1Set.has(x.slug))])
);
const vaultInfoByCluster = Object.fromEntries(
  CLUSTERS_ORDER.map((c) => [c, infoAll.filter((x) => x.cluster === c && !day1Set.has(x.slug))])
);

function popRoundRobin(buckets, startIdx, avoidCluster = null) {
  for (let step = 0; step < CLUSTERS_ORDER.length; step++) {
    const c = CLUSTERS_ORDER[(startIdx + step) % CLUSTERS_ORDER.length];
    if (c === avoidCluster) continue;
    if (buckets[c].length > 0) return buckets[c].shift();
  }
  for (const c of CLUSTERS_ORDER) {
    if (buckets[c].length > 0) return buckets[c].shift();
  }
  return null;
}

const vaultScheduled = [];
let tCursor = 0;
let iCursor = 4; // offset by half clusters so daily pair is always 2 different clusters
let dayOffset = 1;

while (vaultScheduled.length < 240) {
  const dateIso = addDaysIso(LAUNCH_DATE, dayOffset);
  const first = popRoundRobin(vaultTransByCluster, tCursor) || popRoundRobin(vaultInfoByCluster, iCursor);
  if (first) {
    first.seoStatus = "vault";
    first.releaseAt = dateIso;
    vaultScheduled.push(first);
    tCursor = (CLUSTERS_ORDER.indexOf(first.cluster) + 1) % CLUSTERS_ORDER.length;
  }
  const second =
    popRoundRobin(vaultInfoByCluster, iCursor, first?.cluster) ||
    popRoundRobin(vaultTransByCluster, tCursor, first?.cluster);
  if (second) {
    second.seoStatus = "vault";
    second.releaseAt = dateIso;
    vaultScheduled.push(second);
    iCursor = (CLUSTERS_ORDER.indexOf(second.cluster) + 1) % CLUSTERS_ORDER.length;
  }
  dayOffset++;
}

// 3) Assemble ordered final list:
//    - First: the 20 requiresImage:true Day-1 transactional items
//    - Second: remaining 40 Day-1 indexed items
//    - Third: 240 vault items in strict chronological releaseAt order
const day1Images = RAW_ITEMS.filter((x) => day1Set.has(x.slug) && x.requiresImage).map((x) => ({
  ...x,
  seoStatus: "indexed",
  releaseAt: LAUNCH_DATE,
}));
const day1Rest = RAW_ITEMS.filter((x) => day1Set.has(x.slug) && !x.requiresImage).map((x) => ({
  ...x,
  seoStatus: "indexed",
  releaseAt: LAUNCH_DATE,
}));

const ORDERED = [...day1Images, ...day1Rest, ...vaultScheduled];

// 4) Compute safe relatedClusterSlugs (ONLY pointing to slugs in same cluster with releaseAt <= item.releaseAt)
const finalPlan = ORDERED.map((item, idx) => {
  const sameClusterEligible = ORDERED.filter(
    (other) =>
      other.cluster === item.cluster &&
      other.slug !== item.slug &&
      other.releaseAt <= item.releaseAt
  );
  // Prefer pillar Day-1 items + complementary type
  const sorted = [...sameClusterEligible].sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if (a.type !== b.type) return a.type !== item.type ? -1 : 1;
    return a.releaseAt.localeCompare(b.releaseAt);
  });
  const relatedClusterSlugs = sorted.slice(0, 4).map((x) => x.slug);

  return {
    id: idx + 1,
    type: item.type,
    transactionalSubtype: item.transactionalSubtype,
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    title: item.title,
    metaDescription: item.metaDescription,
    relatedClusterSlugs,
    amazonBrandsModels: item.amazonBrandsModels,
    targetWords: item.targetWords,
    minWords: item.minWords,
    requiresImage: item.requiresImage,
    uniqueVisualBrief: item.uniqueVisualBrief,
    seoStatus: item.seoStatus,
    releaseAt: item.releaseAt,
    status: "pending",
  };
});

// Compact 1-line-per-object JSON format to save tokens
const lines = [
  "[",
  ...finalPlan.map((it, i) => `  ${JSON.stringify(it)}${i < finalPlan.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(OUT_PATH, lines.join("\n") + "\n", "utf8");
console.log(`Generated ${OUT_PATH} with ${finalPlan.length} entries.`);
