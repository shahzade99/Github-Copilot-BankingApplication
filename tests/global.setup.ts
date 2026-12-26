import { createHash } from 'node:crypto';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { BankingDashboardPage } from '../pages/BankingDashboardPage';
import { LoginPage } from '../pages/LoginPage';

const authFile = path.join(__dirname, '..', 'GlobalLogin', 'auth.json');
const cacheKeyFile = `${authFile}.cache-key`;
const ttlMinutes = Number(process.env.AUTH_STATE_TTL_MINUTES ?? '60');

if (!Number.isFinite(ttlMinutes) || ttlMinutes <= 0) {
  throw new Error('AUTH_STATE_TTL_MINUTES must be a positive number');
}

function isMissingFileError(error: unknown): boolean {
  return error instanceof Error && 'code' in error && error.code === 'ENOENT';
}

test('create or reuse authenticated storage state', async ({ page }) => {
  const appUrl = process.env.BANKING_APP_URL;
  const username = process.env.BANKING_USERNAME;
  if (!appUrl || !username) {
    throw new Error('BANKING_APP_URL and BANKING_USERNAME must be configured');
  }

  const cacheKey = createHash('sha256').update(`${appUrl}\n${username}`).digest('hex');
  let hasFreshAuthState = false;
  try {
    const [authFileStats, cachedKey] = await Promise.all([
      stat(authFile),
      readFile(cacheKeyFile, 'utf8'),
    ]);
    const ageInMs = Date.now() - authFileStats.mtimeMs;
    hasFreshAuthState = cachedKey === cacheKey
      && ageInMs >= 0
      && ageInMs < ttlMinutes * 60_000;
  } catch (error) {
    if (!isMissingFileError(error)) {
      throw error;
    }
  }

  if (hasFreshAuthState) {
    return;
  }

  await mkdir(path.dirname(authFile), { recursive: true });
  await new LoginPage(page).login();
  const dashboard = new BankingDashboardPage(page);
  await expect(dashboard.applicationTitle).toBeVisible();
  await expect(dashboard.logoutLink).toBeVisible();
  await page.context().storageState({ path: authFile });
  await writeFile(cacheKeyFile, cacheKey, 'utf8');
});
