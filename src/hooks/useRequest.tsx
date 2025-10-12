import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import {
  applyRequest,
  declineRequest,
  getRequests,
} from "@/services/requestService";
import { toast } from "sonner";

export default function useRequest() {
  const queryClient = useQueryClient();

  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: [`requests`],
    initialPageParam: 1,
    queryFn: ({ pageParam }) => getRequests(pageParam, 10),
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });

  const requests = data?.pages.flatMap((page) => page.requests) || [];
  const hasFirstPage = data?.pages && data?.pages[0]?.requests.length > 0;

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
    requests,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    hasFirstPage,
    apply,
    isApplying,
    applyError,
    deleteRequest,
    isDeleting,
  };
}
