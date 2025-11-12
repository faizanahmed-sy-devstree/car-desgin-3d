export type PartType = "wheel" | "spoiler" | "paint" | "door" | "bonnet" | "graphics";

export type CarPart = {
  id: string;
  name: string;
  type: "wheel" | "spoiler" | "door" | "bonnet" | "graphics";
  imageUrl: string;
  price: number;
};

export type CarConfiguration = {
  vehicle: string;
  parts: {
    wheel: CarPart | null;
    spoiler: CarPart | null;
    door: CarPart | null;
    bonnet: CarPart | null;
    graphics: CarPart | null;
    paint: string;
  };
};
