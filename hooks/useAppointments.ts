"use client";

import { useQuery } from "@tanstack/react-query";
import { appointmentService } from "@/services/appointmentService";

export function useAppointments() {
  return useQuery({
    queryKey: ["appointments"],
    queryFn: appointmentService.getAppointments,
  });
}

export function useDoctors() {
  return useQuery({
    queryKey: ["doctors"],
    queryFn: appointmentService.getDoctors,
  });
}

export function useTreatments() {
  return useQuery({
    queryKey: ["treatments"],
    queryFn: appointmentService.getTreatments,
  });
}