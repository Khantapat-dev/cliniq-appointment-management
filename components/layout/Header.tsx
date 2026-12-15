import { HeartPulse, Clock, UserRound } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-white">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <HeartPulse size={24} strokeWidth={2} />
          </div>

          <div>
            <h1 className="text-2xl font-bold leading-none tracking-tight text-[#163D42]">
              cliniq<span className="text-primary">.</span>
            </h1>

            <p className="mt-1 hidden text-[10px] text-muted-foreground sm:block">
              Clinic Appointment Management
            </p>
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden items-center gap-2 text-sm text-muted-foreground md:flex">
            <Clock size={16} />
            <span>10:30 - 19:30 น.</span>
          </div>

          <div className="hidden h-8 w-px bg-border md:block" />

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold">
                Front Desk
              </p>
              <p className="text-xs text-muted-foreground">
                พนักงานคลินิก
              </p>
            </div>

            <div className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary">
              <UserRound size={20} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}