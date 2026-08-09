import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/constants/site";
import { heroContent, aboutContent } from "@/constants/content";
import { normalizeMapEmbedUrl } from "@/lib/format";
import {
  banksToText,
  defaultBanks,
  defaultHeroSlides,
  defaultHomeSlides,
  defaultPaymentMethods,
  defaultSocials,
  defaultWallets,
  parseJsonArray,
  type BankAccount,
  type HeroSlide,
  type HomeSlide,
  type PaymentMethodSetting,
  type SocialLink,
  type WalletAccount,
} from "@/lib/cms-types";

export type ResolvedSiteSettings = {
  siteName: string;
  tagline: string;
  description: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  whatsappHref: string;
  email: string;
  emailHref: string;
  address: string;
  mapEmbedUrl: string;
  hoursWeekdays: string;
  hoursSunday: string;
  heroHeading: string;
  heroSubheading: string;
  heroImage: string;
  heroSlides: HeroSlide[];
  homeSlides: HomeSlide[];
  aboutTitle: string;
  aboutBody: string;
  shippingFee: string;
  socials: SocialLink[];
  bankAccounts: BankAccount[];
  bankDetails: string;
  walletAccounts: WalletAccount[];
  paymentMethods: PaymentMethodSetting[];
  raw: Record<string, string>;
};

export function defaultSiteSettings(): Record<string, string> {
  const socials = defaultSocials();
  const banks = defaultBanks();
  const wallets = defaultWallets();
  const paymentMethods = defaultPaymentMethods();
  const heroSlides = defaultHeroSlides();
  const homeSlides = defaultHomeSlides();
  return {
    siteName: siteConfig.name,
    tagline: siteConfig.tagline,
    description: siteConfig.description,
    phone: siteConfig.contact.phone,
    phoneHref: siteConfig.contact.phoneHref,
    whatsapp: siteConfig.contact.whatsapp,
    whatsappHref: siteConfig.contact.whatsappHref,
    email: siteConfig.contact.email,
    emailHref: siteConfig.contact.emailHref,
    address: siteConfig.location.address,
    mapEmbedUrl: siteConfig.location.mapEmbedUrl,
    hoursWeekdays: siteConfig.hours.weekdays,
    hoursSunday: siteConfig.hours.sunday,
    heroHeading: heroContent.heading,
    heroSubheading: heroContent.subheading,
    heroImage: heroContent.backgroundImage,
    heroSlidesJson: JSON.stringify(heroSlides),
    homeSlidesJson: JSON.stringify(homeSlides),
    aboutTitle: aboutContent.title,
    aboutBody: aboutContent.paragraphs.join("\n\n"),
    shippingFee: "500",
    socialsJson: JSON.stringify(socials),
    bankAccountsJson: JSON.stringify(banks),
    bankDetails: banksToText(banks),
    walletAccountsJson: JSON.stringify(wallets),
    paymentMethodsJson: JSON.stringify(paymentMethods),
  };
}

export async function getSiteSettingsMap(): Promise<Record<string, string>> {
  const defaults = defaultSiteSettings();
  try {
    const rows = await prisma.siteSetting.findMany();
    return {
      ...defaults,
      ...Object.fromEntries(rows.map((r) => [r.key, r.value])),
    };
  } catch {
    return defaults;
  }
}

export async function getResolvedSiteSettings(): Promise<ResolvedSiteSettings> {
  const raw = await getSiteSettingsMap();
  const socials = parseJsonArray<SocialLink>(raw.socialsJson, defaultSocials());
  const bankAccounts = parseJsonArray<BankAccount>(
    raw.bankAccountsJson,
    defaultBanks(),
  );
  const walletAccounts = parseJsonArray<WalletAccount>(
    raw.walletAccountsJson,
    defaultWallets(),
  );
  const paymentMethods = parseJsonArray<PaymentMethodSetting>(
    raw.paymentMethodsJson,
    defaultPaymentMethods(),
  );
  const parsedSlides = parseJsonArray<HeroSlide>(raw.heroSlidesJson, []);
  const parsedHomeSlides = parseJsonArray<HomeSlide>(raw.homeSlidesJson, []);
  const homeSlides =
    parsedHomeSlides.length > 0 || raw.homeSlidesJson === "[]"
      ? parsedHomeSlides
      : defaultHomeSlides();
  const heroHeading = raw.heroHeading || heroContent.heading;
  const heroSubheading = raw.heroSubheading || heroContent.subheading;
  let heroSlides: HeroSlide[];
  if (parsedSlides.length > 0) {
    heroSlides = parsedSlides;
  } else if (raw.heroSlidesJson === "[]") {
    heroSlides = [
      {
        id: "empty",
        image: "",
        heading: heroHeading,
        subheading: heroSubheading,
        enabled: true,
      },
    ];
  } else {
    heroSlides = defaultHeroSlides(
      raw.heroImage || heroContent.backgroundImage,
      heroHeading,
      heroSubheading,
    );
  }
  const phone = raw.phone || siteConfig.contact.phone;
  const email = raw.email || siteConfig.contact.email;
  const whatsapp = raw.whatsapp || siteConfig.contact.whatsapp;
  const digits = whatsapp.replace(/\D/g, "");

  return {
    siteName: raw.siteName,
    tagline: raw.tagline,
    description: raw.description || siteConfig.description,
    phone,
    phoneHref:
      raw.phoneHref ||
      `tel:${digits.startsWith("92") ? `+${digits}` : phone}`,
    whatsapp,
    whatsappHref: raw.whatsappHref || `https://wa.me/${digits}`,
    email,
    emailHref: raw.emailHref || `mailto:${email}`,
    address: raw.address,
    mapEmbedUrl: normalizeMapEmbedUrl(
      raw.mapEmbedUrl || siteConfig.location.mapEmbedUrl,
    ),
    hoursWeekdays: raw.hoursWeekdays,
    hoursSunday: raw.hoursSunday,
    heroHeading,
    heroSubheading,
    heroImage: raw.heroImage,
    heroSlides,
    homeSlides,
    aboutTitle: raw.aboutTitle,
    aboutBody: raw.aboutBody,
    shippingFee: raw.shippingFee || "500",
    socials,
    bankAccounts,
    bankDetails: raw.bankDetails || banksToText(bankAccounts),
    walletAccounts,
    paymentMethods,
    raw,
  };
}

/** @deprecated use getSiteSettingsMap */
export async function getSiteSettings() {
  return getSiteSettingsMap();
}

export async function getSetting(key: string, fallback = "") {
  const settings = await getSiteSettingsMap();
  return settings[key] ?? fallback;
}
