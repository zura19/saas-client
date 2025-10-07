import Comment from "./Comment";
import { Spinner } from "./ui/spinner";
import useInfiniteComments from "@/hooks/useInfiniteComments";
import LoadMore from "./LoadMore";

interface props {
  postId: string;
}

export default function CommentList({ postId }: props) {
  const {
    comments,
    hasFirstPage,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    isLoading,
    error,
  } = useInfiniteComments(postId);

  if (!hasFirstPage) return <p className="text-center">No comments yet</p>;

  return (
    <ul className=" space-y-3">
      {isLoading && (
        <Spinner className="flex items-center justify-center size-7 w-full" />
      )}
      {error && <p>{error.message}</p>}

      {comments.map((c) => (
        <li key={c.id} className="border p-4">
          <Comment postId={postId} tag={[`comments-${postId}`]} comment={c} />
        </li>
      ))}

      <LoadMore
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        fetchNextPage={fetchNextPage}
      >
        Load more
      </LoadMore>
    </ul>
  );
}
