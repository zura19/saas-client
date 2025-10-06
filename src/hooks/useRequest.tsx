import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  applyRequest,
  declineRequest,
  getRequests,
} from "@/services/requestService";
import { toast } from "sonner";

export default function useRequest() {
  const queryClient = useQueryClient();
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["requests"],
    queryFn: () => getRequests(),
  });

  const {
    mutateAsync: apply,
    isPending: isApplying,
    error: applyError,
  } = useMutation({
    mutationFn: (id: string) => applyRequest(id),
    onSuccess: () => {
      toast.success("Request applied successfully.");
      queryClient.invalidateQueries({ queryKey: ["requests"] });
    },
    onError: (error) => {
      toast.error(error.message || "Something went wrong.");
    },
  });

  const { mutateAsync: deleteRequest, isPending: isDeleting } = useMutation({
    mutationFn: (id: string) => declineRequest(id),
    onSuccess: () => {
      toast.success("Request Deleted successfully.");
      queryClient.invalidateQueries({ queryKey: ["requests"] });
    },
    onError: (error) => {
      toast.error(error.message || "Something went wrong.");
    },
  });

  return {
    data,
    isLoading,
    error,
    refetch,
    apply,
    isApplying,
    applyError,
    deleteRequest,
    isDeleting,
  };
}
