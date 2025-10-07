import z from "zod";

export const signUpSchema = z.object({
  email: z.email({ error: "Invalid email" }),
  password: z
    .string({ error: "Password is required" })
    .min(8, { error: "Password must be at least 6 characters" }),
  name: z.string().min(3, { error: "Name must be at least 3 characters" }),
});
export type signUpSchemaType = z.infer<typeof signUpSchema>;

export const loginSchema = z.object({
  email: z.email({ error: "email is required" }),
  password: z
    .string({ error: "Password is required" })
    .min(1, { error: "Password is required" }),
});
export type loginSchemaType = z.infer<typeof loginSchema>;

export const requestBalanceSchema = z.object({
  balance: z.string({ error: "Balance is required" }),
});
export type requestBalanceSchemaType = z.infer<typeof requestBalanceSchema>;

export const createPostSchema = z.object({
  title: z
    .string({ error: "Title is required" })
    .min(3, { error: "Title must be at least 3 characters" })
    .max(50, { error: "Title must be at most 50 characters" }),
  content: z
    .string({ error: "Content is required" })
    .min(3, { error: "Content must be at least 3 characters" })
    .max(150, { error: "Content must be at most 150 characters" }),
  image: z.optional(z.string()),
});
export type createPostSchemaType = z.infer<typeof createPostSchema>;

export const createCommentSchema = z.object({
  content: z
    .string({ error: "Comment is required" })
    .min(3, { error: "Comment must be at least 3 characters" })
    .max(150, { error: "Comment must be at most 150 characters" }),
  postId: z.string({ error: "Post id is required" }),
});
export type createCommentSchemaType = z.infer<typeof createCommentSchema>;
