"use server";

import { suggestUpgrades } from "@/ai/flows/ai-upgrade-suggestions";
import type { CarConfiguration } from "@/lib/types";

export async function getAiSuggestions(configuration: CarConfiguration) {
  const currentConfigString = `Paint: ${
    configuration.parts.paint
  }. Wheel: ${configuration.parts.wheel?.name || "Stock"}. Spoiler: ${
    configuration.parts.spoiler?.name || "Stock"
  }.`;

  try {
    const suggestions = await suggestUpgrades({
      selectedVehicle: configuration.vehicle,
      currentConfigurations: currentConfigString,
    });
    return suggestions;
  } catch (error) {
    console.error("Error getting AI suggestions:", error);
    // In a real app, you'd want more robust error handling.
    // For this MVP, we return a fallback object.
    return {
      suggestedUpgrades: ["Error fetching suggestions. Please try again."],
      reasoning: "There was a problem communicating with the AI service.",
    };
  }
}
