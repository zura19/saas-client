import type { Ipost } from "@/types/postType";
import type { Iuser } from "@/types/userType";
import { timeAgo } from "@/utils/timeUtils";
import PostComments from "./PostComments";
import CreateCommentForm from "./CreateCommentForm";
import Bookmark from "./Bookmark";
import DeletePost from "./DeletePost";

interface props {
  post: Ipost;
  user: Iuser;
  tag: string[];
}

export default function Post({ post, user, tag }: props) {
  const renderBookmark = user.plan === "PRO" || user.plan === "PREMIUM";
  const deletePost = user.id === post.author.id;

  return (
    <li key={post.id} className="border p-4 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-bold">{post.author.name}</p>
          <p className="text-muted-foreground text-xs">
            {timeAgo(post.createdAt)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {renderBookmark && (
            <Bookmark
              tag={tag}
              bookmarkedBy={post.bookmarkedBy}
              postId={post.id}
              userId={user.id}
            />
          )}
          {deletePost && <DeletePost tag={tag} postId={post.id} />}
        </div>
      </div>
      <div className="space-y-2">
        <h2 className="font-bold text-lg">{post.title}</h2>
        <p className="">{post.content}</p>
        {post.image && (
          <div className="relative max-h-[600px] aspect-video w-full">
            <img
              src={post.image}
              className="h-full w-full object-cover"
              alt="image"
            />
          </div>
        )}
      </div>
      <PostComments postId={post.id} />
      <CreateCommentForm postId={post.id} />
    </li>
  );
}
