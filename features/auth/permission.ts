import { Role } from "@/shared/types/user-role.type";

// edit permissions here
export const permissions = {
  units: {
    read: ["admin", "staff"],
    create: ["admin"],
    update: ["admin"],
    delete: ["admin"],
  },
  categories: {
    read: ["admin", "staff"],
    create: ["admin"],
    update: ["admin"],
    delete: ["admin"],
  },
  products: {
    read: ["admin", "staff"],
    create: ["admin"],
    update: ["admin"],
    delete: ["admin"],
  },
} as const;

export type Permission = keyof typeof permissions;
export type UnitAction = keyof typeof permissions.units;

export function canAccess(
  role: Role | undefined,
  resource: Permission,
  action: UnitAction
) {
  if (!role) return false;

  return permissions[resource][action].includes(
    role as never
  );
}
