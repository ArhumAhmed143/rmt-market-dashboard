import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const marketApi = {
  async getOverview() {
    const res = await api.get('/market/overview');
    return res.data.data;
  },

  async getCategories() {
    const res = await api.get('/market/categories');
    return res.data.data;
  },

  async getSuppliers() {
    const res = await api.get('/market/suppliers');
    return res.data.data;
  },

  async getRegulatory() {
    const res = await api.get('/regulatory/drap');
    return res.data.data;
  },

  async getReferenceCountries() {
    const res = await api.get('/regulatory/reference-countries');
    return res.data.data;
  },

  async submitInquiry(inquiryData) {
    const res = await api.post('/inquiries', inquiryData);
    return res.data;
  },

  async getInquiries(passcode) {
    const res = await api.get('/inquiries', {
      headers: {
        'x-admin-passcode': passcode,
      },
    });
    return res.data.data;
  },

  async getHealth() {
    const res = await api.get('/health');
    return res.data;
  },
};

export default api;
