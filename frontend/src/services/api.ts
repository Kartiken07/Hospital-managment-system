const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private getToken(): string | null {
    return localStorage.getItem('hms_token');
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = this.getToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Request failed' }));
      throw new Error(error.message || 'Request failed');
    }

    return response.json();
  }

  get<T>(endpoint: string) {
    return this.request<T>(endpoint);
  }

  post<T>(endpoint: string, data: unknown) {
    return this.request<T>(endpoint, { method: 'POST', body: JSON.stringify(data) });
  }

  put<T>(endpoint: string, data: unknown) {
    return this.request<T>(endpoint, { method: 'PUT', body: JSON.stringify(data) });
  }

  delete<T>(endpoint: string) {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

export const api = new ApiClient(API_BASE_URL);

export const patientApi = {
  getAll: () => api.get('/patients'),
  getById: (id: string) => api.get(`/patients/${id}`),
  create: (data: unknown) => api.post('/patients', data),
  update: (id: string, data: unknown) => api.put(`/patients/${id}`, data),
  delete: (id: string) => api.delete(`/patients/${id}`),
};

export const doctorApi = {
  getAll: () => api.get('/doctors'),
  getById: (id: string) => api.get(`/doctors/${id}`),
  create: (data: unknown) => api.post('/doctors', data),
  update: (id: string, data: unknown) => api.put(`/doctors/${id}`, data),
  delete: (id: string) => api.delete(`/doctors/${id}`),
};

export const appointmentApi = {
  getAll: () => api.get('/appointments'),
  getById: (id: string) => api.get(`/appointments/${id}`),
  create: (data: unknown) => api.post('/appointments', data),
  update: (id: string, data: unknown) => api.put(`/appointments/${id}`, data),
  cancel: (id: string) => api.put(`/appointments/${id}/cancel`, {}),
};

export const prescriptionApi = {
  getAll: () => api.get('/prescriptions'),
  getById: (id: string) => api.get(`/prescriptions/${id}`),
  create: (data: unknown) => api.post('/prescriptions', data),
};

export const billingApi = {
  getAll: () => api.get('/bills'),
  getById: (id: string) => api.get(`/bills/${id}`),
  create: (data: unknown) => api.post('/bills', data),
  updatePayment: (id: string, data: unknown) => api.put(`/bills/${id}/payment`, data),
};

export const medicalRecordApi = {
  getAll: () => api.get('/medical-records'),
  getById: (id: string) => api.get(`/medical-records/${id}`),
  create: (data: unknown) => api.post('/medical-records', data),
};

export const emergencyApi = {
  getAll: () => api.get('/emergency'),
  getById: (id: string) => api.get(`/emergency/${id}`),
  create: (data: unknown) => api.post('/emergency', data),
  update: (id: string, data: unknown) => api.put(`/emergency/${id}`, data),
};

export const staffApi = {
  getAll: () => api.get('/staff'),
  getById: (id: string) => api.get(`/staff/${id}`),
  create: (data: unknown) => api.post('/staff', data),
  update: (id: string, data: unknown) => api.put(`/staff/${id}`, data),
  delete: (id: string) => api.delete(`/staff/${id}`),
};

export const authApi = {
  login: (data: unknown) => api.post('/auth/login', data),
  register: (data: unknown) => api.post('/auth/register', data),
};
