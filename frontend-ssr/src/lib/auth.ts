/**
 * Утилита для вычисления SHA-256 хэша.
 * Формат строки: app-salt-v1:${username}:${password}
 */

const SALT = 'app-salt-v1';

export async function computeUserHash(username: string, password: string): Promise<string> {
  const message = `${SALT}:${username.trim()}:${password.trim()}`;
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Загрузка пользователей из GitHub Raw.
 * @param usersUrl - URL к users.json с антикэшем
 */
export interface UserEntry {
  hash: string;
  username: string;
  displayName: string;
}

export async function loadUsersFromGitHub(usersUrl: string): Promise<UserEntry[]> {
  const url = `${usersUrl}?t=${Date.now()}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Failed to load users: ${res.status}`);
  }
  return res.json() as Promise<UserEntry[]>;
}
