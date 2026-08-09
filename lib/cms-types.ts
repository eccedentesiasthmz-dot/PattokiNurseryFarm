import { heroContent } from "@/constants/content";

export type SocialLink = {
  id: string;
  platform: string;
  label: string;
  url: string;
  enabled: boolean;
};

export type BankAccount = {
  id: string;
  bankName: string;
  accountTitle: string;
  accountNumber: string;
  iban: string;
  enabled: boolean;
};

export type WalletAccount = {
  id: string;
  provider: "jazzcash" | "easypaisa";
  accountTitle: string;
  accountNumber: string;
  enabled: boolean;
};

export type PaymentMethodId =
  | "COD"
  | "BANK_TRANSFER"
  | "JAZZCASH"
  | "EASYPAISA";

export type PaymentMethodSetting = {
  id: PaymentMethodId;
  label: string;
  enabled: boolean;
  requiresReceipt: boolean;
};

export type HeroSlide = {
  id: string;
  image: string;
  heading: string;
  subheading: string;
  enabled: boolean;
};

/** Contained top-of-page promo slider (not full-bleed). */
export type HomeSlide = {
  id: string;
  image: string;
  link: string;
  enabled: boolean;
};

export function parseJsonArray<T>(raw: string | undefined | null, fallback: T[]): T[] {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

export function defaultSocials(): SocialLink[] {
  return [
    {
      id: "facebook",
      platform: "facebook",
      label: "Facebook",
      url: "https://facebook.com/",
      enabled: true,
    },
    {
      id: "instagram",
      platform: "instagram",
      label: "Instagram",
      url: "https://instagram.com/",
      enabled: true,
    },
    {
      id: "youtube",
      platform: "youtube",
      label: "YouTube",
      url: "https://youtube.com/",
      enabled: true,
    },
    {
      id: "tiktok",
      platform: "tiktok",
      label: "TikTok",
      url: "",
      enabled: false,
    },
  ];
}

export function defaultBanks(): BankAccount[] {
  return [
    {
      id: "hbl-main",
      bankName: "HBL",
      accountTitle: "Pattoki Nursery Farm",
      accountNumber: "0000-0000000000",
      iban: "PK00HABB0000000000000000",
      enabled: true,
    },
  ];
}

export function banksToText(banks: BankAccount[]) {
  return banks
    .filter((b) => b.enabled)
    .map(
      (b) =>
        `Bank: ${b.bankName}\nAccount Title: ${b.accountTitle}\nAccount No: ${b.accountNumber}\nIBAN: ${b.iban}`,
    )
    .join("\n\n");
}

export function defaultWallets(): WalletAccount[] {
  return [
    {
      id: "jazzcash-main",
      provider: "jazzcash",
      accountTitle: "Pattoki Nursery Farm",
      accountNumber: "03001234567",
      enabled: true,
    },
    {
      id: "easypaisa-main",
      provider: "easypaisa",
      accountTitle: "Pattoki Nursery Farm",
      accountNumber: "03007654321",
      enabled: true,
    },
  ];
}

export function defaultPaymentMethods(): PaymentMethodSetting[] {
  return [
    {
      id: "COD",
      label: "Cash on Delivery",
      enabled: true,
      requiresReceipt: false,
    },
    {
      id: "BANK_TRANSFER",
      label: "Bank Transfer",
      enabled: true,
      requiresReceipt: true,
    },
    {
      id: "JAZZCASH",
      label: "JazzCash",
      enabled: true,
      requiresReceipt: true,
    },
    {
      id: "EASYPAISA",
      label: "Easypaisa",
      enabled: true,
      requiresReceipt: true,
    },
  ];
}

export function walletsToText(
  wallets: WalletAccount[],
  provider: "jazzcash" | "easypaisa",
) {
  const label = provider === "jazzcash" ? "JazzCash" : "Easypaisa";
  return wallets
    .filter((w) => w.enabled && w.provider === provider)
    .map(
      (w) =>
        `${label}\nAccount Title: ${w.accountTitle}\nAccount / Mobile: ${w.accountNumber}`,
    )
    .join("\n\n");
}

export function defaultHeroSlides(
  image = heroContent.backgroundImage,
  heading = heroContent.heading,
  subheading = heroContent.subheading,
): HeroSlide[] {
  return [
    {
      id: "hero-1",
      image,
      heading,
      subheading,
      enabled: true,
    },
  ];
}

export function defaultHomeSlides(): HomeSlide[] {
  return [
    {
      id: "home-1",
      image: heroContent.backgroundImage,
      link: "/shop",
      enabled: true,
    },
  ];
}
