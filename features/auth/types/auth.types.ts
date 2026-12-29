import { Role } from "@/shared/types/user-role.type";

export type AuthUser = {
  name: string;
  email: string;
  image: string | null | undefined;
  role: Role;
};
