import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useLogout from "@/hooks/useLogout";
import useUser from "@/hooks/useUser";
import { formatPrice } from "@/utils/numberUtils";
import { Link } from "react-router-dom";
import UserAvatar from "./UserAvatar";
import RequestBalanceDialog from "./RequestBalanceDialog";

export default function UserDropDown() {
  const { user } = useUser();
  const { handleLogout, isLoading } = useLogout();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="cursor-pointer rounded-full">
        <UserAvatar />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="mx-2 md:w-full">
        <DropdownMenuLabel className="flex flex-col">
          <span>{formatPrice(user?.balance || 0)}</span>
          <RequestBalanceDialog />
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/profile">Profile</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/profile/notifications">Notifications</Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link to="/profile/posts">Posts</Link>
        </DropdownMenuItem>

        {(user?.plan === "PRO" || user?.plan === "PREMIUM") && (
          <DropdownMenuItem asChild>
            <Link to="/profile/bookmarks">Bookmarks</Link>
          </DropdownMenuItem>
        )}

        {user?.role === "ADMIN" && (
          <DropdownMenuItem asChild>
            <Link to="/admin">Admin</Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled={isLoading} onClick={() => handleLogout()}>
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
