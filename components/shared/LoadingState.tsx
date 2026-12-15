import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingState() {
  return (
    <div
      role="status"
      aria-label="กำลังโหลดข้อมูลนัดหมาย"
      className="space-y-6"
    >
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="h-24 rounded-xl" />
        ))}
      </div>

      <div className="space-y-4 rounded-xl border bg-card p-4">
        <Skeleton className="h-10 w-full" />

        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="h-16 w-full" />
        ))}
      </div>
    </div>
  );
}
