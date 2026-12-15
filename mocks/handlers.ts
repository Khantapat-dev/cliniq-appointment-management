import { http, HttpResponse, delay } from "msw";

import { getDatabase, saveDatabase } from "./database";
import { shouldSimulateError } from "./config";

import type { Appointment } from "@/types/appointment";

import {
  createAppointmentSchema,
  updateAppointmentStatusSchema,
} from "@/schemas/appointmentSchema";

import { validateAppointment } from "@/lib/appointmentValidation";
import { STATUS_TRANSITIONS } from "@/lib/constants";

export const handlers = [
  // GET: Doctors
  http.get("/api/doctors", async () => {
    await delay(300);

    return HttpResponse.json(getDatabase().doctors);
  }),

  // GET: Treatments
  http.get("/api/treatments", async () => {
    await delay(300);

    return HttpResponse.json(getDatabase().treatments);
  }),

  // GET: Appointments
  http.get("/api/appointments", async () => {
    await delay(500);

    if (shouldSimulateError()) {
      return HttpResponse.json(
        {
          message: "Simulated API error",
        },
        { status: 500 },
      );
    }

    return HttpResponse.json(getDatabase().appointments);
  }),

  // POST: Create appointment
  http.post("/api/appointments", async ({ request }) => {
    await delay(500);

    const body: unknown = await request.json().catch(() => null);

    const result = createAppointmentSchema.safeParse(body);

    if (!result.success) {
      return HttpResponse.json(
        {
          message: "ข้อมูลนัดหมายไม่ถูกต้อง",
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const database = getDatabase();

    const errors = validateAppointment(result.data, database);

    if (Object.keys(errors).length > 0) {
      return HttpResponse.json(
        {
          message: "ไม่สามารถสร้างนัดหมายได้",
          errors,
        },
        { status: 422 },
      );
    }

    const appointment: Appointment = {
      id: crypto.randomUUID(),
      ...result.data,
      status: "pending",
    };

    database.appointments.push(appointment);

    saveDatabase(database);

    return HttpResponse.json(appointment, {
      status: 201,
    });
  }),

  // PATCH: Update appointment status
  http.patch("/api/appointments/:id", async ({ params, request }) => {
    await delay(400);

    const body: unknown = await request.json().catch(() => null);

    const result = updateAppointmentStatusSchema.safeParse(body);

    if (!result.success) {
      return HttpResponse.json({ message: "สถานะไม่ถูกต้อง" }, { status: 400 });
    }

    const database = getDatabase();

    const appointment = database.appointments.find(
      (item) => item.id === params.id,
    );

    if (!appointment) {
      return HttpResponse.json(
        { message: "ไม่พบข้อมูลนัดหมาย" },
        { status: 404 },
      );
    }

    const allowedStatuses = STATUS_TRANSITIONS[appointment.status];

    if (!allowedStatuses.includes(result.data.status)) {
      return HttpResponse.json(
        { message: "ไม่สามารถเปลี่ยนเป็นสถานะนี้ได้" },
        { status: 409 },
      );
    }

    appointment.status = result.data.status;

    saveDatabase(database);

    return HttpResponse.json(appointment);
  }),
];
