import type { Iuser } from "./userType";

export interface INotification {
  id: string;
  title: string;
  content: string;
  balanceToAdd: number;
  reciever: Iuser;
  createdAt: string;
}
