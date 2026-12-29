import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createProduct } from "../api/create-product";
import { productKeys } from "../constants/product.constant";
import { toast } from "sonner";

export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProduct,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: productKeys.lists()
      });

      toast.success("Product created");
    }
  });
}
