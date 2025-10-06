import type { Iuser } from "@/types/userType";

const api = import.meta.env.VITE_API_URL;

export async function changePlan(body: {
  price: number;
  plan: string;
}): Promise<{ success: boolean; user: Iuser }> {
  try {
    console.log(body);
    const res = await fetch(`${api}/user/changePlan`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to change plan");
    }

    const data = await res.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function addBalance(body: {
  balance: number;
  notificationId: string;
}): Promise<{ success: boolean; user: Iuser }> {
  try {
    const res = await fetch(`${api}/user/addBalance`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to add balance");
    }

    const data = await res.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function bookmarkPost(
  postId: string
): Promise<{ success: boolean; message: string }> {
  try {
    const res = await fetch(`${api}/user/bookmark/${postId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to bookmark post");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);

    throw error;
  }
}
