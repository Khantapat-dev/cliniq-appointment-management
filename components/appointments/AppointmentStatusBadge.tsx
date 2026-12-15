import type { AppointmentStatus } from "@/types/appointment";

import {
  APPOINTMENT_STATUS_LABELS,
  APPOINTMENT_STATUS_STYLES,
} from "@/lib/constants";

import { cn } from "@/lib/utils";

interface AppointmentStatusBadgeProps {
  status: AppointmentStatus;
}

export default function AppointmentStatusBadge({
  status,
}: AppointmentStatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap",
        APPOINTMENT_STATUS_STYLES[status],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />

      {APPOINTMENT_STATUS_LABELS[status]}
    </span>
  );
}
