import type {
  Appointment,
  Doctor,
  Treatment,
  CreateAppointmentInput,
  UpdateAppointmentStatusInput,
} from "@/types/appointment";

import { apiRequest } from "./api";

export const appointmentService = {
  getAppointments(): Promise<Appointment[]> {
    return apiRequest<Appointment[]>("/api/appointments");
  },

  getDoctors(): Promise<Doctor[]> {
    return apiRequest<Doctor[]>("/api/doctors");
  },

  getTreatments(): Promise<Treatment[]> {
    return apiRequest<Treatment[]>("/api/treatments");
  },

  createAppointment(input: CreateAppointmentInput): Promise<Appointment> {
    return apiRequest<Appointment>("/api/appointments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(input),
    });
  },

  updateStatus(
    id: string,
    input: UpdateAppointmentStatusInput,
  ): Promise<Appointment> {
    return apiRequest<Appointment>(`/api/appointments/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(input),
    });
  },
};
