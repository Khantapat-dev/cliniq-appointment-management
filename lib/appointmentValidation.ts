import type {
  AppointmentFormValues,
  CreateAppointmentInput,
  MockDatabase,
} from "@/types/appointment";

import { CLINIC_HOURS } from "./constants";

import {
  calculateEndTime,
  createAppointmentStart,
  getClinicDate,
} from "./dateUtils";

import { hasAppointmentOverlap } from "./appointmentUtils";

export type AppointmentValidationErrors = Partial<
  Record<keyof AppointmentFormValues, string>
>;

export function validateAppointment(
  input: CreateAppointmentInput,
  database: MockDatabase,
  now: Date = new Date(),
): AppointmentValidationErrors {
  const errors: AppointmentValidationErrors = {};

  const doctor = database.doctors.find((item) => item.id === input.doctorId);

  const treatment = database.treatments.find(
    (item) => item.id === input.treatmentId,
  );

  if (!doctor) {
    errors.doctorId = "ไม่พบข้อมูลแพทย์";
  }

  if (!treatment) {
    errors.treatmentId = "ไม่พบข้อมูลทรีตเมนต์";
  }

  const start = new Date(input.start).getTime();

  if (!Number.isFinite(start)) {
    errors.startTime = "วันเวลาไม่ถูกต้อง";
    return errors;
  }

  const date = getClinicDate(input.start);
  const today = getClinicDate(now);

  if (date < today) {
    errors.date = "วันที่นัดหมายต้องไม่อยู่ในอดีต";
  } else if (start < now.getTime()) {
    errors.startTime = "เวลานัดหมายต้องไม่อยู่ในอดีต";
  }

  if (!treatment || !doctor) {
    return errors;
  }

  const end = new Date(
    calculateEndTime(input.start, treatment.durationMin),
  ).getTime();

  const openingTime = new Date(
    createAppointmentStart(date, CLINIC_HOURS.open),
  ).getTime();

  const closingTime = new Date(
    createAppointmentStart(date, CLINIC_HOURS.close),
  ).getTime();

  if (!errors.startTime) {
    if (start < openingTime || end > closingTime) {
      errors.startTime = "นัดหมายต้องอยู่ในเวลาเปิดคลินิก 10:30–19:30 น.";
    }
  }

  if (
    !errors.date &&
    !errors.startTime &&
    hasAppointmentOverlap(input, database.appointments, database.treatments)
  ) {
    errors.startTime = "แพทย์มีนัดหมายในช่วงเวลานี้แล้ว กรุณาเลือกเวลาอื่น";
  }

  return errors;
}
