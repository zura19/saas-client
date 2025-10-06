import { Trash } from "lucide-react";
import { Button } from "./ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deletePost } from "@/services/postService";

interface props {
  postId: string;
  tag: string[];
}

export default function DeletePost({ postId, tag }: props) {
  const queryClien = useQueryClient();

  const { mutateAsync: deletePostFn, isPending } = useMutation({
    mutationFn: () => deletePost(postId),
    onSuccess: () => {
      toast.success("Post deleted successfully.");
      queryClien.invalidateQueries({ queryKey: tag });
    },
    onError: (error) => {
      toast.error(error.message || "Something went wrong.");
    },
  });

  return (
    <Button
      disabled={isPending}
      onClick={() => deletePostFn()}
      variant="ghost"
      className="rounded-full"
      size="icon"
    >
      <Trash className="size-5" />
    </Button>
  );
}
