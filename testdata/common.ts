export const bankingTestConfig = {
  appName: 'banking',
  tags: {
    login: '@web @smoke',
    regressionE2E: '@web @regression @e2e',
    negativeRegression: '@web @negative @regression',
  },
};

export function uniqueDescription(prefix: string): string {
  const timestamp = Date.now();
  const randomSuffix = Math.floor(Math.random() * 9000) + 1000;
  return `${prefix}-${timestamp}-${randomSuffix}`;
}

export function formatAmount(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
