import useUser from "@/hooks/useUser";
import { getPosts } from "@/services/postService";
import { useQuery } from "@tanstack/react-query";
import Post from "./Post";
import type { Iuser } from "@/types/userType";
import { PostSkeleton } from "./skeletons/PostSkeleton";
import NoMorePosts from "./NoMorePosts";
import { EmptyComponent } from "./Empty";
import { BookAIcon } from "lucide-react";

interface props {
  logged?: boolean;
  bookmarks?: boolean;
  tag?: string[];
}

export default function PostList({
  logged = false,
  bookmarks = false,
  tag = ["posts"],
}: props) {
  const { user } = useUser();
  const query = `logged=${logged}&bookmarks=${bookmarks}`;
  const { data, isLoading, error } = useQuery({
    queryKey: tag,
    queryFn: () => getPosts(query),
    staleTime: 60 * 1000, // 1 minute
  });
  const emptyPosts = !isLoading && data?.posts.length === 0;
  const renderUpgradePlan =
    !isLoading &&
    data?.posts &&
    user?.plan !== "PREMIUM" &&
    !logged &&
    !bookmarks &&
    data?.posts?.length > 3;

  if (emptyPosts)
    return (
      <EmptyComponent title="No posts" description="No posts found">
        <BookAIcon />
      </EmptyComponent>
    );

  return (
    <div>
      {isLoading && <PostSkeleton />}
      {error && <p>{error.message}</p>}
      <ul className="space-y-8">
        {data?.posts.map((post) => (
          <Post key={post.id} user={user as Iuser} post={post} tag={tag} />
        ))}

        {renderUpgradePlan && <NoMorePosts />}
      </ul>
    </div>
  );
}
