"use client";

import type { SuggestUpgradesOutput } from "@/ai/flows/ai-upgrade-suggestions";
import { getAiSuggestions } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { CarConfiguration } from "@/lib/types";
import { Sparkles, Loader2, Wand2 } from "lucide-react";
import { useState, useTransition } from "react";

interface AiSuggestionsProps {
  configuration: CarConfiguration;
}

export default function AiSuggestions({ configuration }: AiSuggestionsProps) {
  const [suggestions, setSuggestions] = useState<SuggestUpgradesOutput | null>(
    null
  );
  const [isPending, startTransition] = useTransition();

  const handleGetSuggestions = () => {
    startTransition(async () => {
      const result = await getAiSuggestions(configuration);
      setSuggestions(result);
    });
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Sparkles className="text-accent" />
          AI-Powered Suggestions
        </CardTitle>
        <CardDescription>
          Get upgrade ideas based on your current build.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {isPending ? (
          <div className="space-y-3">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        ) : suggestions ? (
          <div className="space-y-4 text-sm">
            <ul className="space-y-2">
              {suggestions.suggestedUpgrades.map((upgrade, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Wand2 className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                  <span>{upgrade}</span>
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground italic">{suggestions.reasoning}</p>
          </div>
        ) : (
          <div className="text-center text-sm text-muted-foreground py-4">
            Click the button to generate suggestions.
          </div>
        )}
      </CardContent>
      <CardFooter className="bg-muted/50 px-6 py-3">
        <Button
          onClick={handleGetSuggestions}
          disabled={isPending}
          className="w-full"
          variant="default"
        >
          {isPending ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Sparkles />
          )}
          {isPending ? "Generating..." : "Get Suggestions"}
        </Button>
      </CardFooter>
    </Card>
  );
}
