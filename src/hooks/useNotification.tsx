import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getNotifications } from "@/services/notificationService";
import { useAppDispatch } from "@/store/store";
import { addBalance } from "@/services/userService";
import { toast } from "sonner";
import { setBalanceAndPlan } from "@/store/reducers/userSlice";

export default function useNotification() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  const {
    data: notifications,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["notifications"],
    queryFn: () => getNotifications(),
  });

  const { mutateAsync: add, isPending } = useMutation({
    mutationFn: (body: { balance: number; notificationId: string }) =>
      addBalance({
        balance: body.balance,
        notificationId: body.notificationId,
      }),
    onSuccess: (data) => {
      toast.success("Balance added successfully.");
      dispatch(
        setBalanceAndPlan({ balance: data.user.balance, plan: data.user.plan })
      );
      localStorage.setItem("user", JSON.stringify(data.user));

      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
    onError: (error) => {
      toast.error(error.message || "Something went wrong.");
    },
  });

  return { notifications, isLoading, error, add, isPending };
}
