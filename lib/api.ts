import { Cat, CatCreate, CatUpdate, ApiError } from '@/types/cat';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error: ApiError = await response.json().catch(() => ({
        detail: `HTTP error! status: ${response.status}`,
      }));
      throw new Error(error.detail || `HTTP error! status: ${response.status}`);
    }

    if (response.status === 204) {
      return {} as T;
    }

    return response.json();
  }

  async getCats(): Promise<Cat[]> {
    return this.request<Cat[]>('/cats/');
  }

  async getCat(id: number): Promise<Cat> {
    return this.request<Cat>(`/cats/${id}`);
  }

  async createCat(cat: CatCreate): Promise<Cat> {
    return this.request<Cat>('/cats/', {
      method: 'POST',
      body: JSON.stringify(cat),
    });
  }

  async updateCat(id: number, update: CatUpdate): Promise<Cat> {
    return this.request<Cat>(`/cats/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(update),
    });
  }

  async deleteCat(id: number): Promise<void> {
    return this.request<void>(`/cats/${id}`, {
      method: 'DELETE',
    });
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
