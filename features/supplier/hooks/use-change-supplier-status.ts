import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { changeSupplierStatus } from "../api/change-supplier-status";
import { supplierKeys } from "../constants/supplier.constant";

interface ChangeSupplierStatusParams {
  id: string;
  isActive: boolean;
}

export const useChangeSupplierStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isActive }: ChangeSupplierStatusParams) =>
      changeSupplierStatus(id, { isActive }),

    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: supplierKeys.lists(),
        }),
        queryClient.invalidateQueries({
          queryKey: supplierKeys.detail(variables.id),
        }),
      ]);

      toast.success(
        variables.isActive
        ? "Supplier activated"
        : "Supplier deactivated"
      );
    },
  });
};
