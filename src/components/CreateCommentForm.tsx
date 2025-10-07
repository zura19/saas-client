import useUser from "@/hooks/useUser";
import { Form } from "./ui/form";
import { useForm } from "react-hook-form";
import { createCommentSchema, type createCommentSchemaType } from "@/lib/zod";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "./FormInput";
import FormButton from "./FormButton";
import FormTextarea from "./FormTextarea";
import { Send } from "lucide-react";
import { createComment } from "@/services/commentService";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

interface props {
  postId: string;
}

export default function CreateCommentForm({ postId }: props) {
  const { user } = useUser();
  const form = useForm<createCommentSchemaType>({
    resolver: zodResolver(createCommentSchema),
    defaultValues: { content: "", postId },
  });
  const queryClient = useQueryClient();

  async function onSubmit(data: createCommentSchemaType) {
    const res = await createComment(data);

    if (res.success) {
      form.reset();
      toast.success("Comment created successfully.");
      queryClient.invalidateQueries({ queryKey: [`comments-${postId}`] });
    } else {
      toast.error(res.message || "Something went wrong.");
    }
  }

  if (!user || user?.plan !== "PREMIUM") return null;

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-[1fr_auto] gap-0  w-full
        "
      >
        <div className="p-0">
          <FormTextarea
            control={form.control}
            name="content"
            placeholder="Write a comment..."
            label=""
            textareaClassName="h-10 rounded-r-none focus-visible:ring-0"
            itemClassName=" space-y-0 gap-0 p-0"
          />

          <FormInput
            inputClassName=" hidden"
            control={form.control}
            name="postId"
            placeholder="Comment"
            type="hidden"
            label=""
          />
        </div>
        <FormButton
          type="submit"
          className=" rounded-l-none h-10"
          loadingText="Sending..."
          isLoading={form.formState.isSubmitting}
        >
          <Send className="" />
        </FormButton>
      </form>
    </Form>
  );
}
