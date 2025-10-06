import { Skeleton } from "@/components/ui/skeleton";

interface props {
  length?: number;
}

export function PostSkeleton({ length = 4 }: props) {
  return (
    <div className=" space-y-4">
      {Array.from({ length }).map((_, index) => (
        <Skeleton key={index} className="h-52 w-full  rounded-none" />
      ))}
    </div>
  );
}
