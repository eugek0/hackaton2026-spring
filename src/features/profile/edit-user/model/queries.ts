import { editUserMethod } from "@/entities/profile";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useEditUserMutation = () => {
  const query = useQueryClient();

  return useMutation({
    mutationFn: editUserMethod,
    onSuccess: () => {
      query.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });
};
