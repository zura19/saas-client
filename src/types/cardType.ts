export interface Icard {
  id: number;
  plan: Iplan;
  description: string;
  price: number;
  pros: string[];
  cons: string[] | [];
}

export type Iplan = "FREE" | "PRO" | "PREMIUM";
