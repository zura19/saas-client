import FormButton from "@/components/FormButton";
import Wrapper from "@/components/Wrapper";
import useChangePlan from "@/hooks/useChangePlan";
import { formatPrice } from "@/utils/numberUtils";
import { Navigate, useParams } from "react-router-dom";

const plans = ["free", "pro", "premium"];

export default function ChangePlan() {
  const { plan } = useParams();
  const { user, changePlan, isPending, pricing } = useChangePlan();

  if (!plans.includes(plan as string)) return <Navigate to="/pricing" />;

  if (user?.plan.toLowerCase() === plan)
    return (
      <Wrapper className=" py-9">
        <h1>You are already on this plan</h1>
      </Wrapper>
    );

  return (
    <Wrapper className=" py-9">
      <div>
        <h1 className="text-2xl font-bold">Switch to {plan} plan</h1>
        <p>{pricing?.description}</p>
        <p className="font-bold"> {formatPrice(pricing?.price as number)} </p>
      </div>

      <FormButton
        type="button"
        onClick={() => changePlan()}
        isLoading={isPending}
        loadingText="Switching..."
      >
        Swith Plan
      </FormButton>
    </Wrapper>
  );
}
