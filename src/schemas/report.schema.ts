import { z } from "zod";

export const reportSchema = z.object({
  content: z.string().min(10, "Report content must be at least 10 characters"),
  media: z
    .any()
    .optional()
    .refine(
      (file) => !file || file.size <= 5 * 1024 * 1024,
      "Image must be less than 5MB"
    ),
});

export type ReportFormValues = z.infer<typeof reportSchema>;
