import PostList from "@/components/PostList";
import Wrapper from "@/components/Wrapper";

export default function Bookmarks() {
  return (
    <Wrapper className=" py-9">
      <PostList bookmarks={true} tag={["posts", "user-bookmarks"]} />
    </Wrapper>
  );
}
