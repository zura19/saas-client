import type { Ipost } from "@/types/postType";
import Post from "./Post";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const dummyPosts: Ipost[] = [
  {
    id: "1",
    title: "elit lorem ipsum dolor ",
    content:
      "lorem ipsum dolor sit amet consectetur adipiscing elit lorem ipsum dolor sit amet consectetur adipiscing elit. lorem ipsum dolor sit amet consectetur adipiscing elit",
    author: {
      id: "1",
      name: "name",
      email: "email",
      balance: 0,
      role: "USER",
      plan: "FREE",
      createdAt: new Date() + "",
      updatedAt: new Date() + "",
    },
    bookmarkedBy: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  },

  {
    id: "2",
    title: "elit lorem ipsum dolor content afas",
    content:
      "content afas lorem ipsum dolor sit amet consectetur adipiscing elit lorem ipsum dolor sit amet consectetur adipiscing elit. lorem ipsum dolor sit amet consectetur adipiscing elit loe",
    author: {
      id: "1",
      name: "name",
      email: "email",
      balance: 0,
      role: "USER",
      plan: "FREE",
      createdAt: new Date() + "",
      updatedAt: new Date() + "",
    },
    bookmarkedBy: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export default function NoMorePosts() {
  return (
    <div className="relative">
      <div className="absolute w-full flex flex-col gap-2 items-center top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center">
        <h1 className="text-2xl font-bold">No more posts</h1>
        <p className="text-muted-foreground">
          You've reached the end. Upgrade your plan to get more
        </p>
        <Button className="font-bold" asChild>
          <Link to={"/pricing"}>Upgrade</Link>
        </Button>
      </div>
      <div className="blur-sm pointer-events-none space-y-5">
        {dummyPosts.map((p, index) => (
          <Post
            tag={["WeDontNeedTag"]}
            post={p}
            user={dummyPosts[0].author}
            key={index}
          />
        ))}
      </div>
    </div>
  );
}
