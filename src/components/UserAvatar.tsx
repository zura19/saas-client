import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import useUser from "@/hooks/useUser";

interface props {
  className?: string;
  fallbackClassName?: string;
}

export default function UserAvatar({ className, fallbackClassName }: props) {
  const { user } = useUser();
  return (
    <Avatar className={`bg-white ${className}`}>
      <AvatarImage src={"/placeholder.svg"} alt={user?.name} />
      <AvatarFallback className={`text-lg font-medium ${fallbackClassName}`}>
        {user?.name.charAt(0).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  );
}
