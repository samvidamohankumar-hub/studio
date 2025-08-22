// This file uses server-side code.
'use server';

/**
 * @fileOverview An AI agent that suggests a budget based on past transactions.
 *
 * - suggestBudget - A function that generates budget suggestions.
 * - SuggestBudgetInput - The input type for the suggestBudget function.
 * - SuggestBudgetOutput - The return type for the suggestBudget function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestBudgetInputSchema = z.object({
  transactionHistory: z
    .string()
    .describe(
      'A stringified JSON array of transaction objects, each with a category, date, and amount.
      Example: `[{\"category\": \"Food\", \"date\": \"2024-01-01\", \"amount\": 50}, ...]`'
    ),
  income: z.number().describe('The user\'s monthly income.'),
  budgetGoals: z
    .string()
    .optional()
    .describe(
      'A stringified JSON object representing the user\'s existing budget goals per category. Example: `{\"Food\": 300, \"Transportation\": 200, ...}`. If the user has no goals, leave empty.'
    ),
});
export type SuggestBudgetInput = z.infer<typeof SuggestBudgetInputSchema>;

const SuggestBudgetOutputSchema = z.object({
  suggestedBudget: z
    .string()
    .describe(
      'A stringified JSON object containing budget suggestions for each category, incorporating both past transactions and user-provided goals. Example: `{\"Food\": 350, \"Transportation\": 250, ...}`'
    ),
});
export type SuggestBudgetOutput = z.infer<typeof SuggestBudgetOutputSchema>;

export async function suggestBudget(input: SuggestBudgetInput): Promise<SuggestBudgetOutput> {
  return suggestBudgetFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestBudgetPrompt',
  input: {schema: SuggestBudgetInputSchema},
  output: {schema: SuggestBudgetOutputSchema},
  prompt: `You are an AI budgeting assistant. The user's currency is Rupees (₹). Analyze the user's past transaction history and income to suggest a budget.

Transaction History:
{{{transactionHistory}}}

Monthly Income: {{{income}}}

Budget Goals (if any):
{{{budgetGoals}}}

Based on this information, suggest a budget for each category in Rupees. Your suggestions should be formatted as a JSON object.
Consider user's income and past transaction history to come up with the categories and their amounts. If user has pre-existing budget goals take that into account as well.
Make sure that the suggested budget fits within user's monthly income.

Output:
`,
});

const suggestBudgetFlow = ai.defineFlow(
  {
    name: 'suggestBudgetFlow',
    inputSchema: SuggestBudgetInputSchema,
    outputSchema: SuggestBudgetOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
