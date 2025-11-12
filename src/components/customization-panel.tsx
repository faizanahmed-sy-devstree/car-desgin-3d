"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { spoilers, wheels, doors, bonnets, graphics } from "@/lib/data";
import type { CarConfiguration, CarPart, PartType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Palette, Car, CircleDot, DoorOpen, Square, ToyBrick } from "lucide-react";
import Image from "next/image";

interface CustomizationPanelProps {
  configuration: CarConfiguration;
  onPartChange: (partId: string, type: PartType) => void;
  onPaintChange: (color: string) => void;
}

const paintColors = [
  { name: "Ocean Blue", value: "#2980B9" },
  { name: "Graphite", value: "#34495e" },
  { name: "Silver", value: "#bdc3c7" },
  { name: "Cloud White", value: "#ecf0f1" },
  { name: "Vibrant Orange", value: "#e67e22" },
  { name: "Crimson Red", value: "#c0392b" },
];

export default function CustomizationPanel({
  configuration,
  onPartChange,
  onPaintChange,
}: CustomizationPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Customize Your Ride</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="paint" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="paint">
              <Palette className="w-4 h-4 mr-2" /> Paint
            </TabsTrigger>
            <TabsTrigger value="wheels">
              <CircleDot className="w-4 h-4 mr-2" /> Wheels
            </TabsTrigger>
            <TabsTrigger value="spoilers">
              <Car className="w-4 h-4 mr-2" /> Spoilers
            </TabsTrigger>
          </TabsList>
          <TabsList className="grid w-full grid-cols-3 mt-2">
             <TabsTrigger value="doors">
              <DoorOpen className="w-4 h-4 mr-2" /> Doors
            </TabsTrigger>
            <TabsTrigger value="bonnet">
              <Square className="w-4 h-4 mr-2" /> Bonnet
            </TabsTrigger>
            <TabsTrigger value="graphics">
              <ToyBrick className="w-4 h-4 mr-2" /> Graphics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="paint" className="mt-4">
            <div className="grid grid-cols-6 gap-2">
              {paintColors.map((color) => (
                <button
                  key={color.value}
                  title={color.name}
                  onClick={() => onPaintChange(color.value)}
                  className={cn(
                    "w-full aspect-square rounded-md border-2 transition-transform hover:scale-110",
                    configuration.parts.paint === color.value
                      ? "border-primary ring-2 ring-primary ring-offset-2"
                      : "border-transparent"
                  )}
                  style={{ backgroundColor: color.value }}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="wheels" className="mt-4">
            <RadioGroup
              value={configuration.parts.wheel?.id}
              onValueChange={(id) => onPartChange(id, "wheel")}
              className="space-y-3"
            >
              {wheels.map((part) => (
                <PartOption key={part.id} part={part} />
              ))}
            </RadioGroup>
          </TabsContent>

          <TabsContent value="spoilers" className="mt-4">
            <RadioGroup
              value={configuration.parts.spoiler?.id}
              onValueChange={(id) => onPartChange(id, "spoiler")}
              className="space-y-3"
            >
              <PartOption
                part={{ id: "none", name: "None", type: "spoiler", price: 0, imageUrl: "https://picsum.photos/seed/none/200/200" }}
              />
              {spoilers.map((part) => (
                <PartOption key={part.id} part={part} />
              ))}
            </RadioGroup>
          </TabsContent>

          <TabsContent value="doors" className="mt-4">
            <RadioGroup
              value={configuration.parts.door?.id}
              onValueChange={(id) => onPartChange(id, "door")}
              className="space-y-3"
            >
              {doors.map((part) => (
                <PartOption key={part.id} part={part} />
              ))}
            </RadioGroup>
          </TabsContent>

          <TabsContent value="bonnet" className="mt-4">
            <RadioGroup
              value={configuration.parts.bonnet?.id}
              onValueChange={(id) => onPartChange(id, "bonnet")}
              className="space-y-3"
            >
              {bonnets.map((part) => (
                <PartOption key={part.id} part={part} />
              ))}
            </RadioGroup>
          </TabsContent>

          <TabsContent value="graphics" className="mt-4">
             <RadioGroup
              value={configuration.parts.graphics?.id}
              onValueChange={(id) => onPartChange(id, "graphics")}
              className="space-y-3"
            >
              <PartOption
                part={{ id: "none", name: "None", type: "graphics", price: 0, imageUrl: "https://picsum.photos/seed/none/200/200" }}
              />
              {graphics.map((part) => (
                <PartOption key={part.id} part={part} />
              ))}
            </RadioGroup>
          </TabsContent>

        </Tabs>
      </CardContent>
    </Card>
  );
}

const PartOption = ({ part }: { part: CarPart | { id: string, name: string, price: number, type: PartType, imageUrl: string } }) => {
  return (
    <div>
      <RadioGroupItem value={part.id} id={part.id} className="peer sr-only" />
      <Label
        htmlFor={part.id}
        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
      >
        <div className="flex w-full items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium leading-none">{part.name}</p>
            <p className="text-sm text-muted-foreground">
              {part.price > 0 ? `$${part.price.toFixed(2)}` : "Stock"}
            </p>
          </div>
          {part.imageUrl && part.id !== 'none' && (
            <Image
              src={part.imageUrl}
              alt={part.name}
              width={64}
              height={64}
              className="rounded-md object-cover"
              data-ai-hint="car part"
            />
          )}
        </div>
      </Label>
    </div>
  );
};
