import { describe, expect, it } from "vitest";

import { appointmentFormSchema } from "@/schemas/appointmentSchema";

const validForm = {
  customerName: "Test Customer",
  phone: "0812345678",
  treatmentId: "t1",
  doctorId: "d1",
  date: "2026-12-17",
  startTime: "12:00",
  note: "",
};

describe("appointmentFormSchema", () => {
  it("accepts valid form values", () => {
    expect(appointmentFormSchema.safeParse(validForm).success).toBe(true);
  });

  it.each(["081234567", "08123456789", "1812345678", "08abcdefgh"])(
    "rejects invalid phone number: %s",
    (phone) => {
      expect(
        appointmentFormSchema.safeParse({
          ...validForm,
          phone,
        }).success,
      ).toBe(false);
    },
  );

  it("rejects a blank customer name", () => {
    expect(
      appointmentFormSchema.safeParse({
        ...validForm,
        customerName: "   ",
      }).success,
    ).toBe(false);
  });

  it("rejects an invalid calendar date", () => {
    expect(
      appointmentFormSchema.safeParse({
        ...validForm,
        date: "2026-02-30",
      }).success,
    ).toBe(false);
  });

  it("rejects an invalid time", () => {
    expect(
      appointmentFormSchema.safeParse({
        ...validForm,
        startTime: "25:00",
      }).success,
    ).toBe(false);
  });
});
