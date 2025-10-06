import UserAvatar from "@/components/UserAvatar";
import Wrapper from "@/components/Wrapper";
import useUser from "@/hooks/useUser";

export default function Profile() {
  const { user } = useUser();
  return (
    <Wrapper className="py-6">
      <div className="w-full flex items-center gap-4">
        <UserAvatar className="size-16 sm:size-30 border" />
        <div>
          <p className="font-bold sm:text-2xl">{user?.name}</p>
          <p className="text-sm sm:text-md">{user?.email}</p>
          <p className="text-sm sm:text-md">
            <span className="font-bold">{user?.plan.toLocaleLowerCase()}</span>{" "}
            plan
          </p>
        </div>
      </div>
    </Wrapper>
  );
}
