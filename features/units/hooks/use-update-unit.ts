import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateUnit } from "../api/update-unit";
import { unitKeys } from "../constants/unit.constants";
import { toast } from "sonner";

export const useUpdateUnit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id, payload
    }: {
      id: string,
      payload: {
        name: string;
        abbreviation: string;
      };
    }) => updateUnit(id, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: unitKeys.lists(),
      });

      toast.success("Unit updated successfully");
    }
  })
}
