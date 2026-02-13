'use server';
/**
 * @fileOverview A Genkit flow for real-time fraud risk scoring of financial transactions.
 *
 * - scoreTransaction - A function that assigns a fraud risk score to a transaction.
 * - RealTimeFraudRiskScoringInput - The input type for the scoreTransaction function.
 * - RealTimeFraudRiskScoringOutput - The return type for the scoreTransaction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RealTimeFraudRiskScoringInputSchema = z.object({
  transactionId: z.string().describe('Unique identifier for the transaction.'),
  userId: z.string().describe('Identifier for the user initiating the transaction.'),
  amount: z.number().describe('The amount of the transaction.'),
  merchant: z.string().describe('The merchant involved in the transaction.'),
  timestamp: z.string().describe('The timestamp of the transaction (e.g., ISO format).'),
  transactionType: z.string().describe('The type of transaction (e.g., "purchase", "withdrawal", "transfer").'),
  location: z.string().describe('The geographical location or context of the transaction (e.g., "New York", "Online").'),
  previousTransactionPattern: z.string().optional().describe('A summary of previous transaction behavior for the user, if available.'),
});
export type RealTimeFraudRiskScoringInput = z.infer<typeof RealTimeFraudRiskScoringInputSchema>;

const RealTimeFraudRiskScoringOutputSchema = z.object({
  fraudRiskScore: z.number().min(0).max(100).describe('A score from 0 to 100, indicating the likelihood of fraud. Higher score means higher risk.'),
  isFraudulent: z.boolean().describe('True if the transaction is flagged as potentially fraudulent, false otherwise.'),
  reasoning: z.string().describe('A brief explanation for the assigned fraud risk score and fraud flag.'),
});
export type RealTimeFraudRiskScoringOutput = z.infer<typeof RealTimeFraudRiskScoringOutputSchema>;

export async function scoreTransaction(input: RealTimeFraudRiskScoringInput): Promise<RealTimeFraudRiskScoringOutput> {
  return realTimeFraudRiskScoringFlow(input);
}

const fraudScoringPrompt = ai.definePrompt({
  name: 'fraudScoringPrompt',
  input: { schema: RealTimeFraudRiskScoringInputSchema },
  output: { schema: RealTimeFraudRiskScoringOutputSchema },
  prompt: `You are an expert financial fraud detection system. Your task is to analyze the provided transaction details and determine its fraud risk. Assign a fraud risk score from 0 to 100 (0 being no risk, 100 being extremely high risk) and indicate if it should be flagged as fraudulent. Provide clear reasoning for your assessment.\n\nTransaction Details:\n- Transaction ID: {{{transactionId}}}\n- User ID: {{{userId}}}\n- Amount: $ {{{amount}}}\n- Merchant: {{{merchant}}}\n- Timestamp: {{{timestamp}}}\n- Transaction Type: {{{transactionType}}}\n- Location: {{{location}}}\n{{#if previousTransactionPattern}}\n- User's Previous Transaction Pattern Summary: {{{previousTransactionPattern}}}\n{{/if}}\n\nBased on these details, assess the risk. Consider factors like unusual transaction type, location, amount, or deviation from typical user behavior (if provided).\n\nOutput your response as a JSON object matching the following schema:\n{{jsonSchema RealTimeFraudRiskScoringOutputSchema}}`,
});

const realTimeFraudRiskScoringFlow = ai.defineFlow(
  {
    name: 'realTimeFraudRiskScoringFlow',
    inputSchema: RealTimeFraudRiskScoringInputSchema,
    outputSchema: RealTimeFraudRiskScoringOutputSchema,
  },
  async (input) => {
    const { output } = await fraudScoringPrompt(input);
    if (!output) {
      throw new Error('Failed to generate fraud risk score output.');
    }
    return output;
  }
);
