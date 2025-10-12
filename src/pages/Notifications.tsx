import { EmptyComponent } from "@/components/Empty";
import Notification from "@/components/Notification";
import { NotificationRequestSkeleton } from "@/components/skeletons/NotificationRequestSkeleton";
import Wrapper from "@/components/Wrapper";
import useNotification from "@/hooks/useNotification";
import { BellIcon } from "lucide-react";

export default function Notifications() {
  const { notifications, isLoading, error, add, isPending } = useNotification();

  const rednerEmpty = !isLoading && notifications?.notifications.length === 0;

  if (rednerEmpty) {
    return (
      <EmptyComponent
        title="No notifications"
        description="You're all caught up. New notifications will appear here."
      >
        <BellIcon />
      </EmptyComponent>
    );
  }

  return (
    <Wrapper className="py-9">
      <h1 className="text-2xl font-bold">Notifications</h1>
      <p className="text-muted-foreground text-sm">
        Click Recieve to accept the request
      </p>
      {isLoading && <NotificationRequestSkeleton length={7} />}
      {error && <p>{error.message}</p>}
      {notifications?.notifications.length === 0 && <p>No notifications</p>}
      {notifications && (
        <ul className="divide-y">
          {notifications.notifications.map((notification) => (
            <Notification
              key={notification.id}
              notification={notification}
              isPending={isPending}
              add={add}
            />
          ))}
        </ul>
      )}
    </Wrapper>
  );
}
