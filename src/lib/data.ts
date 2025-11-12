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

export const doors: CarPart[] = [
    {
      id: "door-1",
      name: "Standard Doors",
      type: "door",
      imageUrl: findImage("door-1"),
      price: 0,
    },
    {
      id: "door-2",
      name: "Scissor Doors",
      type: "door",
      imageUrl: findImage("door-2"),
      price: 4500,
    },
  ];
  
  export const bonnets: CarPart[] = [
    {
      id: "bonnet-1",
      name: "Stock Bonnet",
      type: "bonnet",
      imageUrl: findImage("bonnet-1"),
      price: 0,
    },
    {
      id: "bonnet-2",
      name: "Vented Carbon Bonnet",
      type: "bonnet",
      imageUrl: findImage("bonnet-2"),
      price: 2200,
    },
  ];
  
  export const graphics: CarPart[] = [
    {
      id: "graphics-1",
      name: "Racing Stripes",
      type: "graphics",
      imageUrl: findImage("graphics-1"),
      price: 450,
    },
    {
      id: "graphics-2",
      name: "Side Decal",
      type: "graphics",
      imageUrl: findImage("graphics-2"),
      price: 300,
    },
  ];
  
