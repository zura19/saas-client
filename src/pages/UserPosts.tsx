import PostList from "@/components/PostList";
import Wrapper from "@/components/Wrapper";

export default function UserPosts() {
  return (
    <Wrapper className=" py-9">
      <h1 className="text-2xl font-bold mb-5">User Posts</h1>
      <PostList logged={true} tag={["user-posts", "user-bookmarks"]} />
    </Wrapper>
  );
}
