import { PlaceHolderImages } from "./placeholder-images";
import type { CarPart } from "./types";

const findImage = (id: string) =>
  PlaceHolderImages.find((img) => img.id === id)?.imageUrl || "";

export const wheels: CarPart[] = [
  {
    id: "wheel-1",
    name: "5-Spoke Alloys",
    type: "wheel",
    imageUrl: findImage("wheel-1"),
    price: 1200,
  },
  {
    id: "wheel-2",
    name: "Multi-Spoke Blacks",
    type: "wheel",
    imageUrl: findImage("wheel-2"),
    price: 1500,
  },
  {
    id: "wheel-3",
    name: "Classic Deep-Dish",
    type: "wheel",
    imageUrl: findImage("wheel-3"),
    price: 1850,
  },
];

export const spoilers: CarPart[] = [
  {
    id: "spoiler-1",
    name: "Carbon Fiber Wing",
    type: "spoiler",
    imageUrl: findImage("spoiler-1"),
    price: 800,
  },
  {
    id: "spoiler-2",
    name: "Ducktail Spoiler",
    type: "spoiler",
    imageUrl: findImage("spoiler-2"),
    price: 650,
  },
];
