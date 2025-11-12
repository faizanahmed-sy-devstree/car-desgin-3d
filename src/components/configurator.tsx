"use client";

import CarViewer from "@/components/car-viewer";
import CustomizationPanel from "@/components/customization-panel";
import type { CarConfiguration, PartType } from "@/lib/types";
import { useState } from "react";
import { spoilers, wheels, doors, bonnets, graphics } from "@/lib/data";

export default function Configurator() {
  const [configuration, setConfiguration] = useState<CarConfiguration>({
    vehicle: "ModVision GT",
    parts: {
      wheel: wheels[0],
      spoiler: null,
      door: doors[0],
      bonnet: bonnets[0],
      graphics: null,
      paint: "#2980B9",
    },
  });

  const handlePartChange = (partId: string, type: PartType) => {
    let partList;
    switch(type) {
      case 'wheel': partList = wheels; break;
      case 'spoiler': partList = spoilers; break;
      case 'door': partList = doors; break;
      case 'bonnet': partList = bonnets; break;
      case 'graphics': partList = graphics; break;
      default: partList = [];
    }

    const part = partList.find((p) => p.id === partId);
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
    <main className="flex-1 flex flex-col w-full">
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8 container mx-auto p-4 md:p-8">
        <div className="lg:col-span-2 xl:col-span-3 rounded-lg bg-card-50 border shadow-sm min-h-[50vh] lg:min-h-0 overflow-hidden">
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
