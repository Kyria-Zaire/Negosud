import { cookies } from 'next/headers';

/** En server component : en-têtes à passer aux fetch API (JWT depuis le cookie). */
export async function getServerAuthHeaders(): Promise<Record<string, string>> {
  const store = await cookies();
  const token = store.get('negosud_token')?.value;
  if (!token) return {};
  return { Authorization: `Bearer ${token}` };
}
