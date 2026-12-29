import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateCategory } from "../api/update-category";
import { categoryKeys } from "../constants/category.constants";
import { toast } from "sonner";

export const useUpdateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id, payload
    }: {
      id: string,
      payload: {
        name: string;
        description: string;
      }
    }) => updateCategory(id, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: categoryKeys.lists(),
      });

      toast.success("Category updated");
    }
  });
}
