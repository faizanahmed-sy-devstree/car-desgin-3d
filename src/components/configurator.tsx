"use client";

import CarViewer from "@/components/car-viewer";
import CustomizationPanel from "@/components/customization-panel";
import type { CarConfiguration } from "@/lib/types";
import { useState } from "react";
import { spoilers, wheels } from "@/lib/data";

export default function Configurator() {
  const [configuration, setConfiguration] = useState<CarConfiguration>({
    vehicle: "ModVision GT",
    parts: {
      wheel: wheels[0],
      spoiler: null,
      paint: "#2980B9",
    },
  });

  const handlePartChange = (partId: string, type: "wheel" | "spoiler") => {
    const part = (type === 'wheel' ? wheels : spoilers).find((p) => p.id === partId);
    setConfiguration((prev) => ({
      ...prev,
      parts: {
        ...prev.parts,
        [type]: partId === 'none' ? null : (part ?? null),
      },
    }));
  };

  const handlePaintChange = (color: string) => {
    setConfiguration((prev) => ({
      ...prev,
      parts: {
        ...prev.parts,
        paint: color,
      },
    }));
  };

  return (
    <main className="flex-1 w-full container mx-auto p-4 md:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <div className="lg:col-span-2 xl:col-span-3 rounded-lg bg-card-50 border shadow-sm aspect-[4/3] lg:aspect-auto overflow-hidden">
          <CarViewer configuration={configuration} />
        </div>
        <div className="space-y-8 lg:col-span-1 xl:col-span-1">
          <CustomizationPanel
            configuration={configuration}
            onPartChange={handlePartChange}
            onPaintChange={handlePaintChange}
          />
        </div>
      </div>
    </main>
  );
}
