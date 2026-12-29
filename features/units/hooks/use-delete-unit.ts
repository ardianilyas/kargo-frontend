import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteUnit } from "../api/delete-unit";
import { unitKeys } from "../constants/unit.constants";
import { toast } from "sonner";

export const useDeleteUnit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUnit,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: unitKeys.lists(),
      });

      toast.success("Unit deleted successfully");
    },
  });
}
