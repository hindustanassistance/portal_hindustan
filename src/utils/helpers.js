export const CONSENT_KEY = "cookie_consent_choice";
export const footerlogo = "/assets/footer-logo-Clx8WjMU.png";
export const serviceImg1 = "/assets/service-img-1-BARazfwn.webp";
export const serviceImg2 = "/assets/service-img-2-RMZu3mF9.webp";
export const serviceImg3 = "/assets/service-img-3-w5EF9Tv3.webp";
export const apppreview = "/assets/apppreview-DvXhndA_.png";
export const blog1 = "/assets/blog-1-C4g7TTwH.png";
export const blog2 = "/assets/blog-2-d4bxmlmL.jpg";

export const generateCaptcha = () => {
  const e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  return Array.from({
    length: 6
  }, () => e.charAt(Math.floor(Math.random() * e.length))).join("");
};

export function getCitySlug(e) {
  return (e == null ? void 0 : e.slug) ?? (e == null ? void 0 : e.city_slug) ?? (e == null ? void 0 : e.citySlug) ?? (e == null ? void 0 : e.id) ?? "";
}

export function getCityName(e) {
  return (e == null ? void 0 : e.name) ?? (e == null ? void 0 : e.city_name) ?? (e == null ? void 0 : e.cityName) ?? getCitySlug(e);
}

export function asList(e) {
  return Array.isArray(e) ? e : Array.isArray(e == null ? void 0 : e.results) ? e.results : Array.isArray(e == null ? void 0 : e.data) ? e.data : [];
}

export const formatDate = e => e ? new Date(e).toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric"
}) : "";

export function getServicePayload(e) {
  var t;
  return ((t = e == null ? void 0 : e.data) == null ? void 0 : t.data) ?? (e == null ? void 0 : e.data) ?? null;
}