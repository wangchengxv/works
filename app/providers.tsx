"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactLenis } from "lenis/react";
import { ThemeProvider } from "next-themes";
import { useState } from "react";
import { Toaster } from "sonner";

import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";

function LenisProvider({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      options={{
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.9,
      }}
      root
    >
      {children}
    </ReactLenis>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: Infinity,
            gcTime: Infinity,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      disableTransitionOnChange
      enableSystem={false}
    >
      <QueryClientProvider client={queryClient}>
        <LenisProvider>{children}</LenisProvider>
        <Toaster
          position="top-center"
          richColors
          toastOptions={{
            className:
              "border border-border bg-card text-card-foreground shadow-glow dark:shadow-glow",
          }}
        />
      </QueryClientProvider>
    </ThemeProvider>
  );
}
