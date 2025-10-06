import type { Iuser } from "./userType";

export interface Irequest {
  id: string;
  applied: boolean;
  balance: number;
  user: Iuser;
  createdAt: string;
  updatedAt: string;
}
