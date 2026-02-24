/**
 * @stive/api-client
 * Client HTTP partagé pour API STIVE (web, backoffice, desktop).
 * baseURL depuis env : NEXT_PUBLIC_API_URL ou VITE_API_URL ou API_URL.
 */
import axios, { type AxiosInstance } from 'axios';

export function getBaseUrl(): string {
  if (typeof process !== 'undefined') {
    const env = process.env as Record<string, string | undefined>;
    return (
      env.NEXT_PUBLIC_API_URL ??
      env.VITE_API_URL ??
      env.API_URL ??
      'http://localhost:3001'
    );
  }
  return 'http://localhost:3001';
}

export function createApiClient(baseURL?: string): AxiosInstance {
  return axios.create({
    baseURL: baseURL ?? getBaseUrl(),
    timeout: 15000,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  });
}

const defaultClient = createApiClient();

// Types publics (alignés API)
export type Article = {
  id: string;
  reference: string;
  libelle: string;
  annee?: number | null;
  prixUnitaire: number;
  prixCarton?: number | null;
  seuilMinimum: number;
  photoUrl?: string | null;
  famille?: { id: string; nom: string };
  maison?: { id: string; nom: string };
  stock?: number;
  currentStock?: number;
};

export type Famille = { id: string; nom: string; type?: string | null };
export type Maison = { id: string; nom: string };

export type CreateCommandeClientPayload = {
  client: { email: string; nom?: string; adresse?: string };
  lignes: { articleId: string; quantite: number }[];
};

export type ContactPayload = { nom: string; email: string; message: string };

export const api = {
  getArticles: (params?: { limit?: number }) =>
    defaultClient.get<Article[]>('/api/articles', { params }).then((r) => r.data),

  getArticle: (id: string) =>
    defaultClient.get<Article>(`/api/articles/${id}`).then((r) => r.data),

  getFamilles: () =>
    defaultClient.get<Famille[]>('/api/familles').then((r) => r.data),

  getMaisons: () =>
    defaultClient.get<Maison[]>('/api/maisons').then((r) => r.data),

  createCommandeClient: (data: CreateCommandeClientPayload) =>
    defaultClient.post<{ id: string; total: number; client: unknown; lignes: unknown[] }>(
      '/api/commandes-clients',
      data
    ).then((r) => r.data),

  contact: (data: ContactPayload) =>
    defaultClient.post<{ ok: boolean; message: string }>('/api/contact', data).then((r) => r.data),

  createCheckoutSession: (data: { commandeId: string; successUrl: string; cancelUrl: string }) =>
    defaultClient.post<{ url: string }>('/api/checkout/session', data).then((r) => r.data),
};

export default defaultClient;
