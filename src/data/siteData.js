import defaultSrc from "../../public/meta-default-image.png";

const siteUrl = import.meta.env.PUBLIC_SITE_URL || "https://example.com/";

// Fallbacks used when a page doesn't pass its own SEO data
export const baseData = {
  title: "Airdrie Children’s Festival",
  organizationName: "Airdrie Children’s Festival Society",
  description:
    "After many years of bringing families together, the Airdrie Children’s Festival is coming to a close. A farewell and thank you from our board.",
  siteImg: new URL(defaultSrc.src, siteUrl).href,
  url: siteUrl,
  // schema.org type for the Organization block (non-profit society)
  schemaType: "NGO",
  addressLocality: "Airdrie",
  addressRegion: "AB",
  addressCountry: "CA",
  locale: "en_CA",
};
