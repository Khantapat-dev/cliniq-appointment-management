import { z } from "zod";

export const appointmentStatusSchema = z.enum([
  "pending",
  "confirmed",
  "arrived",
  "cancelled",
]);

const appointmentFields = z.object({
  customerName: z.string().trim().min(1, "กรุณากรอกชื่อลูกค้า"),

  phone: z.string().regex(/^0\d{9}$/, "เบอร์โทรต้องมี 10 หลักและขึ้นต้นด้วย 0"),

  treatmentId: z.string().min(1, "กรุณาเลือกทรีตเมนต์"),

  doctorId: z.string().min(1, "กรุณาเลือกแพทย์"),

  note: z.string(),
});

export const appointmentFormSchema = appointmentFields.extend({
  date: z.iso.date({
    error: "กรุณาเลือกวันที่ให้ถูกต้อง",
  }),

  startTime: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "กรุณาเลือกเวลาเริ่ม"),
});

export const createAppointmentSchema = appointmentFields.extend({
  start: z.iso.datetime({ offset: true }),
});

export const updateAppointmentStatusSchema = z.object({
  status: appointmentStatusSchema,
});
