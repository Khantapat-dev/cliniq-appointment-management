import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { AppointmentDetail } from "@/types/appointment";

import { formatAppointmentDate, formatTimeRange } from "@/lib/dateUtils";

import AppointmentStatusBadge from "./AppointmentStatusBadge";
import AppointmentActions from "./AppointmentActions";

interface AppointmentTableProps {
  appointments: readonly AppointmentDetail[];
}

export default function AppointmentTable({
  appointments,
}: AppointmentTableProps) {
  return (
    <div className="hidden overflow-x-auto md:block">
      <Table>
        <TableCaption className="sr-only">
          ตารางรายการนัดหมายของคลินิก เรียงตามวันที่และเวลาเริ่มนัดหมาย
        </TableCaption>
        <TableHeader className="bg-muted/50">
          <TableRow>
            <TableHead>วันที่ / เวลา</TableHead>
            <TableHead>ชื่อลูกค้า</TableHead>
            <TableHead>เบอร์โทรศัพท์</TableHead>
            <TableHead>ทรีตเมนต์</TableHead>
            <TableHead>แพทย์</TableHead>
            <TableHead>สถานะ</TableHead>
            <TableHead className="w-20 text-center">จัดการ</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {appointments.map((appointment) => (
            <TableRow key={appointment.id}>
              <TableCell className="py-4">
                <p className="font-medium">
                  {formatTimeRange(
                    appointment.start,
                    appointment.treatment.durationMin,
                  )}
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  {formatAppointmentDate(appointment.start)}
                </p>
              </TableCell>

              <TableCell className="font-medium">
                {appointment.customerName}
              </TableCell>

              <TableCell>{appointment.phone}</TableCell>

              <TableCell>
                <p>{appointment.treatment.name}</p>

                <p className="mt-1 text-xs text-muted-foreground">
                  {appointment.treatment.durationMin} นาที
                </p>
              </TableCell>

              <TableCell>{appointment.doctor.name}</TableCell>

              <TableCell>
                <AppointmentStatusBadge status={appointment.status} />
              </TableCell>

              <TableCell className="text-center">
                <AppointmentActions
                  appointment={appointment}
                  variant="dropdown"
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
