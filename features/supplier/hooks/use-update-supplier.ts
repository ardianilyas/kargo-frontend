import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateSupplierInput } from "../schemas/supplier.schema";
import { supplierKeys } from "../constants/supplier.constant";
import { toast } from "sonner";
import { updateSupplier } from "../api/update-supplier";

export const useUpdateSupplier = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id, payload
    }: {
      id: string,
      payload: CreateSupplierInput,
    }) => updateSupplier(id, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: supplierKeys.lists(),
      });

      toast.success("Supplier updated");
    }
  });
}
