import { Role } from "@/shared/types/user-role.type";

// Edit permissions here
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
  suppliers: {
    read: ["admin", "staff"],
    create: ["admin"],
    update: ["admin"],
    changeStatus: ["admin"],
  },
} as const satisfies Record<
  string,
  Record<string, readonly Role[]>
  >;

export type Permission = keyof typeof permissions;

export type PermissionAction<
  T extends Permission
> = keyof (typeof permissions)[T];

export function canAccess<T extends Permission>(
  role: Role | undefined,
  resource: T,
  action: PermissionAction<T>
): boolean {
  if (!role) return false;

  return (permissions[resource][action] as readonly Role[]).includes(role);
}
