export const billPaymentProfiles = [
  {
    name: 'Texas Gas monthly payment',
    billType: 'gas' as const,
    provider: 'TexasGas',
    account: '2484758',
    amount: 120,
    paymentMethod: 'checking' as const,
    paymentMethodLabel: 'Checking Account',
  },
  {
    name: 'Texas Gas variable usage',
    billType: 'gas' as const,
    provider: 'TexasGas',
    account: '2484759',
    amount: 85.5,
    paymentMethod: 'checking' as const,
    paymentMethodLabel: 'Checking Account',
  },
  {
    name: 'Texas Gas high usage',
    billType: 'gas' as const,
    provider: 'TexasGas',
    account: '2484760',
    amount: 215,
    paymentMethod: 'checking' as const,
    paymentMethodLabel: 'Checking Account',
  },
];

export const primaryBillPayment = billPaymentProfiles[0];
