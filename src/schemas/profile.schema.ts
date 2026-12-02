import { Gender } from "@/types";
import z from "zod";

export const profileSchema = z.object({
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  bio: z.string().max(1000).optional(),
  gender: z.enum(Object.values(Gender) as [string, ...string[]]).optional(),
  number: z.string().min(10).max(20).optional(),
  date_of_birth: z.string().optional(),
  address: z.string().optional(),
  cover_image: z.any().optional(),
  avatar: z.any().optional(),
});

export type IProfile = z.infer<typeof profileSchema>;
