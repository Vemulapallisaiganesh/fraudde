'use server';
/**
 * @fileOverview A Genkit flow for generating natural language explanations for high-risk transactions.
 *
 * - fraudFlagExplanation - A function that generates an explanation for a high-risk transaction.
 * - FraudFlagExplanationInput - The input type for the fraudFlagExplanation function.
 * - FraudFlagExplanationOutput - The return type for the fraudFlagExplanation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FraudFlagExplanationInputSchema = z.object({
  transactionId: z.string().describe('The unique identifier of the transaction.'),
  amount: z.number().describe('The amount of the transaction.'),
  merchant: z.string().describe('The merchant where the transaction occurred.'),
  location: z.string().describe('The geographical location where the transaction occurred.'),
  timestamp: z.string().describe('The timestamp of the transaction, e.g., "YYYY-MM-DD HH:MM:SS".'),
  riskScore: z.number().describe('The calculated fraud risk score for the transaction.'),
  riskFactors: z.array(z.string()).describe('A list of key factors contributing to the high risk score, such as "unusual spending pattern", "transaction from a high-risk region", "multiple failed attempts".'),
});
export type FraudFlagExplanationInput = z.infer<typeof FraudFlagExplanationInputSchema>;

const FraudFlagExplanationOutputSchema = z.object({
  explanation: z.string().describe('A concise, natural language explanation of the key factors contributing to the transaction\'s high risk score.'),
});
export type FraudFlagExplanationOutput = z.infer<typeof FraudFlagExplanationOutputSchema>;

export async function fraudFlagExplanation(
  input: FraudFlagExplanationInput
):
Promise<FraudFlagExplanationOutput> {
  return fraudFlagExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'fraudFlagExplanationPrompt',
  input: { schema: FraudFlagExplanationInputSchema },
  output: { schema: FraudFlagExplanationOutputSchema },
  prompt: `You are an expert fraud analyst. Your task is to provide a concise, natural language explanation for why a given transaction has been flagged as high-risk. Focus on the key factors provided and explain them clearly.\n\nTransaction Details:\n- Transaction ID: {{{transactionId}}}\n- Amount: {{{amount}}}\n- Merchant: {{{merchant}}}\n- Location: {{{location}}}\n- Timestamp: {{{timestamp}}}\n- Risk Score: {{{riskScore}}}\n\nKey Risk Factors:\n{{#each riskFactors}}- {{{this}}}\n{{/each}}\n\nBased on the above information, provide a concise explanation for the high risk score.`,
});

const fraudFlagExplanationFlow = ai.defineFlow(
  {
    name: 'fraudFlagExplanationFlow',
    inputSchema: FraudFlagExplanationInputSchema,
    outputSchema: FraudFlagExplanationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
