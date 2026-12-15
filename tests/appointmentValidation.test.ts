import { describe, expect, it } from "vitest";

import { validateAppointment } from "@/lib/appointmentValidation";
import { mockData } from "@/mocks/data";

import type { CreateAppointmentInput } from "@/types/appointment";

const now = new Date("2026-12-15T12:00:00+07:00");

const validInput: CreateAppointmentInput = {
  customerName: "Test Customer",
  phone: "0811111111",
  treatmentId: "t1",
  doctorId: "d1",
  start: "2026-12-17T12:00:00+07:00",
  note: "",
};

describe("validateAppointment", () => {
  it("accepts a valid appointment", () => {
    const errors = validateAppointment(validInput, mockData, now);

    expect(errors).toEqual({});
  });

  it("rejects a past date", () => {
    const errors = validateAppointment(
      {
        ...validInput,
        start: "2026-12-14T12:00:00+07:00",
      },
      mockData,
      now,
    );

    expect(errors.date).toBeDefined();
  });

  it("rejects a past time on the current date", () => {
    const errors = validateAppointment(
      {
        ...validInput,
        start: "2026-12-15T11:00:00+07:00",
      },
      mockData,
      now,
    );

    expect(errors.startTime).toBeDefined();
  });

  it("rejects appointments before opening time", () => {
    const errors = validateAppointment(
      {
        ...validInput,
        start: "2026-12-17T10:00:00+07:00",
      },
      mockData,
      now,
    );

    expect(errors.startTime).toBeDefined();
  });

  it("rejects appointments ending after closing time", () => {
    const errors = validateAppointment(
      {
        ...validInput,
        treatmentId: "t3",
        start: "2026-12-17T19:00:00+07:00",
      },
      mockData,
      now,
    );

    expect(errors.startTime).toBeDefined();
  });

  it("allows appointments ending exactly at closing time", () => {
    const errors = validateAppointment(
      {
        ...validInput,
        start: "2026-12-17T19:00:00+07:00",
      },
      mockData,
      now,
    );

    expect(errors).toEqual({});
  });

  it("rejects overlapping appointments", () => {
    const errors = validateAppointment(
      {
        ...validInput,
        start: "2026-12-17T10:45:00+07:00",
      },
      mockData,
      now,
    );

    expect(errors.startTime).toContain("แพทย์มีนัดหมาย");
  });

  it("allows appointments during cancelled slots", () => {
    const errors = validateAppointment(
      {
        ...validInput,
        doctorId: "d2",
        start: "2026-12-17T15:30:00+07:00",
      },
      mockData,
      now,
    );

    expect(errors).toEqual({});
  });

  it("rejects an unknown doctor", () => {
    const errors = validateAppointment(
      {
        ...validInput,
        doctorId: "unknown",
      },
      mockData,
      now,
    );

    expect(errors.doctorId).toBeDefined();
  });

  it("rejects an unknown treatment", () => {
    const errors = validateAppointment(
      {
        ...validInput,
        treatmentId: "unknown",
      },
      mockData,
      now,
    );

    expect(errors.treatmentId).toBeDefined();
  });

  it("rejects an invalid timestamp", () => {
    const errors = validateAppointment(
      {
        ...validInput,
        start: "invalid-date",
      },
      mockData,
      now,
    );

    expect(errors.startTime).toBeDefined();
  });
});
