import { Skeleton } from "@/components/ui/skeleton";

interface props {
  length?: number;
}

export function NotificationRequestSkeleton({ length = 7 }: props) {
  return (
    <div className=" space-y-4">
      {Array.from({ length }).map((_, index) => (
        <Skeleton key={index} className="h-12 w-full  rounded-none" />
      ))}
    </div>
  );
}
