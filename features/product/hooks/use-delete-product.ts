import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteProduct } from "../api/delete-product";
import { productKeys } from "../constants/product.constant";
import { toast } from "sonner";

export const useDeleteProduct = () => {
  const queryCLient = useQueryClient();

  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: async () => {
      await queryCLient.invalidateQueries({
        queryKey: productKeys.lists(),
      });

      toast.success("Product deleted");
    }
  });
}
