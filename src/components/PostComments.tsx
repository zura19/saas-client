import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import CommentList from "./CommentList";

interface props {
  postId: string;
}

export default function PostComments({ postId }: props) {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="comments">
        <AccordionTrigger className="text-md w-full cursor-pointer font-semibold">
          Comments
        </AccordionTrigger>
        <AccordionContent>
          <CommentList postId={postId} />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
