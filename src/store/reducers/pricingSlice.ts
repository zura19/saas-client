import type { Icard } from "@/types/cardType";
import { createSlice } from "@reduxjs/toolkit";

const initialState: Icard[] = [
  {
    id: 1,
    plan: "FREE",
    price: 0,
    description: "For using once in a month",
    pros: [
      "Personal account",
      "Request balance",
      "1 post to create per day",
      "5 posts to see per day",
    ],
    cons: ["Bookmark posts", "Comment on posts", "image uploading"],
  },

  {
    id: 2,
    plan: "PRO",
    price: 9,
    description: "For using once in a week",
    pros: [
      "Personal account",
      "Request balance",
      "5 posts to create per day",
      "20 posts to see per day",
      "Bookmark posts",
    ],
    cons: ["Comment on posts", "Image uploading"],
  },
  {
    id: 3,
    plan: "PREMIUM",
    price: 49,
    description: "For using every day",
    pros: [
      "Personal account",
      "Request balance",
      "50 posts to create per day",
      "1000 posts to see per day",
      "Bookmark posts",
      "Comment on posts",
      "Image uploading",
    ],
    cons: [],
  },
];

const pricingSlice = createSlice({
  initialState,
  name: "pricing",
  reducers: {},
});

export default pricingSlice.reducer;
