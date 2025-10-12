import type { loginSchemaType, signUpSchemaType } from "@/lib/zod";
import type { Iuser } from "@/types/userType";
// import { toast } from "sonner";
const api = import.meta.env.VITE_API_URL;

type signupResType =
  | { success: true; message: string }
  | { success: false; message: string };

export async function signUpService(
  values: signUpSchemaType
): Promise<signupResType> {
  try {
    const res = await fetch(`${api}/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

type loginResType =
  | { success: true; user: Iuser }
  | { success: false; message: string; error: string };

export async function loginService(
  values: loginSchemaType
): Promise<loginResType> {
  try {
    const res = await fetch(`${api}/auth/login`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function logout() {
  try {
    const res = await fetch(`${api}/auth/logout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });
    console.log(res);

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to logout");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function verifyEmail(token: string) {
  try {
    const res = await fetch(`${api}/auth/verify/${token}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to verify email");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
