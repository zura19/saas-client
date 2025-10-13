import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import CreatePostForm from "./CreatePostForm";
import UserAvatar from "./UserAvatar";
import useUser from "@/hooks/useUser";
import { Link } from "react-router-dom";
import type { Iplan } from "@/types/cardType";
import { useState } from "react";

export default function CreatePostDialog() {
  const { user } = useUser();
  const [open, setOpen] = useState(false);
  function closeDialog() {
    setOpen(false);
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="cursor-pointer">Create</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Post</DialogTitle>
          <DialogDescription></DialogDescription>
          <div className="flex items-center justify-between border-b py-1">
            <Link to={`/profile`} className="flex items-center gap-2">
              <UserAvatar fallbackClassName="text-sm" />
              <p className="text-sm font-semibold">{user?.name}</p>
            </Link>
            <p className="text-xs text-muted-foreground"> {user?.plan}</p>
          </div>
        </DialogHeader>

        <CreatePostForm closeDialog={closeDialog} plan={user?.plan as Iplan} />
      </DialogContent>
    </Dialog>
  );
}
