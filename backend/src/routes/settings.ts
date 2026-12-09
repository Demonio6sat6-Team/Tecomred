import { Router } from "express";
import type { RowDataPacket } from "mysql2";
import pool from "../config/mysql.js";
import { requireApiKey } from "../middleware/auth.js";
import { settingsSchema } from "../types/settings.js";

export const settingsRouter = Router();

let tableEnsured = false;
async function ensureSettingsTable() {
  if (tableEnsured) return;
  await pool.query(
    "CREATE TABLE IF NOT EXISTS store_settings (" +
      "  id TINYINT UNSIGNED NOT NULL PRIMARY KEY," +
      "  content JSON NOT NULL," +
      "  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP" +
      ")",
  );
  tableEnsured = true;
}

const fallbackSettings: Record<string, any> = {
  storeName: "SiscomRed",
  storeEmail: "siscomred2017@gmail.com",
  storePhone: "+51 997 176 721",
  storeAddress: "Av. Javier Prado Este 4200, San Isidro, Lima",
  supportHours: "Lun-Vie 9am-7pm",
  storeWebsite: "https://siscomred.pe",
  freeShippingMin: "300",
  currency: "PEN",
  taxRate: "18",
  maintenanceMode: false,
  showOutOfStock: true,
  allowReviews: true,
  showAnnouncementBar: false,
  brands: [
    { name: "Cisco", colorClass: "text-blue-400" },
    { name: "MikroTik", colorClass: "text-red-400" },
    { name: "Ubiquiti", colorClass: "text-sky-400" },
    { name: "Intel", colorClass: "text-blue-300" },
    { name: "Samsung", colorClass: "text-blue-500" },
    { name: "Kingston", colorClass: "text-red-500" },
    { name: "TP-Link", colorClass: "text-green-400" },
    { name: "Seagate", colorClass: "text-emerald-400" },
  ],
  categories: [
    "Switches", "Routers", "Cables", "Procesadores",
    "Memorias RAM", "Almacenamiento", "Tarjetas de Red", "Access Points", "Herramientas"
  ],
  aboutBadge: "Conoce SiscomRed",
  aboutExploreButton: "Explorar catálogo",
  aboutContactButton: "Hablar con nosotros",
  aboutTitleMain: "Tecnología que conecta",
  aboutTitleHighlight: "tus proyectos.",
  aboutDescription: "Somos especialistas en sistemas, redes y equipos de cómputo. Te ayudamos a elegir la solución adecuada con asesoría cercana y productos para cada proyecto.",
  aboutHighlight1: "Equipos para cada necesidad",
  aboutHighlight2: "Asesoría personalizada",
  aboutHeroCard1Title: "Redes para avanzar",
  aboutHeroCard1Description: "Soluciones para hogares y empresas",
  aboutHeroCard2Title: "Tecnología con respaldo",
  aboutHeroCard2Description: "Te acompañamos desde la elección.",
  aboutNetworkLabel: "Conectividad",
  aboutProductImageTitle: "Equipos para conectar más",
  aboutImage1: "/productos_tienda_tecnologia_20/13_router_wifi.png",
  aboutImage2: "/productos_tienda_tecnologia_20/14_switch_red.png",
  aboutPurposeEyebrow: "Lo que nos mueve",
  aboutPurposeTitle: "Una mejor experiencia en tecnología",
  aboutPurposeDescription: "Combinamos un catálogo especializado con orientación clara para que cada compra responda a una necesidad real.",
  aboutMissionTitle: "Nuestra misión",
  aboutMission: "Brindar soluciones tecnológicas de red confiables y accesibles para empresas y hogares del Perú.",
  aboutVisionTitle: "Nuestra visión",
  aboutVision: "Ser la tienda líder en equipos de redes y tecnología en la región, reconocida por calidad y servicio.",
  aboutTeamEyebrow: "Personas detrás de SiscomRed",
  aboutTeamTitle: "Nuestro equipo",
  aboutTeamDescription: "Personas listas para orientarte en tus compras y proyectos de tecnología.",
  aboutCtaEyebrow: "Estamos para ayudarte",
  aboutCtaTitle: "Encuentra la tecnología que tu proyecto necesita.",
  aboutCtaButton: "Solicitar asesoría",
  aboutTeam: [
    { name: "Carlos Mendoza", role: "Gerente General", image: "https://i.pravatar.cc/150?img=11" },
    { name: "Lucía Torres", role: "Jefa de Ventas", image: "https://i.pravatar.cc/150?img=47" },
    { name: "Miguel Ríos", role: "Soporte Técnico", image: "https://i.pravatar.cc/150?img=15" },
    { name: "Ana Paredes", role: "Atención al Cliente", image: "https://i.pravatar.cc/150?img=45" },
  ],
  projects: [
    { icon: "building", title: "Red Corporativa — Empresa Minera", description: "Instalación de infraestructura de red con switches Cisco y cableado estructurado para 200 puestos de trabajo.", tags: ["Cisco", "Cableado Cat6A", "VLANs"], year: "2024" },
    { icon: "wifi", title: "Cobertura Wi-Fi — Centro Comercial", description: "Despliegue de 45 access points Ubiquiti para cobertura total en un centro comercial de 3 pisos.", tags: ["Ubiquiti", "Wi-Fi 6", "UniFi"], year: "2024" },
    { icon: "server", title: "Data Center — Municipalidad", description: "Diseño e implementación de sala de servidores con switches core MikroTik y sistema de respaldo.", tags: ["MikroTik", "Servidores", "UPS"], year: "2023" },
    { icon: "shield", title: "Seguridad de Red — Hospital Regional", description: "Configuración de firewall, segmentación de red y monitoreo 24/7 para un hospital con 500 dispositivos.", tags: ["Firewall", "VPN", "Monitoreo"], year: "2023" },
    { icon: "wifi", title: "Internet Rural — Comunidades Andinas", description: "Proyecto de conectividad para 8 comunidades rurales usando enlaces punto a punto y equipos MikroTik.", tags: ["MikroTik", "Punto a Punto", "Rural"], year: "2022" },
    { icon: "building", title: "Red Universitaria — Campus Norte", description: "Actualización completa de la red universitaria con fibra óptica y switching de alta disponibilidad.", tags: ["Fibra Óptica", "Alta Disponibilidad", "Core Switch"], year: "2022" },
  ],
  projectsBadge: "Portafolio",
  projectsTitle: "Proyectos que hablan por",
  projectsTitleHighlight: "nuestra experiencia",
  projectsDescription: "Hemos ejecutado proyectos de redes y tecnología para empresas, instituciones públicas y comunidades en todo el Perú. Cada proyecto es un testimonio de nuestro compromiso con la calidad.",
  projectsCtaTitle: "¿Tienes un proyecto en mente?",
  projectsCtaDescription: "Cuéntanos tu necesidad y te preparamos una solución a medida.",
  projectsCtaButton: "Contáctanos",
  stat1Value: "500", stat1Suffix: "+", stat1Label: "Productos en stock",
  stat2Value: "2000", stat2Suffix: "+", stat2Label: "Clientes satisfechos",
  stat3Value: "10", stat3Suffix: " años", stat3Label: "De experiencia",
  stat4Value: "24", stat4Suffix: "/7", stat4Label: "Soporte técnico"
};

