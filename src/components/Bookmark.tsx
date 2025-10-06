import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Bookmark as BookmarkIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { bookmarkPost } from "@/services/userService";
interface Props {
  bookmarkedBy?: { id: string }[];
  userId: string;
  postId: string;
  tag: string[];
}

export default function Bookmark({ bookmarkedBy, userId, postId, tag }: Props) {
  const isBookmarked = bookmarkedBy?.some((user) => user.id === userId);
  const queryClient = useQueryClient();

  const { mutateAsync: bookmarkFn, isPending } = useMutation({
    mutationFn: () => bookmarkPost(postId),
    onSuccess: (data) => {
      console.log(data);
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: tag });
    },
    onError: (error) => {
      toast.error(error.message || "Something went wrong.");
    },
  });

  return (
    <Button
      variant={"ghost"}
      size={"icon"}
      onClick={() => bookmarkFn()}
      disabled={isPending}
      className=" rounded-full transition-all duration-300"
    >
      <BookmarkIcon
        className={`size-5 ${
          isBookmarked ? "fill-black" : "fill-white"
        } cursor-pointer tranition-all duration-300`}
      />
    </Button>
  );
}
