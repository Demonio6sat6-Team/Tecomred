import { z } from "zod";

const text = z.string().max(10000);
const shortText = z.string().max(500);

// Solo contenido público. Nunca aceptar ni publicar credenciales del panel.
export const settingsSchema = z
  .object({
    storeName: shortText,
    storeEmail: shortText,
    storePhone: shortText,
    storeAddress: shortText,
    supportHours: shortText,
    storeWebsite: shortText,
    freeShippingMin: shortText,
    currency: shortText,
    taxRate: shortText,
    maintenanceMode: z.boolean(),
    showOutOfStock: z.boolean(),
    allowReviews: z.boolean(),
    showAnnouncementBar: z.boolean(),
    gaId: shortText,
    brands: z
      .array(z.object({ name: shortText, colorClass: shortText }))
      .max(200),
    categories: z.array(shortText).max(200),
    aboutBadge: shortText,
    aboutExploreButton: shortText,
    aboutContactButton: shortText,
    aboutTitleMain: shortText,
    aboutTitleHighlight: shortText,
    aboutDescription: text,
    aboutHighlight1: shortText,
    aboutHighlight2: shortText,
    aboutHeroCard1Title: shortText,
    aboutHeroCard1Description: shortText,
    aboutHeroCard2Title: shortText,
    aboutHeroCard2Description: shortText,
    aboutNetworkLabel: shortText,
    aboutProductImageTitle: shortText,
    aboutImage1: shortText,
    aboutImage2: shortText,
    aboutPurposeEyebrow: shortText,
    aboutPurposeTitle: shortText,
    aboutPurposeDescription: text,
    aboutMissionTitle: shortText,
    aboutMission: text,
    aboutVisionTitle: shortText,
    aboutVision: text,
    aboutTeamEyebrow: shortText,
    aboutTeamTitle: shortText,
    aboutTeamDescription: text,
    aboutCtaEyebrow: shortText,
    aboutCtaTitle: text,
    aboutCtaButton: shortText,
    aboutTeam: z
      .array(z.object({ name: shortText, role: shortText, image: text }))
      .max(100),
    projects: z.array(z.object({
      title: shortText,
      description: text,
      tags: z.array(shortText).max(30),
      year: shortText,
      icon: z.enum(["building", "wifi", "server", "shield"]),
    })).max(100),
    stat1Value: shortText,
    stat1Suffix: shortText,
    stat1Label: shortText,
    stat2Value: shortText,
    stat2Suffix: shortText,
    stat2Label: shortText,
    stat3Value: shortText,
    stat3Suffix: shortText,
    stat3Label: shortText,
    stat4Value: shortText,
    stat4Suffix: shortText,
    stat4Label: shortText,
  })
  .partial();
