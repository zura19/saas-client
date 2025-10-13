import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import UserAvatar from "./UserAvatar";
import useUser from "@/hooks/useUser";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import RequestBalanceForm from "./RequestBalanceForm";
import { useState } from "react";

interface props {
  children?: React.ReactNode;
}

export default function RequestBalanceDialog({ children }: props) {
  const { user } = useUser();
  const [open, setOpen] = useState(false);
  function closeDialog() {
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="text-start max-w-full cursor-pointer" asChild>
        {children || (
          <Button size={"sm"} className="h-4.5 w-full text-xs rounded-full">
            Request
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Request Balance</DialogTitle>
          <DialogDescription className="text-xs">
            Please enter the amount you would like to request. Admin will review
            your request and if approved, you will get a notification.
          </DialogDescription>
          <div className="flex items-center justify-between border-b py-1">
            <Link to={`/profile`} className="flex items-center gap-2">
              <UserAvatar fallbackClassName="text-sm" />
              <p className="text-sm font-semibold">{user?.name}</p>
            </Link>
            <p className="text-xs text-muted-foreground"> {user?.plan}</p>
          </div>
        </DialogHeader>

        <RequestBalanceForm closeDialog={closeDialog} />
      </DialogContent>
    </Dialog>
  );
}
