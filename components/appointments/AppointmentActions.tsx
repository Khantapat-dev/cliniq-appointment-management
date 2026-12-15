"use client";

import { useState } from "react";

import {
  Ellipsis,
  CheckCircle2,
  UserCheck,
  XCircle,
  Loader2,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  STATUS_TRANSITIONS,
  APPOINTMENT_ACTION_LABELS,
  APPOINTMENT_SUCCESS_MESSAGES,
} from "@/lib/constants";

import { useUpdateAppointmentStatus } from "@/hooks/useAppointmentMutations";
import { ApiError } from "@/services/api";

import type { AppointmentDetail, AppointmentStatus } from "@/types/appointment";

import CancelAppointmentDialog from "./CancelAppointmentDialog";

interface AppointmentActionsProps {
  appointment: AppointmentDetail;
  variant?: "dropdown" | "buttons";
}

const ACTION_ICONS = {
  pending: Loader2,
  confirmed: CheckCircle2,
  arrived: UserCheck,
  cancelled: XCircle,
};

export default function AppointmentActions({
  appointment,
  variant = "dropdown",
}: AppointmentActionsProps) {
  const [isCancelOpen, setIsCancelOpen] = useState(false);

  const updateMutation = useUpdateAppointmentStatus();

  const allowedStatuses = STATUS_TRANSITIONS[appointment.status];

  const isPending = updateMutation.isPending;

  async function updateStatus(status: AppointmentStatus) {
    try {
      await updateMutation.mutateAsync({
        id: appointment.id,
        status,
      });

      toast.success(APPOINTMENT_SUCCESS_MESSAGES[status]);

      setIsCancelOpen(false);
    } catch (error: unknown) {
      toast.error(
        error instanceof ApiError
          ? error.message
          : "ไม่สามารถอัปเดตสถานะได้ กรุณาลองใหม่",
      );
    }
  }

  function handleAction(status: AppointmentStatus) {
    if (isPending) return;

    if (status === "cancelled") {
      setIsCancelOpen(true);
      return;
    }

    void updateStatus(status);
  }

  if (allowedStatuses.length === 0) {
    return variant === "dropdown" ? (
      <span className="text-muted-foreground">—</span>
    ) : null;
  }

  return (
    <>
      {variant === "dropdown" ? (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                disabled={isPending}
                aria-label={`จัดการนัดหมาย ${appointment.customerName}`}
              />
            }
          >
            {isPending ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Ellipsis size={20} />
            )}
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="min-w-40">
            {allowedStatuses.map((status) => {
              const Icon = ACTION_ICONS[status];

              return (
                <DropdownMenuItem
                  key={status}
                  disabled={isPending}
                  onClick={() => handleAction(status)}
                  className={
                    status === "cancelled"
                      ? "cursor-pointer whitespace-nowrap text-destructive focus:text-destructive"
                      : "cursor-pointer whitespace-nowrap"
                  }
                >
                  <Icon size={16} />

                  {APPOINTMENT_ACTION_LABELS[status]}
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <div className="flex flex-wrap gap-2 border-t pt-3">
          {allowedStatuses.map((status) => {
            const Icon = ACTION_ICONS[status];

            return (
              <Button
                key={status}
                size="sm"
                variant={status === "cancelled" ? "outline" : "default"}
                disabled={isPending}
                onClick={() => handleAction(status)}
                className={
                  status === "cancelled"
                    ? "flex-1 text-destructive hover:text-destructive"
                    : "flex-1"
                }
              >
                {isPending ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Icon size={15} />
                )}

                {APPOINTMENT_ACTION_LABELS[status]}
              </Button>
            );
          })}
        </div>
      )}

      <CancelAppointmentDialog
        appointment={appointment}
        open={isCancelOpen}
        isPending={isPending}
        onOpenChange={setIsCancelOpen}
        onConfirm={() => {
          void updateStatus("cancelled");
        }}
      />
    </>
  );
}
