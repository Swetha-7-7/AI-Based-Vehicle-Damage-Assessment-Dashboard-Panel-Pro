import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const bundle = await build({
  entryPoints: ['src/utils/helpers.js'], bundle: true, write: false,
  format: 'esm', platform: 'node',
});
const helpers = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));

test('seed inspections have consistent estimates', () => {
  const rows = helpers.getMockInspections();
  assert.equal(rows.length, 24);
  for (const row of rows) assert.equal(helpers.total(row.damages), row.cost);
});

test('simulated analysis is repeatable and totals its panels', () => {
  const file = { name: 'vehicle.jpg', size: 12000 };
  const result = helpers.detectDamage(file);
  assert.deepEqual(result, helpers.detectDamage(file));
  assert.equal(result.cost, helpers.total(result.damages));
  assert.ok(result.damages.length > 0);
});

test('dashboard metrics reflect the provided rows', () => {
  const rows = helpers.getMockInspections().filter((row) => row.date >= helpers.today(29));
  const stats = helpers.getStats(rows, 30);
  assert.equal(stats.total, rows.length);
  assert.equal(stats.cost, helpers.total(rows));
  assert.equal(stats.severity.reduce((sum, item) => sum + item.value, 0), rows.length);
  assert.equal(stats.trend.reduce((sum, item) => sum + item.value, 0), rows.length);
});

test('empty dashboard data has zero totals', () => {
  const stats = helpers.getStats([], 7);
  assert.equal(stats.total, 0);
  assert.equal(stats.cost, 0);
  assert.ok(stats.trend.every((item) => item.value === 0));
});


test('demo sign-in returns a profile and session state can be cleared', async () => {
  const sessionBundle = await build({
    stdin: {
      contents: "export { mockApi } from './src/api/mockApi.js'; export { default as reducer, setSession, signOut } from './src/redux/authSlice.js';",
      resolveDir: process.cwd(),
    },
    bundle: true, write: false, format: 'esm', platform: 'node',
  });
  const session = await import('data:text/javascript;base64,' + Buffer.from(sessionBundle.outputFiles[0].text).toString('base64'));
  const user = await session.mockApi.signIn('swetha@panelpro.in', 'Panel@123');
  assert.equal(user.email, 'swetha@panelpro.in');
  assert.equal('password' in user, false);
  const signedIn = session.reducer(undefined, session.setSession(user));
  assert.deepEqual(signedIn.user, user);
  assert.equal(session.reducer(signedIn, session.signOut()).user, null);
});
