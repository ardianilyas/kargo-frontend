import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/shared/lib/utils";
import AuthStateSync from "@/features/auth/components/auth-state-sync";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "./providers";

const dmSans = DM_Sans({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kargo - Warehouse Management App",
  description: "A warehouse management app",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", dmSans.className, "font-sans")}
    >
      <body className="min-h-full flex flex-col bg-neutral-50">
        <AuthStateSync />
        <TooltipProvider>
          <Toaster closeButton richColors position="top-right" />
          <Providers>
            {children}
          </Providers>
        </TooltipProvider>
      </body>
    </html>
  );
}
