import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  {
    id: 1,
    name: "Handmade Mug",
    category: "ceramics",
    price: 20,
    description:
      "A cozy handmade ceramic mug for tea, coffee, or cocoa. Each piece has a slightly unique finish.",
    image: "☕",
  },
  {
    id: 2,
    name: "Wooden Table",
    category: "furniture",
    price: 120,
    description:
      "A compact wooden table made in a rustic style. Great for a kitchen corner or workshop room.",
    image: "🪵",
  },
  {
    id: 3,
    name: "Knitted Scarf",
    category: "clothing",
    price: 35,
    description:
      "Soft knitted scarf created with warm yarn and a handmade texture for cold evenings.",
    image: "🧣",
  },
  {
    id: 4,
    name: "Clay Vase",
    category: "ceramics",
    price: 28,
    description:
      "Minimalist clay vase with a natural matte surface. Looks great with dry flowers.",
    image: "🏺",
  },
  {
    id: 5,
    name: "Oak Shelf",
    category: "furniture",
    price: 54,
    description:
      "Simple oak wall shelf for books, candles, and decor. Handmade and neatly polished.",
    image: "🪚",
  },
  {
    id: 6,
    name: "Wool Hat",
    category: "clothing",
    price: 22,
    description:
      "Warm wool hat with a clean handmade design that fits everyday winter outfits.",
    image: "🧶",
  },
];

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
});

export default productSlice.reducer;
