/**
 * Утилита для генерации SHA-256 хэшей пользователей.
 * Вызывается из консоли разработчика: window.generateUserHash('username', 'password')
 */

import { computeUserHash } from './auth';

if (typeof window !== 'undefined') {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (window as any).generateUserHash = async function generateUserHash(login: string, password: string) {
    const hash = await computeUserHash(login, password);
    const result = {
      login,
      password: '••••••••',
      hash,
      format: `app-salt-v1:${login}:${password}`,
    };

    console.log('[generateUserHash] Результат:', result);
    console.log('[generateUserHash] Добавьте этот хэш в tmp/users.json:');
    console.log(JSON.stringify({
      hash,
      username: login,
      displayName: login,
    }, null, 2));

    return hash;
  };
}
