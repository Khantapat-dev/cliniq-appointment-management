"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useIsMutating } from "@tanstack/react-query";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

import AppointmentForm from "./AppointmentForm";
import { useMediaQuery } from "@/hooks/useMediaQuery";

import type { Appointment, MockDatabase } from "@/types/appointment";

interface AppointmentFormModalProps extends MockDatabase {
  open: boolean;
  initialDate?: string;
  onOpenChange: (open: boolean) => void;
  onSuccess: (appointment: Appointment) => void;
}

export default function AppointmentFormModal({
  open,
  appointments,
  doctors,
  treatments,
  initialDate,
  onOpenChange,
  onSuccess,
}: AppointmentFormModalProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const isSaving =
    useIsMutating({
      mutationKey: ["create-appointment"],
    }) > 0;

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen && isSaving) return;

    onOpenChange(nextOpen);
  }

  const form = (
    <AppointmentForm
      appointments={appointments}
      doctors={doctors}
      treatments={treatments}
      initialDate={initialDate}
      onSuccess={onSuccess}
      onCancel={() => handleOpenChange(false)}
    />
  );

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl">เพิ่มนัดหมาย</DialogTitle>

            <DialogDescription>
              กรอกข้อมูลเพื่อสร้างนัดหมายใหม่
            </DialogDescription>
          </DialogHeader>

          {open && form}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent
        side="bottom"
        className="max-h-[92dvh] overflow-y-auto rounded-t-2xl"
      >
        <SheetHeader className="text-left">
          <SheetTitle className="text-xl">เพิ่มนัดหมาย</SheetTitle>

          <SheetDescription>กรอกข้อมูลเพื่อสร้างนัดหมายใหม่</SheetDescription>
        </SheetHeader>

        <div className="px-4 pb-6">{open && form}</div>
      </SheetContent>
    </Sheet>
  );
}
