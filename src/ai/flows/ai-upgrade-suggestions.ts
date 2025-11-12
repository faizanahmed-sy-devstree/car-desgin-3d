'use server';

/**
 * @fileOverview An AI agent to suggest car upgrades based on user selections.
 *
 * - suggestUpgrades - A function that suggests car upgrades.
 * - SuggestUpgradesInput - The input type for the suggestUpgrades function.
 * - SuggestUpgradesOutput - The return type for the suggestUpgrades function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestUpgradesInputSchema = z.object({
  selectedVehicle: z.string().describe('The make and model of the selected vehicle.'),
  currentConfigurations: z.string().describe('A description of the current car configurations including after-market modifications.'),
});
export type SuggestUpgradesInput = z.infer<typeof SuggestUpgradesInputSchema>;

const SuggestUpgradesOutputSchema = z.object({
  suggestedUpgrades: z.array(z.string()).describe('A list of suggested car upgrades.'),
  reasoning: z.string().describe('The AI reasoning for the upgrade suggestions.'),
});
export type SuggestUpgradesOutput = z.infer<typeof SuggestUpgradesOutputSchema>;

export async function suggestUpgrades(input: SuggestUpgradesInput): Promise<SuggestUpgradesOutput> {
  return suggestUpgradesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestUpgradesPrompt',
  input: {schema: SuggestUpgradesInputSchema},
  output: {schema: SuggestUpgradesOutputSchema},
  prompt: `You are an expert car modification advisor. A user has selected the following vehicle: {{{selectedVehicle}}}.\nThey currently have the following configurations: {{{currentConfigurations}}}.\n
Based on this information, suggest some upgrades they might be interested in. Explain why you are suggesting each upgrade. Suggest only statistically popular modifications or modifications which fit together well. Limit suggestions to fewer than 5.\n\nOutput the suggested upgrades in the format of an array of strings, where each string describes an upgrade. Also, provide a reasoning for each upgrade in the reasoning output field.
`,
});

const suggestUpgradesFlow = ai.defineFlow(
  {
    name: 'suggestUpgradesFlow',
    inputSchema: SuggestUpgradesInputSchema,
    outputSchema: SuggestUpgradesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