async function readSettings() {
  try {
    await ensureSettingsTable();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT content FROM store_settings WHERE id = 1",
    );
    const content = rows[0]?.content;
    if (!content) return fallbackSettings;
    const raw = typeof content === "string" ? JSON.parse(content) : content;
    const parsed = settingsSchema.safeParse(raw);
    return parsed.success ? { ...fallbackSettings, ...parsed.data } : (raw ?? fallbackSettings);
  } catch {
    return fallbackSettings;
  }
}

settingsRouter.use((_req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

settingsRouter.get("/", async (_req, res) => {
  try {
    res.json({ data: await readSettings() });
  } catch (error) {
    res.json({ data: fallbackSettings });
  }
});

settingsRouter.patch("/", requireApiKey, async (req, res) => {
  const parsed = settingsSchema.safeParse(req.body);
  if (!parsed.success || !Object.keys(parsed.data ?? {}).length) {
    return res.status(400).json({
      error: "Configuración inválida",
      details: !parsed.success ? parsed.error.flatten() : undefined,
    });
  }

  try {
    await ensureSettingsTable();
    const content = JSON.stringify(parsed.data);
    // Mezcla atómica: editar Nosotros no sobrescribe los ajustes o las marcas.
    await pool.execute(
      "INSERT INTO store_settings (id, content) VALUES (1, ?) ON DUPLICATE KEY UPDATE content = JSON_MERGE_PATCH(content, ?)",
      [content, content],
    );
    return res.json({ data: await readSettings() });
  } catch (error) {
    return res.status(503).json({ error: "No se pudo guardar la configuración en la base de datos" });
  }
});
