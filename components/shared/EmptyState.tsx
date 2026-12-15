import { CalendarX } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export default function EmptyState({
  title = "ไม่พบรายการนัดหมาย",
  description = "ลองเปลี่ยนคำค้นหาหรือตัวกรองอีกครั้ง",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-muted">
        <CalendarX size={30} className="text-muted-foreground" />
      </div>

      <h3 className="font-semibold">{title}</h3>

      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
