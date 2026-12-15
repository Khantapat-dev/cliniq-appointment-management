"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FloatingButtonProps {
  onClick: () => void;
  disabled?: boolean;
  label?: string;
}

export default function FloatingButton({
  onClick,
  disabled = false,
  label = "เพิ่มรายการ",
}: FloatingButtonProps) {
  return (
    <Button
      type="button"
      size="icon"
      disabled={disabled}
      onClick={onClick}
      aria-label={label}
      className="fixed right-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-40 size-14 rounded-full shadow-lg transition-transform active:scale-95 md:hidden"
    >
      <Plus className="size-7" />
    </Button>
  );
}
