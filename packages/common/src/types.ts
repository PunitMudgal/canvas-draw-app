import { z } from "zod";

export const createUserSchema = z.object({
  username: z.string().min(1, "Username is required"),
  name: z.string().min(3, "Name is required"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

export const SigninSchema = z.object({
  username: z
    .string()
    .min(1, "Username is required")
    .max(20, "Username must be at most 20 characters long"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

export const CreateRoomSchema = z.object({
  name: z
    .string()
    .min(1, "Room name is required")
    .max(50, "Room name must be at most 50 characters long"),
});
