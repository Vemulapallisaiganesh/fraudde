import type { Transaction } from "@/types";

const merchants = [
  "Amazon", "Walmart", "Best Buy", "Target", "Apple", "Steam", "Uber", "Lyft", "Starbucks", "McDonald's"
];

const locations = [
  "New York, NY", "Los Angeles, CA", "Chicago, IL", "Houston, TX", "Phoenix, AZ", "Online", "London, UK", "Tokyo, JP"
];

const transactionTypes: Transaction['transactionType'][] = [
  "purchase", "withdrawal", "transfer", "payment"
];

const userIds = Array.from({ length: 20 }, (_, i) => `user_${1001 + i}`);

function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomAmount(): number {
  // Generate amounts with a skewed distribution
  const random = Math.random();
  if (random < 0.7) { // 70% chance of small transaction
    return parseFloat((Math.random() * 100).toFixed(2));
  } else if (random < 0.95) { // 25% chance of medium transaction
    return parseFloat((100 + Math.random() * 900).toFixed(2));
  } else { // 5% chance of large transaction
    return parseFloat((1000 + Math.random() * 9000).toFixed(2));
  }
}

let transactionCounter = 0;

export function generateMockTransaction(): Omit<Transaction, 'time'> {
  transactionCounter++;
  const now = new Date();

  return {
    transactionId: `txn_${now.getTime()}_${transactionCounter}`,
    userId: getRandomElement(userIds),
    amount: getRandomAmount(),
    merchant: getRandomElement(merchants),
    timestamp: now.toISOString(),
    transactionType: getRandomElement(transactionTypes),
    location: getRandomElement(locations),
  };
}
