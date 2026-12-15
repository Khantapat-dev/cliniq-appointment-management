import {
  CalendarDays,
  Clock,
  CalendarCheck,
  UserCheck,
  CalendarX,
} from "lucide-react";
import { cn } from "@/lib/utils";

import type { Appointment } from "@/types/appointment";

interface AppointmentSummaryProps {
  appointments: readonly Appointment[];
}

export default function AppointmentSummary({
  appointments,
}: AppointmentSummaryProps) {
  const cards = [
    {
      label: "นัดหมายทั้งหมด",
      value: appointments.length,
      icon: CalendarDays,
      style: "bg-teal-50 text-teal-700",
    },
    {
      label: "รอยืนยัน",
      value: appointments.filter((item) => item.status === "pending").length,
      icon: Clock,
      style: "bg-amber-50 text-amber-600",
    },
    {
      label: "ยืนยันแล้ว",
      value: appointments.filter((item) => item.status === "confirmed").length,
      icon: CalendarCheck,
      style: "bg-blue-50 text-blue-600",
    },
    {
      label: "มาแล้ว",
      value: appointments.filter((item) => item.status === "arrived").length,
      icon: UserCheck,
      style: "bg-green-50 text-green-600",
    },
    {
      label: "ยกเลิก",
      value: appointments.filter((item) => item.status === "cancelled").length,
      icon: CalendarX,
      style: "bg-red-50 text-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <div
            key={card.label}
            className={cn(
              "flex items-center justify-between gap-3 rounded-xl border bg-card p-4",
              index === 0 && "col-span-2 lg:col-span-1",
            )}
          >
            <div>
              <p className="text-xs text-muted-foreground sm:text-sm">
                {card.label}
              </p>

              <p className="mt-2 text-2xl font-bold text-[#163D42]">
                {card.value}
              </p>
            </div>

            <div
              className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${card.style}`}
            >
              <Icon size={20} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
