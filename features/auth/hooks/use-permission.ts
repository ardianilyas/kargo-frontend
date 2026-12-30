import { useAuthStore } from "@/stores/auth.store";
import {
  Permission,
  PermissionAction,
  canAccess,
} from "../permission";

export function usePermission() {
  const role = useAuthStore((state) => state.user?.role);

  return <T extends Permission>(
    resource: T,
    action: PermissionAction<T>
  ) => {
    return canAccess(role, resource, action);
  };
}
