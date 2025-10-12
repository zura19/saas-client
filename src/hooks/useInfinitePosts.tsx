import { getPosts } from "@/services/postService";
import { useInfiniteQuery } from "@tanstack/react-query";
import useUser from "./useUser";

export default function useInfinitePosts(
  type: "logged" | "bookmarks" | undefined,
  tag: string[],
  q: string
) {
  const { user } = useUser();

  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: [...tag, user?.id],
    initialPageParam: 1,
    queryFn: ({ pageParam }) => getPosts(`${q}&page=${pageParam}`),
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });

  const empty = !isLoading && data?.pages[0].posts.length === 0;

  const renderUpgradePlan =
    !isLoading &&
    data?.pages &&
    user?.plan !== "PREMIUM" &&
    !type &&
    !hasNextPage &&
    data?.pages[0].posts.length > 3;

  const posts = data?.pages.flatMap((page) => page.posts);

  return {
    empty,
    renderUpgradePlan,
    posts,
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  };
}
