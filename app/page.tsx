import AppLayout from "@/components/layout/AppLayout";

import AppointmentsContent from "@/components/appointments/AppointmentsContent";

export const instant = false;

export default function Home() {
  return (
    <AppLayout>
      <AppointmentsContent />
    </AppLayout>
  );
}
