import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createSupplier } from "../api/create-supplier";
import { supplierKeys } from "../constants/supplier.constant";
import { toast } from "sonner";

export const useCreateSupplier = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSupplier,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: supplierKeys.lists(),
      });

      toast.success("Supplier created");
    }
  });
}
