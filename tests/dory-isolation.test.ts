import { test } from 'node:test';
import assert from 'node:assert/strict';
// @ts-ignore servidor JavaScript
import handler from '../server/handler.mjs';
// @ts-ignore servidor JavaScript
import { authenticated, cookie, token } from '../server/auth.mjs';

test('Dory ignora credenciales de la tienda original', async () => {
  delete process.env.DORY_SUPABASE_URL;
  delete process.env.DORY_SUPABASE_SERVICE_ROLE_KEY;
  delete process.env.DORY_ADMIN_USER;
  delete process.env.DORY_ADMIN_PASSWORD;
  process.env.SUPABASE_URL = 'https://original.invalid';
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'original-key';
  process.env.ADMIN_USER = 'original-user';
  process.env.ADMIN_PASSWORD = 'original-password';
  let result: any;
  const res = { statusCode: 0, setHeader() {}, end(body: string) { result = JSON.parse(body); } };
  await handler({ url: '/api/admin?action=public', method: 'GET', headers: {} }, res);
  assert.deepEqual(result, { demo: true });
  await handler({ url: '/api/admin?action=session', method: 'GET', headers: {} }, res);
  assert.deepEqual(result, { authenticated: false, configured: false, database: false });
});
test('la cookie de otra tienda no autentica en Dory', () => {
  process.env.DORY_SESSION_SECRET = 'test-only-dory-secret-with-more-than-32-characters';
  const value = token();
  assert.equal(authenticated('nido_session=' + value), false);
  assert.equal(authenticated(cookie(value)), true);
});
