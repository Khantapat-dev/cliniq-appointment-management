import type {
  Appointment,
  AppointmentDetail,
  CreateAppointmentInput,
  Doctor,
  Treatment,
} from "@/types/appointment";

import { calculateEndTime } from "./dateUtils";
import type { AppointmentFilters } from "@/types/appointment";
import { getClinicDate } from "./dateUtils";

export function hasAppointmentOverlap(
  candidate: Pick<CreateAppointmentInput, "doctorId" | "treatmentId" | "start">,
  appointments: readonly Appointment[],
  treatments: readonly Treatment[],
): boolean {
  const treatment = treatments.find(
    (item) => item.id === candidate.treatmentId,
  );

  if (!treatment) {
    throw new Error("Treatment not found");
  }

  const newStart = new Date(candidate.start).getTime();

  const newEnd = newStart + treatment.durationMin * 60_000;

  return appointments.some((appointment) => {
    if (
      appointment.doctorId !== candidate.doctorId ||
      appointment.status === "cancelled"
    ) {
      return false;
    }

    const existingTreatment = treatments.find(
      (item) => item.id === appointment.treatmentId,
    );

    if (!existingTreatment) {
      throw new Error("Existing treatment not found");
    }

    const existingStart = new Date(appointment.start).getTime();

    const existingEnd = existingStart + existingTreatment.durationMin * 60_000;

    return newStart < existingEnd && newEnd > existingStart;
  });
}

export function getAppointmentDetails(
  appointments: readonly Appointment[],
  doctors: readonly Doctor[],
  treatments: readonly Treatment[],
): AppointmentDetail[] {
  return appointments.map((appointment) => {
    const doctor = doctors.find((item) => item.id === appointment.doctorId);

    const treatment = treatments.find(
      (item) => item.id === appointment.treatmentId,
    );

    if (!doctor || !treatment) {
      throw new Error("Invalid appointment reference");
    }

    return {
      ...appointment,
      doctor,
      treatment,
      end: calculateEndTime(appointment.start, treatment.durationMin),
    };
  });
}

export function filterAppointments(
  appointments: readonly AppointmentDetail[],
  filters: AppointmentFilters,
): AppointmentDetail[] {
  const search = filters.search.trim().toLowerCase();

  return appointments
    .filter((appointment) => {
      const matchesSearch =
        !search ||
        appointment.customerName.toLowerCase().includes(search) ||
        appointment.phone.includes(search);

      const matchesDate =
        !filters.date || getClinicDate(appointment.start) === filters.date;

      const matchesStatus =
        filters.status === "all" || appointment.status === filters.status;

      return matchesSearch && matchesDate && matchesStatus;
    })
    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
}
