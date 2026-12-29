import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteCategory } from "../api/delete-category";
import { categoryKeys } from "../constants/category.constants";
import { toast } from "sonner";

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: categoryKeys.lists(),
      });

      toast.success("Category deleted");
    }
  });
}
