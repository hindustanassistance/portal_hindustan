import axios from 'axios';

export const API_BASE = 'https://api.139-59-6-189.nip.io';
export const API_ROOT = 'https://api.139-59-6-189.nip.io';
export const CONTACT_API_URL = 'https://api.139-59-6-189.nip.io/api/contact/';

// Single centralized place for CRM Website API URL & Token
export const CRM_API_BASE = (import.meta.env.VITE_CRM_API_URL || 'http://localhost/crm_hindustan').replace(/\/+$/, '');
export const WEBSITE_API_TOKEN = import.meta.env.VITE_WEBSITE_API_TOKEN || '';
export const CRM_WEBSITE_API_BASE = `${CRM_API_BASE}/api/website`;

export const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

export const API = axios.create({
  baseURL: `${API_ROOT}/api`,
});

export const websiteApi = axios.create({
  baseURL: CRM_WEBSITE_API_BASE,
  headers: {
    Accept: 'application/json',
  },
});

websiteApi.interceptors.request.use((config) => {
  if (WEBSITE_API_TOKEN) {
    config.headers['X-Website-Api-Token'] = WEBSITE_API_TOKEN;
  }
  return config;
});

export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    websiteApi.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
    delete websiteApi.defaults.headers.common.Authorization;
  }
}

export const endpoints = {
  profileEdit: () => `${API_BASE}/api/auth/profile/edit/`,
  forgotPassword: () => `${API_BASE}/api/forgot-password/`,
  setNewPassword: () => `${API_BASE}/api/set-new-password/`,
  changePassword: () => `${API_BASE}/api/change-password/`,
  login: () => `${API_BASE}/api/auth/login/`,
  register: () => `${API_BASE}/api/auth/register/`,
  profile: () => `${API_BASE}/api/auth/profile/`,
  refresh: () => `${API_BASE}/api/auth/token/refresh/`,
  categories: () => `${CRM_WEBSITE_API_BASE}/categories`,
  brands: () => `${CRM_WEBSITE_API_BASE}/brands`,
  models: (brandId) => brandId ? `${CRM_WEBSITE_API_BASE}/brands/${brandId}/models` : `${CRM_WEBSITE_API_BASE}/models`,
  plansGeneralConditions: () => `${CRM_WEBSITE_API_BASE}/plans-general-conditions`,
  plans: () => `${CRM_WEBSITE_API_BASE}/plans`,
  planDetail: (id) => `${CRM_WEBSITE_API_BASE}/plans/${id}`,
  brandPlans: (brandId) => `${CRM_WEBSITE_API_BASE}/brand-plans/${brandId}`,
  brandPlanDetail: (brandId, planId) => `${CRM_WEBSITE_API_BASE}/brand-plans/${brandId}/${planId}`,
  locations: () => `${CRM_WEBSITE_API_BASE}/locations`,
  blogCategories: () => `${CRM_WEBSITE_API_BASE}/blog-categories`,
  blogTags: () => `${CRM_WEBSITE_API_BASE}/tags`,
  blogs: () => `${CRM_WEBSITE_API_BASE}/blogs`,
  blogsFeatured: () => `${CRM_WEBSITE_API_BASE}/blogs/featured`,
  news: () => `${CRM_WEBSITE_API_BASE}/news`,
  newsDetail: (slug) => `${CRM_WEBSITE_API_BASE}/news/${String(slug || '').replace(/^\/+/, '')}`,
  pressReleases: () => `${CRM_WEBSITE_API_BASE}/press-release`,
  pressReleaseDetail: (slug) => `${CRM_WEBSITE_API_BASE}/press-release/${String(slug || '').replace(/^\/+/, '')}`,
  faqs: () => `${CRM_WEBSITE_API_BASE}/faqs`,
  blogDetail: (slugOrPath) => `${CRM_WEBSITE_API_BASE}/blogs/${String(slugOrPath || '').replace(/^\/+/, '')}`,
  testimonials: () => `${CRM_WEBSITE_API_BASE}/testimonials`,
  careersFilters: () => `${CRM_WEBSITE_API_BASE}/careers/filters`,
  careers: () => `${CRM_WEBSITE_API_BASE}/careers`,
  careerDetail: (idOrSlug) => `${CRM_WEBSITE_API_BASE}/careers/${idOrSlug}`,
  careerApply: () => `${CRM_WEBSITE_API_BASE}/careers/apply`,
  rsaOptions: () => `${CRM_WEBSITE_API_BASE}/rsa-calculator/options`,
  rsaTowingMethods: () => `${CRM_WEBSITE_API_BASE}/rsa-calculator/towing-methods`,
  rsaPrice: () => `${CRM_WEBSITE_API_BASE}/rsa-calculator/price`,
  rsaCalculate: () => `${CRM_WEBSITE_API_BASE}/rsa-calculator/calculate`,
  rsaSendToLead: () => `${CRM_WEBSITE_API_BASE}/rsa-calculator/send-to-lead`,
  news: () => `${CRM_WEBSITE_API_BASE}/news`,
  newsDetail: (slug) => `${CRM_WEBSITE_API_BASE}/news/${String(slug || '').replace(/^\/+/, '')}`,
  pressReleases: () => `${CRM_WEBSITE_API_BASE}/press-release`,
  pressReleaseDetail: (slug) => `${CRM_WEBSITE_API_BASE}/press-release/${String(slug || '').replace(/^\/+/, '')}`,
  faqs: () => `${CRM_WEBSITE_API_BASE}/faqs`,
  services: () => `${CRM_WEBSITE_API_BASE}/services`,
  serviceCategories: () => `${CRM_WEBSITE_API_BASE}/service-categories`,
  serviceDetail: (slug) => `${CRM_WEBSITE_API_BASE}/services/slug/${slug}`,
  serviceDetailByCity: (slug, city) => `${CRM_WEBSITE_API_BASE}/services/${slug}/${city}`,
  providers: () => `${CRM_WEBSITE_API_BASE}/providers`,
  serviceCategories: () => `${CRM_WEBSITE_API_BASE}/service-categories`,
  ourClients: () => `${CRM_WEBSITE_API_BASE}/our-clients`,
  spotlights: () => `${CRM_WEBSITE_API_BASE}/spotlights`,
  gallery: () => `${CRM_WEBSITE_API_BASE}/gallery`,
  aboutStats: () => `${CRM_WEBSITE_API_BASE}/about-stats`,
  seoConfig: () => `${CRM_WEBSITE_API_BASE}/seo-config`,
  customerLogin: () => `${CRM_WEBSITE_API_BASE}/customer/login`,
  customerDashboard: () => `${CRM_WEBSITE_API_BASE}/customer/dashboard`,
  customerProfile: () => `${CRM_WEBSITE_API_BASE}/customer/profile`,
  customerUpdateProfile: () => `${CRM_WEBSITE_API_BASE}/customer/profile`,
  customerChangePassword: () => `${CRM_WEBSITE_API_BASE}/customer/change-password`,
  customerPolicies: () => `${CRM_WEBSITE_API_BASE}/customer/policies`,
  policyPdf: (id) => `${CRM_WEBSITE_API_BASE}/policies/${id}/pdf`,
  customerLogout: () => `${CRM_WEBSITE_API_BASE}/customer/logout`,
  createRazorpayOrder: () => `${CRM_WEBSITE_API_BASE}/razorpay/create-order`,
  verifyRazorpayPayment: () => `${CRM_WEBSITE_API_BASE}/razorpay/verify-payment`,
  cookieConsent: () => `${API_BASE}/api/cookie-consent/`,
  myOrderList: () => `${API_BASE}/api/plans/my-orders/`,
};
