import FormButton from "@/components/FormButton";
import Wrapper from "@/components/Wrapper";
import useChangePlan from "@/hooks/useChangePlan";
import { formatPrice } from "@/utils/numberUtils";
import { Navigate, useParams } from "react-router-dom";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import UserBalance from "@/components/UserBalance";
import PricingCard from "@/components/PricingCard";

const plans = ["free", "pro", "premium"];

export default function ChangePlan() {
  const { plan } = useParams();
  const { user, changePlan, isPending, activePlan, canAfford } =
    useChangePlan();

  if (!plans.includes(plan as string) || !activePlan || !user)
    return <Navigate to="/pricing" />;

  if (user?.plan.toLowerCase() === plan)
    return (
      <Wrapper className=" py-9">
        <h1>You are already on this plan</h1>
      </Wrapper>
    );

  return (
    <Wrapper className=" py-9 space-y-6">
      <PricingCard contentClassName="space-y-6" card={activePlan} size="lg" />

      <Card>
        <CardHeader>
          <CardTitle>Your Balance</CardTitle>
          <CardDescription>
            Check if you have sufficient balance to purchase this plan
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <UserBalance balance={user?.balance} />

          {!canAfford && (
            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">
              <p className="text-sm text-destructive">
                Insufficient balance. You need{" "}
                {formatPrice(activePlan?.price - user?.balance)} more to
                purchase this plan.
              </p>
            </div>
          )}

          <FormButton
            type="button"
            onClick={() => changePlan()}
            isLoading={isPending}
            loadingText="Purchaseing..."
            className="w-full font-bold"
            size="lg"
            disabled={!canAfford}
          >
            {canAfford
              ? `Purchase for ${formatPrice(activePlan?.price as number)}`
              : "Insufficient Balance"}
          </FormButton>
        </CardContent>
      </Card>
    </Wrapper>
  );
}
