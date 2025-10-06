import useUser from "@/hooks/useUser";
import { Button } from "./ui/button";
import { CardFooter } from "./ui/card";
import { useNavigate } from "react-router-dom";
import type { Iplan } from "@/types/cardType";

interface props {
  plan: Iplan;
}

export default function PricingCardFooter({ plan }: props) {
  const { user } = useUser();
  const navigate = useNavigate();

  function renderText(plan: "free" | "pro" | "premium") {
    if (!user) return "Get Started";

    if (plan === "free") {
      if (user.plan.toLowerCase() === plan) return "Current Plan";
      return "Switch Plan";
    }

    if (plan === "pro") {
      if (user.plan.toLowerCase() === plan) return "Current Plan";
      return "Switch Plan";
    }

    if (plan === "premium") {
      if (user.plan.toLowerCase() === plan) return "Current Plan";
      return "Switch Plan";
    }
  }

  function handleNavigation(plan: "free" | "pro" | "premium") {
    if (!user) return navigate("/login");

    if (plan === "free") {
      if (user.plan.toLowerCase() === "free") return navigate("/pricing");
      return navigate("/pricing/free");
    }

    if (plan === "pro") {
      if (user.plan.toLowerCase() === "pro") return navigate("/pricing");
      return navigate("/pricing/pro");
    }

    if (plan === "premium") {
      if (user.plan.toLowerCase() === "premium") return navigate("/pricing");
      return navigate("/pricing/premium");
    }
  }

  return (
    <CardFooter className="mt-auto">
      {plan === "FREE" && (
        <Button
          disabled={user?.plan.toLowerCase() === "free"}
          onClick={() => handleNavigation("free")}
          variant={"outline"}
          className="w-full font-bold"
        >
          {renderText("free")}
        </Button>
      )}
      {plan === "PRO" && (
        <Button
          disabled={user?.plan.toLowerCase() === "pro"}
          onClick={() => handleNavigation("pro")}
          className="w-full font-bold"
        >
          {renderText("pro")}
        </Button>
      )}

      {plan === "PREMIUM" && (
        <Button
          disabled={user?.plan.toLowerCase() === "premium"}
          onClick={() => handleNavigation("premium")}
          className="w-full font-bold"
        >
          {renderText("premium")}
        </Button>
      )}
    </CardFooter>
  );
}
