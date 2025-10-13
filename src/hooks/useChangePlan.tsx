import { useAppDispatch, useAppSelector } from "@/store/store";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import useUser from "./useUser";
import { setBalanceAndPlan } from "@/store/reducers/userSlice";
import { changePlan as changePlanService } from "@/services/userService";
import { toast } from "sonner";

export default function useChangePlan() {
  const { plan } = useParams();
  const { user } = useUser();
  const activePlan = useAppSelector((state) =>
    state.pricing.find((c) => c.plan.toLocaleLowerCase() === plan)
  );

  const canAfford = user && activePlan && user.balance >= activePlan.price;

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { mutateAsync: changePlan, isPending } = useMutation({
    mutationFn: () =>
      changePlanService({
        price: activePlan?.price as number,
        plan: activePlan?.plan.toLocaleUpperCase() as string,
      }),

    onSuccess: (data) => {
      toast.success("Plan changed successfully.");
      dispatch(
        setBalanceAndPlan({ balance: data.user.balance, plan: data.user.plan })
      );
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return { changePlan, isPending, activePlan, user, canAfford };
}
