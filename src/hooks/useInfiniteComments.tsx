import { getComments } from "@/services/commentService";
import { useInfiniteQuery } from "@tanstack/react-query";

export default function useInfiniteComments(postId: string) {
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: [`comments-${postId}`],
    initialPageParam: 1,
    queryFn: ({ pageParam }) => getComments(postId, pageParam, 5),
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });

  const comments = data?.pages.flatMap((page) => page.comments) || [];
  const hasFirstPage = data?.pages && data?.pages[0]?.comments.length > 0;

  return {
    comments,
    hasFirstPage,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  };
}
