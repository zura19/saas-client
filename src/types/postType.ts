import type { Iuser } from "./userType";

export interface Ipost {
  id: string;
  title: string;
  content: string;
  image?: string;
  author: Iuser;
  bookmarkedBy: Iuser[];
  createdAt: Date;
  updatedAt: Date;
}
