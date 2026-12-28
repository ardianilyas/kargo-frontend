import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createCategory } from "../api/create-category"
import { categoryKeys } from "../constants/category.constants";
import { toast } from "sonner";

export const useCreateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCategory,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: categoryKeys.lists()
      });
      toast.success("Category created");
    }
  });
}
