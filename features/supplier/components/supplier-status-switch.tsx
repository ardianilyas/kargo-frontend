"use client";

import { Switch } from "@/components/ui/switch";
import { useChangeSupplierStatus } from "../hooks/use-change-supplier-status";

interface SupplierStatusSwitchProps {
  id: string;
  isActive: boolean;
}

export const SupplierStatusSwitch = ({
  id,
  isActive,
}: SupplierStatusSwitchProps) => {
  const { mutate, isPending } = useChangeSupplierStatus();

  return (
    <Switch
      checked={isActive}
      disabled={isPending}
      onCheckedChange={(checked) => {
        mutate({
          id,
          isActive: checked,
        });
      }}
      aria-label="Change supplier status"
      />
  );
};
