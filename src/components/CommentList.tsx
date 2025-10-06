import { useQuery } from "@tanstack/react-query";
import Comment from "./Comment";
import { getComments } from "@/services/commentService";
import { Spinner } from "./ui/spinner";

interface props {
  postId: string;
}

export default function CommentList({ postId }: props) {
  const { data, isLoading, error } = useQuery({
    queryKey: [`comments-${postId}`],
    queryFn: () => getComments(postId),
  });

  if (data?.comments.length === 0)
    return <p className="text-center">No comments yet</p>;

  return (
    <ul className=" space-y-3">
      {isLoading && (
        <Spinner className="flex items-center justify-center size-7 w-full" />
      )}

      {error && <p>{error.message}</p>}

      {data?.comments.map((c) => (
        <li key={c.id} className="border p-4">
          <Comment postId={postId} tag={[`comments-${postId}`]} comment={c} />
        </li>
      ))}
    </ul>
  );
}
