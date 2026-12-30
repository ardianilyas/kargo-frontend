import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateProduct } from "../api/update-product";
import { productKeys } from "../constants/product.constant";
import { toast } from "sonner";
import { CreateProductInput } from "../schemas/product.schema";

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id, payload
    }: {
      id: string,
      payload: CreateProductInput,
    }) => updateProduct(id, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: productKeys.lists(),
      });

      toast.success("Product updated");
    }
  });
}
