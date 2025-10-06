import { Trash } from "lucide-react";
import { Button } from "./ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteComment } from "@/services/commentService";

interface props {
  postId: string;
  commentId: string;
  tag: string[];
}

export default function DeleteComment({ postId, commentId, tag }: props) {
  const queryClien = useQueryClient();

  const { mutateAsync: deleteCommentFn, isPending } = useMutation({
    mutationFn: () => deleteComment(postId, commentId),
    onSuccess: () => {
      toast.success("Comment deleted successfully.");
      queryClien.invalidateQueries({ queryKey: tag });
    },
    onError: (error) => {
      toast.error(error.message || "Something went wrong.");
    },
  });

  return (
    <Button
      disabled={isPending}
      onClick={() => deleteCommentFn()}
      variant="ghost"
      className=" rounded-full"
      size="icon"
    >
      <Trash className="size-5" />
    </Button>
  );
}
