import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createUnit } from "../api/create-unit";
import { unitKeys } from "../constants/unit.constants";
import { toast } from "sonner";

export const useCreateUnit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUnit,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: unitKeys.lists(),
      });

      toast.success("Unit created successfully");
    },
  });
}
