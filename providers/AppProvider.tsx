"use client";

import { useEffect, useState, type ReactNode } from "react";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { Toaster } from "@/components/ui/sonner";

interface AppProviderProps {
  children: ReactNode;
}

let mockWorkerPromise: Promise<void> | undefined;

function initializeMockApi(): Promise<void> {
  if (!mockWorkerPromise) {
    mockWorkerPromise = import("@/mocks/browser")
      .then(async ({ worker }) => {
        await worker.start({
          onUnhandledRequest: "bypass",
        });
      })
      .catch((error: unknown) => {
        mockWorkerPromise = undefined;
        throw error;
      });
  }

  return mockWorkerPromise;
}

export default function AppProvider({ children }: AppProviderProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;

    initializeMockApi()
      .then(() => {
        if (active) setIsReady(true);
      })
      .catch((error: unknown) => {
        console.error(error);

        if (active) setHasError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  if (hasError) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-3">
        <p>ไม่สามารถเริ่มต้นระบบได้</p>

        <button
          className="text-primary underline"
          onClick={() => window.location.reload()}
        >
          ลองใหม่อีกครั้ง
        </button>
      </div>
    );
  }

  if (!isReady) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-3">
        <div className="size-8 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />

        <p className="text-sm text-muted-foreground">
          กำลังเริ่มต้นระบบ Cliniq...
        </p>
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster position="top-right" richColors />
    </QueryClientProvider>
  );
}
