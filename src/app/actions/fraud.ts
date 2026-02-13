"use server";

import { scoreTransaction, RealTimeFraudRiskScoringInput } from "@/ai/flows/real-time-fraud-risk-scoring";
import { fraudFlagExplanation, FraudFlagExplanationInput } from "@/ai/flows/fraud-flag-explanation";
import { z } from "zod";

export async function getFraudScore(input: RealTimeFraudRiskScoringInput) {
  const validation = z.object({
    transactionId: z.string(),
    userId: z.string(),
    amount: z.number(),
    merchant: z.string(),
    timestamp: z.string(),
    transactionType: z.string(),
    location: z.string(),
  }).safeParse(input);

  if (!validation.success) {
    throw new Error("Invalid input for getFraudScore");
  }

  try {
    const result = await scoreTransaction(validation.data);
    return result;
  } catch (error) {
    console.error("Error in getFraudScore:", error);
    // Return a default non-fraudulent score in case of AI error
    return {
      fraudRiskScore: 0,
      isFraudulent: false,
      reasoning: "AI analysis failed. Defaulting to safe.",
    };
  }
}

export async function getFraudExplanation(input: FraudFlagExplanationInput) {
  const validation = z.object({
    transactionId: z.string(),
    amount: z.number(),
    merchant: z.string(),
    location: z.string(),
    timestamp: z.string(),
    riskScore: z.number(),
    riskFactors: z.array(z.string()),
  }).safeParse(input);

  if (!validation.success) {
    throw new Error("Invalid input for getFraudExplanation");
  }

  try {
    const result = await fraudFlagExplanation(validation.data);
    return result;
  } catch (error) {
    console.error("Error in getFraudExplanation:", error);
    return {
      explanation: "Could not generate a detailed explanation due to an error.",
    };
  }
}
