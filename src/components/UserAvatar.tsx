import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import useUser from "@/hooks/useUser";

interface props {
  className?: string;
}

export default function UserAvatar({ className }: props) {
  const { user } = useUser();
  return (
    <Avatar className={`bg-white p-0.5 ${className}`}>
      <AvatarImage
        src="https://upload.wikimedia.org/wikipedia/commons/9/99/Sample_User_Icon.png"
        alt={user?.name + " profile image"}
      ></AvatarImage>
      <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
    </Avatar>
  );
}
