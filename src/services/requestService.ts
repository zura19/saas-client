import type { Irequest } from "@/types/requestType";

const api = import.meta.env.VITE_API_URL;

export async function getRequests(): Promise<{
  success: boolean;
  requests: Irequest[];
}> {
  try {
    const res = await fetch(`${api}/request`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to get requests");
    }

    const data = await res.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function requestBalance(
  balance: number
): Promise<
  { success: true; requests: Irequest } | { success: false; message: string }
> {
  try {
    const res = await fetch(`${api}/request`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ balance }),
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function applyRequest(
  id: string
): Promise<{ success: boolean; request: Irequest }> {
  try {
    const res = await fetch(`${api}/request/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to accept request");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function declineRequest(
  id: string
): Promise<{ success: boolean; request: Irequest }> {
  try {
    const res = await fetch(`${api}/request/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to accept request");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
