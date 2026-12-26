export const loginProfiles = [
  {
    name: 'primary',
    appName: 'banking',
  },
  {
    name: 'case-insensitive credentials profile',
    appName: 'banking',
  },
];

export function getBankingCredentials(): { username: string; password: string } {
  const username = process.env.BANKING_USERNAME;
  const password = process.env.BANKING_PASSWORD;

  if (!username || !password) {
    throw new Error('BANKING_USERNAME and BANKING_PASSWORD must be configured');
  }

  return { username, password };
}
