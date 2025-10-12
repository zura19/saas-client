import type { Irequest } from "@/types/requestType";
import { formatPrice } from "@/utils/numberUtils";
import FormButton from "./FormButton";

interface props {
  request: Irequest;
  apply: (id: string) => void;
  isApplying: boolean;
  deleteRequest: (id: string) => void;
  isDeleting: boolean;
}

export default function Request({
  request,
  apply,
  isApplying,
  deleteRequest,
  isDeleting,
}: props) {
  return (
    <li
      key={request.id}
      className="justify-between items-center py-4 gap-5 sm:flex sm:gap-0 "
    >
      <p>
        <span className="font-bold">{request.user.name}</span>{" "}
        <span className="text-muted-foreground">({request.user.email})</span>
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
  );
}
