import { editAvatarMethod } from "@/entities/profile";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useEditAvatarMutation = () => {
  const query = useQueryClient();

  return useMutation({
    mutationFn: editAvatarMethod,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["profile"] });
    },
  });
};
