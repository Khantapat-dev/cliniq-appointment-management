"use client";

import { Loader2, CalendarX } from "lucide-react";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";

import type { AppointmentDetail } from "@/types/appointment";

import { formatAppointmentDate, formatTimeRange } from "@/lib/dateUtils";

interface CancelAppointmentDialogProps {
  appointment: AppointmentDetail;
  open: boolean;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export default function CancelAppointmentDialog({
  appointment,
  open,
  isPending,
  onOpenChange,
  onConfirm,
}: CancelAppointmentDialogProps) {
  return (
    <AlertDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isPending) {
          onOpenChange(nextOpen);
        }
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-red-50 text-red-600">
            <CalendarX size={24} />
          </div>

          <AlertDialogTitle>ยืนยันการยกเลิกนัดหมาย</AlertDialogTitle>

          <AlertDialogDescription>
            คุณต้องการยกเลิกนัดหมายนี้หรือไม่
            เมื่อยกเลิกแล้วจะไม่สามารถเปลี่ยนสถานะกลับได้
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="space-y-2 rounded-lg border bg-muted/50 p-4 text-sm">
          <p className="font-semibold">{appointment.customerName}</p>

          <p className="text-muted-foreground">{appointment.treatment.name}</p>

          <p className="text-muted-foreground">{appointment.doctor.name}</p>

          <p className="text-muted-foreground">
            {formatAppointmentDate(appointment.start)}
            {" · "}
            {formatTimeRange(
              appointment.start,
              appointment.treatment.durationMin,
            )}
          </p>
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>กลับ</AlertDialogCancel>

          <Button
            variant="destructive"
            disabled={isPending}
            onClick={onConfirm}
          >
            {isPending ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                กำลังยกเลิก...
              </>
            ) : (
              "ยืนยันการยกเลิก"
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
