"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  useAppointments,
  useDoctors,
  useTreatments,
} from "@/hooks/useAppointments";

import {
  filterAppointments,
  getAppointmentDetails,
} from "@/lib/appointmentUtils";
import { getClinicDate } from "@/lib/dateUtils";

import type { AppointmentFilters as FilterValues } from "@/types/appointment";
import type { Appointment } from "@/types/appointment";

import AppointmentSummary from "./AppointmentSummary";
import AppointmentFilters from "./AppointmentFilters";
import AppointmentTable from "./AppointmentTable";
import AppointmentCard from "./AppointmentCard";
import AppointmentFormModal from "./AppointmentFormModal";

import LoadingState from "@/components/shared/LoadingState";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import FloatingButton from "@/components/shared/FloatingButton";

export default function AppointmentsContent() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [filters, setFilters] = useState<FilterValues>({
    search: "",
    date: "",
    status: "all",
  });

  const appointmentsQuery = useAppointments();
  const doctorsQuery = useDoctors();
  const treatmentsQuery = useTreatments();

  const appointments = appointmentsQuery.data;
  const doctors = doctorsQuery.data;
  const treatments = treatmentsQuery.data;

  const isLoading =
    appointmentsQuery.isPending ||
    doctorsQuery.isPending ||
    treatmentsQuery.isPending;

  const isError =
    appointmentsQuery.isError ||
    doctorsQuery.isError ||
    treatmentsQuery.isError;

  const appointmentDetails = useMemo(() => {
    if (!appointments || !doctors || !treatments) {
      return [];
    }

    return getAppointmentDetails(appointments, doctors, treatments);
  }, [appointments, doctors, treatments]);

  const filteredAppointments = useMemo(
    () => filterAppointments(appointmentDetails, filters),
    [appointmentDetails, filters],
  );

  function handleRetry() {
    void appointmentsQuery.refetch();
    void doctorsQuery.refetch();
    void treatmentsQuery.refetch();
  }

  function handleCreateSuccess(appointment: Appointment) {
    setIsFormOpen(false);

    setFilters((previous) => ({
      search: "",
      date: previous.date ? getClinicDate(appointment.start) : "",
      status: "all",
    }));
  }

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#163D42]">รายการนัดหมาย</h1>

          <p className="mt-1 text-sm text-muted-foreground">
            จัดการนัดหมายและติดตามสถานะลูกค้าของคลินิก
          </p>
        </div>

        <Button
          className="hidden gap-2 md:inline-flex"
          disabled={isLoading || isError}
          onClick={() => setIsFormOpen(true)}
        >
          <Plus size={18} />
          เพิ่มนัดหมาย
        </Button>
      </div>

      {isError ? (
        <ErrorState onRetry={handleRetry} />
      ) : isLoading ? (
        <LoadingState />
      ) : (
        <>
          <AppointmentSummary appointments={appointments ?? []} />

          <section className="overflow-hidden rounded-xl border bg-card">
            <div className="space-y-4 border-b p-4 sm:p-5">
              <div>
                <h2 className="text-lg font-semibold">นัดหมายทั้งหมด</h2>

                <p className="text-sm text-muted-foreground">
                  ค้นหาและจัดการรายการนัดหมาย
                </p>
              </div>

              <AppointmentFilters filters={filters} onChange={setFilters} />
            </div>

            {filteredAppointments.length === 0 ? (
              <EmptyState
                description={
                  appointmentDetails.length === 0
                    ? "ยังไม่มีนัดหมายในระบบ"
                    : "ลองเปลี่ยนคำค้นหาหรือตัวกรองอีกครั้ง"
                }
              />
            ) : (
              <>
                {/* Desktop */}
                <AppointmentTable appointments={filteredAppointments} />

                {/* Mobile */}
                <div className="space-y-3 p-3 md:hidden">
                  {filteredAppointments.map((appointment) => (
                    <AppointmentCard
                      key={appointment.id}
                      appointment={appointment}
                    />
                  ))}
                </div>
              </>
            )}

            <div className="border-t px-4 py-3 text-sm text-muted-foreground">
              แสดง {filteredAppointments.length} จาก {appointmentDetails.length}{" "}
              รายการ
            </div>
          </section>
        </>
      )}

      {appointments && doctors && treatments && (
        <AppointmentFormModal
          open={isFormOpen}
          appointments={appointments}
          doctors={doctors}
          treatments={treatments}
          initialDate={filters.date}
          onOpenChange={setIsFormOpen}
          onSuccess={handleCreateSuccess}
        />
      )}

      <FloatingButton
        label="เพิ่มนัดหมาย"
        disabled={isLoading || isError || isFormOpen}
        onClick={() => setIsFormOpen(true)}
      />
    </div>
  );
}
