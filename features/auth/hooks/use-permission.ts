import { useAuthStore } from "@/stores/auth.store";
import { Permission } from "../permission";
import { UnitAction } from "../permission";
import { canAccess } from "../permission";

export function usePermission() {
  const role = useAuthStore((state) => state.user?.role);

  return (resource: Permission, action: UnitAction) => {
    return canAccess(role, resource, action);
  };
}
