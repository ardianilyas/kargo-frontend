import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="flex min-h-screen max-w-md w-full mx-auto justify-center items-center">
      <div className="bg-white shadow-md rounded-md w-full mx-4 p-6">
        {children}
      </div>
    </main>
  );
}
