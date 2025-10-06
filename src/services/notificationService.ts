import type { INotification } from "@/types/notificationType";

const api = import.meta.env.VITE_API_URL;

export async function getNotifications(): Promise<{
  success: boolean;
  notifications: INotification[];
}> {
  try {
    const res = await fetch(`${api}/notification`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to get notifications");
    }

    const data = await res.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
