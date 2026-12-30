"use client"

import { authClient } from "@/shared/lib/auth-client";
import { useAuthStore } from "@/stores/auth.store";
import { useEffect } from "react";

export default function AuthStateSync() {
  const { data: session, isPending } = authClient.useSession();

  const setUser = useAuthStore((state) => state.setUser);
  const clearUser = useAuthStore((state) => state.clearUser);

  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      clearUser();
      return;
    }

    setUser({
      name: session.user.name,
      email: session.user.email,
      image: session.user.image,
      role: session.user.role,
    });
  }, [session, isPending, setUser, clearUser]);

  return null;
}
