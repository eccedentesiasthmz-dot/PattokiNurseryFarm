/**
 * Central site configuration — edit contact details here.
 * Replace placeholder phone / WhatsApp / email with real business values.
 */
export const siteConfig = {
  name: "Pattoki Nursery Farm",
  tagline:
    "Pakistan's Trusted Nursery for Landscaping, Plant Export & Premium Green Solutions",
  description:
    "Pattoki Nursery Farm is a premium nursery in Pattoki, Punjab, specializing in landscaping, plant export, and a wide range of indoor, outdoor, flowering, fruiting, succulent, cactus, and spiral plants.",
  url: "https://pattokinurseryfarm.com",
  locale: "en_PK",
  location: {
    city: "Pattoki",
    district: "Kasur",
    province: "Punjab",
    country: "Pakistan",
    address:
      "Main Nursery Road, Near Pattoki Bypass, Pattoki, District Kasur, Punjab, Pakistan",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3420.3105267844985!2d73.81508257559047!3d30.98971747446149!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzDCsDU5JzIzLjAiTiA3M8KwNDknMDMuNiJF!5e0!3m2!1sen!2s!4v1786264556933!5m2!1sen!2s",
  },
  contact: {
    // TODO: Replace with real business numbers
    phone: "+92 300 1234567",
    phoneHref: "tel:+923001234567",
    whatsapp: "+92 300 1234567",
    whatsappHref: "https://wa.me/923001234567",
    email: "info@pattokinurseryfarm.com",
    emailHref: "mailto:info@pattokinurseryfarm.com",
  },
  hours: {
    weekdays: "Monday – Saturday: 8:00 AM – 6:00 PM",
    sunday: "Sunday: 9:00 AM – 2:00 PM",
  },
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "About", href: "/#about" },
    { label: "Categories", href: "/#categories" },
    { label: "Landscaping", href: "/#landscaping" },
    { label: "Export", href: "/#export" },
    { label: "Gallery", href: "/#gallery" },
    { label: "Contact", href: "/#contact" },
  ],
  footerLinks: [
    { label: "Shop Plants", href: "/shop" },
    { label: "About Us", href: "/#about" },
    { label: "Plant Categories", href: "/#categories" },
    { label: "Landscaping Projects", href: "/#landscaping" },
    { label: "Plant Export", href: "/#export" },
    { label: "Gallery", href: "/#gallery" },
    { label: "My Account", href: "/account" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;
