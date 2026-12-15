import type {
  Appointment,
  Doctor,
  Treatment,
  CreateAppointmentInput,
  UpdateAppointmentStatusInput,
} from "@/types/appointment";

import { getDatabase, saveDatabase } from "@/mocks/database";
import { shouldSimulateError } from "@/mocks/config";
import { validateAppointment } from "@/lib/appointmentValidation";
import { STATUS_TRANSITIONS } from "@/lib/constants";

import {
  createAppointmentSchema,
  updateAppointmentStatusSchema,
} from "@/schemas/appointmentSchema";

import { ApiError } from "./api";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const appointmentService = {
  async getAppointments(): Promise<Appointment[]> {
    await delay(500);

    if (shouldSimulateError()) {
      throw new ApiError("Simulated API error", 500);
    }

    return getDatabase().appointments;
  },

  async getDoctors(): Promise<Doctor[]> {
    await delay(300);

    return getDatabase().doctors;
  },

  async getTreatments(): Promise<Treatment[]> {
    await delay(300);

    return getDatabase().treatments;
  },

  async createAppointment(input: CreateAppointmentInput): Promise<Appointment> {
    await delay(500);

    const result = createAppointmentSchema.safeParse(input);

    if (!result.success) {
      throw new ApiError(
        "ข้อมูลนัดหมายไม่ถูกต้อง",
        400,
        result.error.flatten().fieldErrors,
      );
    }

    const database = getDatabase();

    const errors = validateAppointment(result.data, database);

    if (Object.keys(errors).length > 0) {
      throw new ApiError("ไม่สามารถสร้างนัดหมายได้", 422, errors);
    }

    const appointment: Appointment = {
      id: crypto.randomUUID(),
      ...result.data,
      status: "pending",
    };

    database.appointments.push(appointment);

    saveDatabase(database);

    return appointment;
  },

  async updateStatus(
    id: string,
    input: UpdateAppointmentStatusInput,
  ): Promise<Appointment> {
    await delay(400);

    const result = updateAppointmentStatusSchema.safeParse(input);

    if (!result.success) {
      throw new ApiError("สถานะไม่ถูกต้อง", 400);
    }

    const database = getDatabase();

    const appointment = database.appointments.find((item) => item.id === id);

    if (!appointment) {
      throw new ApiError("ไม่พบข้อมูลนัดหมาย", 404);
    }

    const allowedStatuses = STATUS_TRANSITIONS[appointment.status];

    if (!allowedStatuses.includes(result.data.status)) {
      throw new ApiError("ไม่สามารถเปลี่ยนเป็นสถานะนี้ได้", 409);
    }

    appointment.status = result.data.status;

    saveDatabase(database);

    return appointment;
  },
};
