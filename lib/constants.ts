import type { AppointmentStatus } from "@/types/appointment";

export const CLINIC_TIMEZONE = "Asia/Bangkok";

export const CLINIC_HOURS = {
  open: "10:30",
  close: "19:30",
} as const;

export const APPOINTMENT_STATUS_LABELS: Record<AppointmentStatus, string> = {
  pending: "รอยืนยัน",
  confirmed: "ยืนยันแล้ว",
  arrived: "มาแล้ว",
  cancelled: "ยกเลิก",
};

export const APPOINTMENT_STATUS_STYLES: Record<AppointmentStatus, string> = {
  pending: "bg-amber-100 text-amber-700",
  confirmed: "bg-blue-100 text-blue-700",
  arrived: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

export const STATUS_TRANSITIONS: Record<
  AppointmentStatus,
  AppointmentStatus[]
> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["arrived", "cancelled"],
  arrived: [],
  cancelled: [],
};

export const APPOINTMENT_ACTION_LABELS: Record<AppointmentStatus, string> = {
  pending: "รอยืนยัน",
  confirmed: "ยืนยันนัดหมาย",
  arrived: "ลูกค้ามาถึงแล้ว",
  cancelled: "ยกเลิกนัดหมาย",
};

export const APPOINTMENT_SUCCESS_MESSAGES: Record<AppointmentStatus, string> = {
  pending: "อัปเดตสถานะสำเร็จ",
  confirmed: "ยืนยันนัดหมายสำเร็จ",
  arrived: "บันทึกการมาถึงของลูกค้าสำเร็จ",
  cancelled: "ยกเลิกนัดหมายสำเร็จ",
};
