"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Clock, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import FieldError from "@/components/shared/FieldError";

import { appointmentFormSchema } from "@/schemas/appointmentSchema";
import { useCreateAppointment } from "@/hooks/useAppointmentMutations";
import { validateAppointment } from "@/lib/appointmentValidation";
import { ApiError } from "@/services/api";
import { CLINIC_HOURS } from "@/lib/constants";
import { getLatestStartTime } from "@/lib/dateUtils";

import {
  getClinicDate,
  getClinicTime,
  createAppointmentStart,
  calculateEndTime,
} from "@/lib/dateUtils";

import type {
  Appointment,
  AppointmentFormValues,
  CreateAppointmentInput,
  MockDatabase,
} from "@/types/appointment";

interface AppointmentFormProps extends MockDatabase {
  initialDate?: string;
  onSuccess: (appointment: Appointment) => void;
  onCancel: () => void;
}

const FORM_FIELDS = [
  "customerName",
  "phone",
  "treatmentId",
  "doctorId",
  "date",
  "startTime",
  "note",
] as const;

export default function AppointmentForm({
  appointments,
  doctors,
  treatments,
  initialDate,
  onSuccess,
  onCancel,
}: AppointmentFormProps) {
  const createMutation = useCreateAppointment();

  const today = getClinicDate();

  const {
    register,
    handleSubmit,
    control,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentFormSchema),

    defaultValues: {
      customerName: "",
      phone: "",
      treatmentId: "",
      doctorId: "",
      date: initialDate && initialDate >= today ? initialDate : today,
      startTime: "",
      note: "",
    },

    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const [treatmentId, date, startTime] = useWatch({
    control,
    name: ["treatmentId", "date", "startTime"],
  });

  const selectedTreatment = treatments.find((item) => item.id === treatmentId);

  const latestStartTime = selectedTreatment
    ? getLatestStartTime(CLINIC_HOURS.close, selectedTreatment.durationMin)
    : CLINIC_HOURS.close;

  const start = createAppointmentStart(date ?? "", startTime ?? "");

  const isValidStart = Number.isFinite(new Date(start).getTime());

  const endTime =
    selectedTreatment && isValidStart
      ? getClinicTime(calculateEndTime(start, selectedTreatment.durationMin))
      : null;

  const isSaving = isSubmitting || createMutation.isPending;

  async function onSubmit(values: AppointmentFormValues) {
    clearErrors("root");

    const input: CreateAppointmentInput = {
      customerName: values.customerName,
      phone: values.phone,
      treatmentId: values.treatmentId,
      doctorId: values.doctorId,
      start: createAppointmentStart(values.date, values.startTime),
      note: values.note,
    };

    // Client-side business validation
    const validationErrors = validateAppointment(input, {
      appointments,
      doctors,
      treatments,
    });

    let hasError = false;

    for (const field of FORM_FIELDS) {
      const message = validationErrors[field];

      if (message) {
        hasError = true;

        setError(field, {
          type: "business",
          message,
        });
      }
    }

    if (hasError) return;

    try {
      const appointment = await createMutation.mutateAsync(input);

      toast.success("เพิ่มนัดหมายสำเร็จ");

      onSuccess(appointment);
    } catch (error: unknown) {
      if (error instanceof ApiError) {
        let hasFieldError = false;

        for (const field of FORM_FIELDS) {
          const apiMessage = error.errors?.[field];

          const message = Array.isArray(apiMessage)
            ? apiMessage[0]
            : apiMessage;

          if (message) {
            hasFieldError = true;

            setError(field, {
              type: "server",
              message,
            });
          }
        }

        const startError = error.errors?.start;

        if (startError) {
          hasFieldError = true;

          setError("startTime", {
            type: "server",
            message: Array.isArray(startError) ? startError[0] : startError,
          });
        }

        if (!hasFieldError) {
          setError("root", {
            type: "server",
            message: error.message,
          });
        }
      } else {
        setError("root", {
          type: "server",
          message: "ไม่สามารถบันทึกนัดหมายได้ กรุณาลองใหม่",
        });
      }
    }
  }

  const exceedsClinicHours =
    !!endTime && !!startTime && startTime > latestStartTime;

  const selectClassName =
    "h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Customer Information */}
      <section className="space-y-4">
        <h3 className="text-sm font-semibold text-primary">ข้อมูลลูกค้า</h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="customerName">ชื่อลูกค้า *</Label>

            <Input
              id="customerName"
              placeholder="ระบุชื่อลูกค้า"
              disabled={isSaving}
              aria-invalid={!!errors.customerName}
              aria-describedby={
                errors.customerName ? "customerName-error" : undefined
              }
              {...register("customerName")}
            />

            <FieldError
              id="customerName-error"
              message={errors.customerName?.message}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">เบอร์โทรศัพท์ *</Label>

            <Input
              id="phone"
              type="tel"
              inputMode="numeric"
              placeholder="08XXXXXXXX"
              maxLength={10}
              disabled={isSaving}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              {...register("phone")}
            />

            <FieldError id="phone-error" message={errors.phone?.message} />
          </div>
        </div>
      </section>

      <div className="border-t" />

      {/* Appointment Information */}
      <section className="space-y-4">
        <h3 className="text-sm font-semibold text-primary">
          รายละเอียดการนัดหมาย
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Treatment */}
          <div className="space-y-2">
            <Label htmlFor="treatmentId">ทรีตเมนต์ *</Label>

            <select
              id="treatmentId"
              className={selectClassName}
              disabled={isSaving}
              aria-invalid={!!errors.treatmentId}
              aria-describedby={
                errors.treatmentId ? "treatmentId-error" : undefined
              }
              {...register("treatmentId")}
            >
              <option value="">เลือกทรีตเมนต์</option>

              {treatments.map((treatment) => (
                <option key={treatment.id} value={treatment.id}>
                  {treatment.name} ({treatment.durationMin} นาที)
                </option>
              ))}
            </select>

            <FieldError
              id="treatmentId-error"
              message={errors.treatmentId?.message}
            />
          </div>

          {/* Doctor */}
          <div className="space-y-2">
            <Label htmlFor="doctorId">แพทย์ *</Label>

            <select
              id="doctorId"
              className={selectClassName}
              disabled={isSaving}
              aria-invalid={!!errors.doctorId}
              aria-describedby={errors.doctorId ? "doctorId-error" : undefined}
              {...register("doctorId")}
            >
              <option value="">เลือกแพทย์</option>

              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name}
                </option>
              ))}
            </select>

            <FieldError
              id="doctorId-error"
              message={errors.doctorId?.message}
            />
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date">วันที่นัดหมาย *</Label>

            <Input
              id="date"
              type="date"
              min={today}
              disabled={isSaving}
              aria-invalid={!!errors.date}
              aria-describedby={errors.date ? "date-error" : undefined}
              {...register("date")}
            />

            <FieldError id="date-error" message={errors.date?.message} />
          </div>

          {/* Start Time */}
          <div className="space-y-2">
            <Label htmlFor="startTime">เวลาเริ่ม *</Label>

            <Input
              id="startTime"
              type="time"
              min={CLINIC_HOURS.open}
              max={latestStartTime}
              disabled={isSaving}
              aria-invalid={!!errors.startTime}
              aria-describedby={
                errors.startTime ? "startTime-error" : undefined
              }
              {...register("startTime")}
            />

            {selectedTreatment && (
              <p className="text-xs text-muted-foreground">
                เริ่มได้ช้าที่สุด {latestStartTime} น.
              </p>
            )}

            <FieldError
              id="startTime-error"
              message={errors.startTime?.message}
            />
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          เวลาเปิดคลินิก 10:30 – 19:30 น.
        </p>

        {/* Calculated End Time */}
        <div
          aria-live="polite"
          className={cn(
            "flex items-center gap-3 rounded-xl p-4",
            exceedsClinicHours
              ? "bg-red-50 text-red-700"
              : "bg-secondary text-primary",
          )}
        >
          <Clock size={24} className="shrink-0" />

          <div className="flex-1">
            <p className="text-xs">ช่วงเวลานัดหมาย</p>

            <p className="mt-1 text-lg font-semibold">
              {endTime ? `${startTime} – ${endTime}` : "ยังไม่ได้ระบุเวลา"}
            </p>
          </div>

          {selectedTreatment && (
            <span className="text-sm font-medium">
              {selectedTreatment.durationMin} นาที
            </span>
          )}

          {exceedsClinicHours && (
            <p className="mt-1 text-xs">เวลาสิ้นสุดเกินเวลาปิดคลินิก</p>
          )}
        </div>
      </section>

      {/* Note */}
      <div className="space-y-2">
        <Label htmlFor="note">หมายเหตุ (ไม่บังคับ)</Label>

        <Textarea
          id="note"
          placeholder="รายละเอียดเพิ่มเติม..."
          rows={3}
          disabled={isSaving}
          {...register("note")}
        />
      </div>

      {/* API Error */}
      {errors.root?.message && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {errors.root.message}
        </div>
      )}

      {/* Footer */}
      <div className="flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outline"
          disabled={isSaving}
          onClick={onCancel}
        >
          ยกเลิก
        </Button>

        <Button type="submit" disabled={isSaving} className="gap-2">
          {isSaving ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              กำลังบันทึก...
            </>
          ) : (
            <>
              <Check size={16} />
              บันทึกนัดหมาย
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
