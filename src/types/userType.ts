import type { Iplan } from "./cardType";

export interface Iuser {
  id: string;
  name: string;
  email: string;
  balance: number;
  plan: Iplan;
  role: IRole;
  createdAt: string;
  updatedAt: string;
}

export type IRole = "ADMIN" | "USER";
