import type { INotification } from "@/types/notificationType";
import { formatPrice } from "@/utils/numberUtils";
import FormButton from "./FormButton";

interface props {
  notification: INotification;
  isPending: boolean;
  add: (data: { balance: number; notificationId: string }) => void;
}

export default function Notification({ notification, isPending, add }: props) {
  return (
    <li
      key={notification.id}
      className="flex justify-between items-center py-4 "
    >
      <p>
        <span className="">Your requst</span>{" "}
        <span className="font-bold">
          {formatPrice(notification.balanceToAdd)}{" "}
        </span>
        <span>Has been accepted!</span>
      </p>

      <div>
        <FormButton
          type="button"
          variant={"outline"}
          isLoading={isPending}
          loadingText="Recieving..."
          onClick={() =>
            add({
              balance: notification.balanceToAdd,
              notificationId: notification.id,
            })
          }
        >
          Recieve
        </FormButton>
      </div>
    </li>
  );
}
