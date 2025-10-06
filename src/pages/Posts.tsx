import PostList from "@/components/PostList";
import Wrapper from "@/components/Wrapper";

export default function Posts() {
  return (
    <Wrapper className=" py-9 space-y-6">
      <h1 className="text-2xl font-bold">Posts</h1>

      <PostList />
    </Wrapper>
  );
}
