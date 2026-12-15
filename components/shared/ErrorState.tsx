"use client";

import { AlertCircle, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  onRetry: () => void;
}

export default function ErrorState({ onRetry }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-xl border bg-card px-4 py-16 text-center"
    >
      <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-red-50">
        <AlertCircle size={30} className="text-red-500" />
      </div>

      <h3 className="font-semibold">ไม่สามารถโหลดข้อมูลได้</h3>

      <p className="mt-2 text-sm text-muted-foreground">
        เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่อีกครั้ง
      </p>

      <Button variant="outline" onClick={onRetry} className="mt-5 gap-2">
        <RefreshCw size={16} />
        ลองใหม่
      </Button>
    </div>
  );
}
