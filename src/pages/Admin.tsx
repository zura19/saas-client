import { EmptyComponent } from "@/components/Empty";
import LoadMore from "@/components/LoadMore";
import Request from "@/components/Request";
import { NotificationRequestSkeleton } from "@/components/skeletons/NotificationRequestSkeleton";
import Wrapper from "@/components/Wrapper";
import useRequest from "@/hooks/useRequest";
import { Send } from "lucide-react";

export default function Admin() {
  const {
    requests,
    isLoading,
    error,
    hasFirstPage,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    apply,
    isApplying,
    deleteRequest,
    isDeleting,
  } = useRequest();

  if (!isLoading && !hasFirstPage) {
    return (
      <EmptyComponent title="No requests" description="No requests found">
        <Send />
      </EmptyComponent>
    );
  }

  return (
    <Wrapper className=" py-9">
      <div>
        <h1 className="text-2xl font-bold">Requests</h1>

        {isLoading && <NotificationRequestSkeleton length={7} />}
        {error && <p>{error.message}</p>}
        {requests && (
          <ul className="divide-y">
            {requests.map((request) => (
              <Request
                key={request.id}
                request={request}
                apply={apply}
                isApplying={isApplying}
                deleteRequest={deleteRequest}
                isDeleting={isDeleting}
              />
            ))}
          </ul>
        )}

        <LoadMore
          hasNextPage={hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
          fetchNextPage={fetchNextPage}
        >
          Load More
        </LoadMore>
      </div>
    </Wrapper>
  );
}
