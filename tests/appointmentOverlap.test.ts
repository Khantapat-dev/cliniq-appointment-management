import { describe, expect, it } from "vitest";

import { hasAppointmentOverlap } from "@/lib/appointmentUtils";

import type { Appointment, Treatment } from "@/types/appointment";

const treatments: Treatment[] = [
  {
    id: "t1",
    name: "Botox",
    durationMin: 30,
  },
  {
    id: "t2",
    name: "Filler",
    durationMin: 45,
  },
  {
    id: "t3",
    name: "HIFU",
    durationMin: 60,
  },
  {
    id: "t4",
    name: "Short Treatment",
    durationMin: 15,
  },
];

const existingAppointment: Appointment = {
  id: "a1",
  customerName: "Test Customer",
  phone: "0812345678",
  doctorId: "d1",
  treatmentId: "t1",
  start: "2026-12-17T10:30:00+07:00",
  status: "confirmed",
  note: "",
};

describe("hasAppointmentOverlap", () => {
  it.each([
    {
      name: "detects identical time ranges",
      start: "2026-12-17T10:30:00+07:00",
      treatmentId: "t1",
      expected: true,
    },
    {
      name: "detects overlap at the beginning",
      start: "2026-12-17T10:15:00+07:00",
      treatmentId: "t1",
      expected: true,
    },
    {
      name: "detects overlap at the end",
      start: "2026-12-17T10:45:00+07:00",
      treatmentId: "t1",
      expected: true,
    },
    {
      name: "detects an appointment inside another",
      start: "2026-12-17T10:35:00+07:00",
      treatmentId: "t4",
      expected: true,
    },
    {
      name: "detects a fully enclosing appointment",
      start: "2026-12-17T10:15:00+07:00",
      treatmentId: "t3",
      expected: true,
    },
    {
      name: "allows starting exactly when another ends",
      start: "2026-12-17T11:00:00+07:00",
      treatmentId: "t1",
      expected: false,
    },
    {
      name: "allows ending exactly when another starts",
      start: "2026-12-17T10:00:00+07:00",
      treatmentId: "t1",
      expected: false,
    },
    {
      name: "allows appointments on different dates",
      start: "2026-12-18T10:30:00+07:00",
      treatmentId: "t1",
      expected: false,
    },
  ])("$name", ({ start, treatmentId, expected }) => {
    const result = hasAppointmentOverlap(
      {
        doctorId: "d1",
        treatmentId,
        start,
      },
      [existingAppointment],
      treatments,
    );

    expect(result).toBe(expected);
  });

  it("ignores cancelled appointments", () => {
    const cancelledAppointment: Appointment = {
      ...existingAppointment,
      status: "cancelled",
    };

    const result = hasAppointmentOverlap(
      {
        doctorId: "d1",
        treatmentId: "t1",
        start: "2026-12-17T10:30:00+07:00",
      },
      [cancelledAppointment],
      treatments,
    );

    expect(result).toBe(false);
  });

  it("allows overlapping times for different doctors", () => {
    const result = hasAppointmentOverlap(
      {
        doctorId: "d2",
        treatmentId: "t1",
        start: "2026-12-17T10:30:00+07:00",
      },
      [existingAppointment],
      treatments,
    );

    expect(result).toBe(false);
  });

  it("allows appointments when the list is empty", () => {
    const result = hasAppointmentOverlap(
      {
        doctorId: "d1",
        treatmentId: "t1",
        start: "2026-12-17T10:30:00+07:00",
      },
      [],
      treatments,
    );

    expect(result).toBe(false);
  });

  it.each(["pending", "arrived"] as const)(
    "detects overlap with %s appointments",
    (status) => {
      const result = hasAppointmentOverlap(
        {
          doctorId: "d1",
          treatmentId: "t1",
          start: "2026-12-17T10:30:00+07:00",
        },
        [{ ...existingAppointment, status }],
        treatments,
      );

      expect(result).toBe(true);
    },
  );
});
