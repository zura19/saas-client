import type { createPostSchemaType } from "@/lib/zod";
import type { Ipost } from "@/types/postType";

const api = import.meta.env.VITE_API_URL;

export async function getPosts(
  query: string
): Promise<{ success: true; posts: Ipost[]; nextPage: number | null }> {
  try {
    const res = await fetch(`${api}/post?${query}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to get posts");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function createPost(body: createPostSchemaType) {
  try {
    const formData = new FormData();
    formData.append("title", body.title);
    formData.append("content", body.content);
    if (body.image) {
      formData.append("file", body?.image);
    }

    console.log(formData.get("file"));
    const res = await fetch(`${api}/post`, {
      method: "POST",

      // headers: {
      //   "Content-Type": "application/json",
      // },
      credentials: "include",
      body: formData,
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);

    throw error;
  }
}

export async function deletePost(id: string) {
  try {
    const res = await fetch(`${api}/post/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to delete post");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
