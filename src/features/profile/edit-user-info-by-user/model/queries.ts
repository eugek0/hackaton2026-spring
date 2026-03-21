import { editUserInfoByUserMutation } from "@/entities/profile"
import { useMutation } from "@tanstack/react-query"

export const useEditUserInfoByUserMutation = () => {
  return useMutation({
    mutationFn: editUserInfoByUserMutation,
  })
}
