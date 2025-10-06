import type { Iplan } from "@/types/cardType";
import type { Iuser } from "@/types/userType";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

function getUserFromLocalStorage() {
  const user = localStorage.getItem("user");
  // const token = localStorage.getItem("token");

  return user ? JSON.parse(user) : null;
}
const initialState: Iuser | null = getUserFromLocalStorage();

const userSlice = createSlice({
  initialState,
  name: "user",
  reducers: {
    setUser(state, action: PayloadAction<Iuser>) {
      state = action.payload;
      return state;
    },

    removeUser(state) {
      state = null;
      return state;
    },

    setBalanceAndPlan(
      state,
      action: PayloadAction<{ balance: number; plan: Iplan }>
    ) {
      if (state) {
        state.balance = action.payload.balance;
        state.plan = action.payload.plan;
      }
    },
  },
});

export default userSlice.reducer;
export const { setUser, removeUser, setBalanceAndPlan } = userSlice.actions;
