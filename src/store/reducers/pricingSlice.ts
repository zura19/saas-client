import type { Icard } from "@/types/cardType";
import { createSlice } from "@reduxjs/toolkit";

const initialState: Icard[] = [
  {
    id: 1,
    plan: "FREE",
    price: 0,
    description: "For personal use",
    pros: [
      "Personal account",
      "1 post to create per day",
      "5 posts to see per day",
    ],
    cons: [
      "Limited posts to create",
      "Limited posts to see",
      "No image uploading",
    ],
  },

  {
    id: 2,
    plan: "PREMIUM",
    price: 49,
    description: "For teams",
    pros: [
      "Personal account",
      "Unlimited posts to create",
      "Unlimited posts to see",
      "Comment on any post",
      "Bookmark any post",
      "Image uploading",
    ],
    cons: [],
  },
  {
    id: 3,
    plan: "PRO",
    price: 9,
    description: "For small teams",
    pros: [
      "Personal account",
      "10 posts to create",
      "20 posts to see",
      "Bookmark any post",
    ],
    cons: ["Comment on any post", "Image uploading"],
  },
];

const pricingSlice = createSlice({
  initialState,
  name: "pricing",
  reducers: {},
});

export default pricingSlice.reducer;
