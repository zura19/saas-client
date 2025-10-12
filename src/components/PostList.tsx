import useUser from "@/hooks/useUser";
import Post from "./Post";
import type { Iuser } from "@/types/userType";
import { PostSkeleton } from "./skeletons/PostSkeleton";
import NoMorePosts from "./NoMorePosts";
import { EmptyComponent } from "./Empty";
import { BookAIcon } from "lucide-react";
import useInfinitePosts from "@/hooks/useInfinitePosts";
import LoadMore from "./LoadMore";

interface props {
  type?: "logged" | "bookmarks";
  tag?: string[];
}

export default function PostList({ type, tag = ["posts"] }: props) {
  const { user } = useUser();
  const query = type ? `type=${type}` : "";
  const {
    empty,
    renderUpgradePlan,
    posts,
    isLoading,
    error,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
  } = useInfinitePosts(type, tag, query);

  if (empty)
    return (
      <EmptyComponent title="No posts" description="No posts found">
        <BookAIcon />
      </EmptyComponent>
    );

  console.log(posts);
  return (
    <div>
      {isLoading && <PostSkeleton />}
      {error && <p>{error.message}</p>}
      <ul className="space-y-8">
        {posts?.map((post) => (
          <Post key={post.id} user={user as Iuser} post={post} tag={tag} />
        ))}

        <LoadMore
          hasNextPage={hasNextPage}
          fetchNextPage={fetchNextPage}
          isFetchingNextPage={isFetchingNextPage}
        >
          Load More
        </LoadMore>
        {renderUpgradePlan && <NoMorePosts />}
      </ul>
    </div>
  );
}
