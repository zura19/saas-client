import { useForm } from "react-hook-form";
import FormInput from "./FormInput";
import { Form } from "./ui/form";
import FormTextarea from "./FormTextarea";
import FormButton from "./FormButton";
import type { Iplan } from "@/types/cardType";
import { createPostSchema, type createPostSchemaType } from "@/lib/zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createPost } from "@/services/postService";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

interface props {
  plan: Iplan;

  closeDialog: () => void;
}

export default function CreatePostForm({ plan, closeDialog }: props) {
  const form = useForm<createPostSchemaType>({
    resolver: zodResolver(createPostSchema),
    defaultValues: { title: "", content: "", image: "" },
  });
  const queryClient = useQueryClient();

  async function onSubmit(data: createPostSchemaType) {
    if (!data.image) {
      delete data.image;
    }
    console.log(data);
    const res = await createPost(data);

    if (res.success) {
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["user-posts"] });
      toast.success("Post created successfully.");
      closeDialog();
    } else {
      toast.error(res.message || "Something went wrong.");
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        <FormInput
          control={form.control}
          name="title"
          placeholder="Title"
          type="text"
          label="Title"
        />

        <FormTextarea
          control={form.control}
          name="content"
          placeholder="Content"
          label="Content"
        />

        {plan.toLowerCase() === "premium" && (
          <FormInput
            control={form.control}
            name="image"
            placeholder="Image"
            type="text"
            label="Image"
          />
        )}

        <FormButton
          loadingText="Submitting..."
          type="submit"
          isLoading={form.formState.isSubmitting}
        >
          Submit
        </FormButton>
      </form>
    </Form>
  );
}
