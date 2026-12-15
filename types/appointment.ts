export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "arrived"
  | "cancelled";

export interface Doctor {
  id: string;
  name: string;
}

export interface Treatment {
  id: string;
  name: string;
  durationMin: number;
}

export interface Appointment {
  id: string;
  customerName: string;
  phone: string;
  treatmentId: string;
  doctorId: string;
  start: string;
  status: AppointmentStatus;
  note: string;
}

export interface CreateAppointmentInput {
  customerName: string;
  phone: string;
  treatmentId: string;
  doctorId: string;
  start: string;
  note: string;
}

export interface UpdateAppointmentStatusInput {
  status: AppointmentStatus;
}

export interface AppointmentFormValues {
  customerName: string;
  phone: string;
  treatmentId: string;
  doctorId: string;
  date: string;
  startTime: string;
  note: string;
}

export interface AppointmentFilters {
  search: string;
  date: string;
  status: AppointmentStatus | "all";
}

export interface AppointmentDetail extends Appointment {
  doctor: Doctor;
  treatment: Treatment;
  end: string;
}

export interface MockDatabase {
  doctors: Doctor[];
  treatments: Treatment[];
  appointments: Appointment[];
}