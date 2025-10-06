import type { Icomment } from "@/types/commentType";
import { timeAgo } from "@/utils/timeUtils";
import DeleteComment from "./DeleteComment";
import useUser from "@/hooks/useUser";

interface props {
  comment: Icomment;
  postId: string;
  tag: string[];
}

export default function Comment({ comment, postId, tag }: props) {
  const { user } = useUser();
  return (
    <div className="flex items-start gap-6">
      <div className="flex items-center gap-2 ">
        <p className="font-bold">{comment.author.name}</p>
        <p className="text-muted-foreground text-xs">
          {timeAgo(comment.createdAt)}
        </p>
      </div>

      <div className="flex-1 word-break w-[80%]">
        <p className="word-break">{comment.content}</p>
      </div>
      {comment.author.id === user?.id && (
        <DeleteComment commentId={comment.id} postId={postId} tag={tag} />
      )}
    </div>
  );
}
