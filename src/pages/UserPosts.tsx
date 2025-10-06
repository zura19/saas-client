import PostList from "@/components/PostList";
import Wrapper from "@/components/Wrapper";

export default function UserPosts() {
  return (
    <Wrapper className=" py-9">
      <PostList logged={true} tag={["user-posts", "user-bookmarks"]} />
    </Wrapper>
  );
}
