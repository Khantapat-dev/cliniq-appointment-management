"use client";

import { Search, RotateCcw } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { AppointmentFilters as FilterValues } from "@/types/appointment";

import { APPOINTMENT_STATUS_LABELS } from "@/lib/constants";

interface AppointmentFiltersProps {
  filters: FilterValues;
  onChange: (filters: FilterValues) => void;
}

export default function AppointmentFilters({
  filters,
  onChange,
}: AppointmentFiltersProps) {
  function updateFilter<K extends keyof FilterValues>(
    key: K,
    value: FilterValues[K],
  ) {
    onChange({
      ...filters,
      [key]: value,
    });
  }

  function resetFilters() {
    onChange({
      search: "",
      date: "",
      status: "all",
    });
  }

  const hasFilters =
    filters.search !== "" || filters.date !== "" || filters.status !== "all";

  return (
    <div className="grid grid-cols-2 gap-3 lg:flex lg:items-center">
      {/* Search */}
      <div className="relative col-span-2 lg:w-full lg:max-w-md">
        <Search
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />

        <Input
          aria-label="ค้นหานัดหมาย"
          placeholder="ค้นหาชื่อหรือเบอร์โทร..."
          className="pl-10"
          value={filters.search}
          onChange={(event) => updateFilter("search", event.target.value)}
        />
      </div>

      {/* Date */}
      <Input
        type="date"
        aria-label="กรองตามวันที่"
        className="w-full lg:w-44"
        value={filters.date}
        onChange={(event) => updateFilter("date", event.target.value)}
      />

      {/* Status */}
      <Select
        value={filters.status}
        onValueChange={(value) =>
          updateFilter("status", value as FilterValues["status"])
        }
      >
        <SelectTrigger aria-label="กรองตามสถานะ" className="w-full lg:w-40">
          <SelectValue>
            {filters.status === "all"
              ? "ทุกสถานะ"
              : APPOINTMENT_STATUS_LABELS[filters.status]}
          </SelectValue>
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">ทุกสถานะ</SelectItem>

          {Object.entries(APPOINTMENT_STATUS_LABELS).map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        variant="outline"
        onClick={resetFilters}
        disabled={!hasFilters}
        className="col-span-2 gap-2 lg:ml-auto"
      >
        <RotateCcw size={15} />
        ล้างตัวกรอง
      </Button>
    </div>
  );
}
