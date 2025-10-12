import PostList from "@/components/PostList";
import Wrapper from "@/components/Wrapper";

export default function Bookmarks() {
  return (
    <Wrapper className=" py-9">
      <h1 className="text-2xl font-bold mb-5">Bookmarks</h1>
      <PostList type="bookmarks" tag={["posts", "user-bookmarks"]} />
    </Wrapper>
  );
}
