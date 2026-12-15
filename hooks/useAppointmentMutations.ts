"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { appointmentService } from "@/services/appointmentService";

import type { Appointment, AppointmentStatus } from "@/types/appointment";

export function useCreateAppointment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["create-appointment"],
    mutationFn: appointmentService.createAppointment,

    onSuccess: (appointment) => {
      queryClient.setQueryData<Appointment[]>(
        ["appointments"],
        (previous = []) => [...previous, appointment],
      );

      void queryClient.invalidateQueries({
        queryKey: ["appointments"],
      });
    },
  });
}

export function useUpdateAppointmentStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: AppointmentStatus }) =>
      appointmentService.updateStatus(id, { status }),

    onSuccess: (updatedAppointment) => {
      queryClient.setQueryData<Appointment[]>(
        ["appointments"],
        (previous = []) =>
          previous.map((appointment) =>
            appointment.id === updatedAppointment.id
              ? updatedAppointment
              : appointment,
          ),
      );

      void queryClient.invalidateQueries({
        queryKey: ["appointments"],
      });
    },
  });
}
