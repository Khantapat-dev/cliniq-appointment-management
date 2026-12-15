import { CLINIC_TIMEZONE } from "./constants";

export function getClinicDate(date: Date | string = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: CLINIC_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(date));

  const year = parts.find((p) => p.type === "year")?.value;
  const month = parts.find((p) => p.type === "month")?.value;
  const day = parts.find((p) => p.type === "day")?.value;

  return `${year}-${month}-${day}`;
}

export function getClinicTime(date: Date | string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: CLINIC_TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date(date));
}

export function createAppointmentStart(date: string, time: string): string {
  return `${date}T${time}:00+07:00`;
}

export function calculateEndTime(start: string, durationMin: number): string {
  return new Date(
    new Date(start).getTime() + durationMin * 60_000,
  ).toISOString();
}

export function formatAppointmentDate(date: string): string {
  return new Intl.DateTimeFormat("th-TH", {
    timeZone: CLINIC_TIMEZONE,
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function formatTimeRange(start: string, durationMin: number): string {
  const end = calculateEndTime(start, durationMin);

  return `${getClinicTime(start)} – ${getClinicTime(end)}`;
}

export function getLatestStartTime(
  closingTime: string,
  durationMin: number,
): string {
  const [hours, minutes] = closingTime.split(":").map(Number);

  const totalMinutes = hours * 60 + minutes - durationMin;

  const resultHours = Math.floor(totalMinutes / 60);

  const resultMinutes = totalMinutes % 60;

  return `${String(resultHours).padStart(2, "0")}:${String(resultMinutes).padStart(2, "0")}`;
}
