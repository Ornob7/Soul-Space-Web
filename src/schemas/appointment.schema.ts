import { Gender, SessionApproach, SessionType } from "@/types";
import { z } from "zod";

export const appointmentSchema = z.object({
  name: z.string().min(2, "Name is required"),

  age: z
    .string()
    .refine((val) => Number(val) > 0 && Number(val) < 120, "Invalid age"),

  gender: z.enum(Object.values(Gender) as [Gender, ...Gender[]], {
    error: "Gender is required",
  }),

  email: z.string().email("Invalid email"),

  phone: z.string().min(10, "Phone number is required"),

  address: z.string().optional(),

  profession: z.string().min(2, "Profession is required"),

  institution: z.string().min(2, "Institution is required"),

  service_id: z.string().min(1, "Service is required"),

  counselling_type_id: z.string().min(1, "Counselling type is required"),

  coupon_id: z.string().optional(),

  session_type: z
    .enum(Object.values(SessionType) as [SessionType, ...SessionType[]], {
      error: "Session type is required",
    })
    .optional(),

  issues: z
    .array(z.string().min(1, "Issue is required"))
    .min(1, "Issues are required"),

  session_approach: z
    .enum(
      Object.values(SessionApproach) as [SessionApproach, ...SessionApproach[]]
    )
    .optional(),

  appointment_date: z.string().min(1, "Date is required"),

  appointment_time: z.string().min(1, "Time is required"),

  appointment_price: z.string().min(1, "Price is required"),

  corporate_coverage: z.boolean(),

  coverage_file: z.instanceof(File).optional(),
  promo_code: z.string().optional(),
});

export type AppointmentFormValues = z.infer<typeof appointmentSchema>;
