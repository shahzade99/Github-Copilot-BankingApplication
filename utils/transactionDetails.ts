export type TransactionDetails = {
  reference: string;
  dateTime: string;
};

export function extractTransactionDetails(bodyText: string): TransactionDetails {
  const reference = bodyText.match(/Transaction Reference:\s*(TXN-[^\n]+)/)?.[1];
  const dateTime = bodyText.match(/Date & Time:\s*([^\n]+)/)?.[1];

  if (!reference || !dateTime) {
    throw new Error('Transaction reference or date/time was not displayed');
  }

  return { reference, dateTime };
}
