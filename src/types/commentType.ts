import type { Iuser } from "./userType";

export interface Icomment {
  id: string;
  content: string;
  author: Iuser;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}
