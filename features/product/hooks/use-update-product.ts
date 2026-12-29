import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateProduct } from "../api/update-product";
import { productKeys } from "../constants/product.constant";
import { toast } from "sonner";

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id, payload
    }: {
      id: string,
      payload: {
        name: string;
        description: string;
        categoryId: string;
        unitId: string;
      }
    }) => updateProduct(id, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: productKeys.lists(),
      });

      toast.success("Product updated");
    }
  });
}
