export type PartType = "wheel" | "spoiler" | "paint";

export type CarPart = {
  id: string;
  name: string;
  type: "wheel" | "spoiler";
  imageUrl: string;
  price: number;
};

export type CarConfiguration = {
  vehicle: string;
  parts: {
    wheel: CarPart | null;
    spoiler: CarPart | null;
    paint: string;
  };
};
