import {
  CalendarDays,
  Clock,
  Phone,
  Stethoscope,
  Sparkles,
  StickyNote,
} from "lucide-react";

import type { AppointmentDetail } from "@/types/appointment";

import { formatAppointmentDate, formatTimeRange } from "@/lib/dateUtils";

import AppointmentStatusBadge from "./AppointmentStatusBadge";
import AppointmentActions from "./AppointmentActions";

interface AppointmentCardProps {
  appointment: AppointmentDetail;
}

export default function AppointmentCard({ appointment }: AppointmentCardProps) {
  return (
    <article className="space-y-4 rounded-xl border bg-card p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold">{appointment.customerName}</h3>

          <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <Phone size={14} />
            {appointment.phone}
          </div>
        </div>

        <AppointmentStatusBadge status={appointment.status} />
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-lg bg-muted/50 p-3 text-sm min-[380px]:grid-cols-2">
        <div className="flex items-center gap-2">
          <CalendarDays size={16} className="shrink-0 text-primary" />

          {formatAppointmentDate(appointment.start)}
        </div>

        <div className="flex items-center gap-2">
          <Clock size={16} className="shrink-0 text-primary" />

          {formatTimeRange(
            appointment.start,
            appointment.treatment.durationMin,
          )}
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-muted-foreground" />

          {appointment.treatment.name}

          <span className="text-xs text-muted-foreground">
            ({appointment.treatment.durationMin} นาที)
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Stethoscope size={16} className="text-muted-foreground" />

          {appointment.doctor.name}
        </div>

        {appointment.note && (
          <div className="flex items-start gap-2 text-muted-foreground">
            <StickyNote size={16} className="mt-0.5 shrink-0" />

            <p className="break-words">{appointment.note}</p>
          </div>
        )}
      </div>

      <AppointmentActions appointment={appointment} variant="buttons" />
    </article>
  );
}
