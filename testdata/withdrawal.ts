export const withdrawalProfiles = [
  {
    name: 'greater than current balance',
    balanceBuffer: 2000,
    description: 'withdrawl>current balance',
  },
  {
    name: 'excessive withdrawal',
    balanceBuffer: 5000,
    description: 'withdrawal exceeds available balance',
  },
  {
    name: 'large negative balance attempt',
    balanceBuffer: 10000,
    description: 'insufficient funds test',
  },
];

export const primaryWithdrawal = withdrawalProfiles[0];
