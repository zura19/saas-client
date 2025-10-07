import { EmptyComponent } from "@/components/Empty";
import FormButton from "@/components/FormButton";
import { NotificationRequestSkeleton } from "@/components/skeletons/NotificationRequestSkeleton";
import Wrapper from "@/components/Wrapper";
import useRequest from "@/hooks/useRequest";
import { formatPrice } from "@/utils/numberUtils";
import { Send } from "lucide-react";

export default function Admin() {
  const {
    isLoading,
    error,
    data,
    apply,
    isApplying,
    deleteRequest,
    isDeleting,
  } = useRequest();

  const renderEmpty =
    !isLoading && data?.requests && data?.requests?.length === 0;

  if (renderEmpty) {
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
        {data && (
          <ul className="divide-y">
            {data.requests.map((request) => (
              <li
                key={request.id}
                className="justify-between items-center py-4 gap-5 sm:flex sm:gap-0 "
              >
                <p>
                  <span className="font-bold">{request.user.name}</span>{" "}
                  <span className="text-muted-foreground">
                    ({request.user.email})
                  </span>
                  <span> requested {formatPrice(request.balance)}</span>
                </p>
                {request.applied && <p>Accepted</p>}
                {!request.applied && (
                  <div className=" flex gap-2">
                    <FormButton
                      type="button"
                      variant={"outline"}
                      isLoading={isApplying}
                      loadingText="Applying..."
                      onClick={() => apply(request.id)}
                    >
                      Accept
                    </FormButton>
                    <FormButton
                      type="button"
                      isLoading={isDeleting}
                      loadingText="Deleting..."
                      variant={"destructive"}
                      onClick={() => deleteRequest(request.id)}
                    >
                      Decline
                    </FormButton>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Wrapper>
  );
}
