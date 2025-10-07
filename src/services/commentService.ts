import type { Icomment } from "@/types/commentType";

const api = import.meta.env.VITE_API_URL;

export async function getComments(
  postId: string,
  page: number,
  limit: number
): Promise<{ success: boolean; comments: Icomment[]; nextPage: number }> {
  try {
    const res = await fetch(
      `${api}/comment/${postId}?page=${page}&limit=${limit}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      }
    );

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to get comments");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function createComment(body: { postId: string; content: string }) {
  try {
    const res = await fetch(`${api}/comment/${body.postId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ content: body.content }),
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function deleteComment(postId: string, id: string) {
  try {
    const res = await fetch(`${api}/comment/${postId}/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to delete comment");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
