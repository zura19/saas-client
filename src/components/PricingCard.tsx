import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  // CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatPrice } from "@/utils/numberUtils";
import { type Icard } from "@/types/cardType";
import { Check, X } from "lucide-react";
// import { Button } from "./ui/button";
// import { Link } from "react-router-dom";
import PricingCardFooter from "./PricingCardFooter";

interface Props {
  card: Icard;
}

export default function PricingCard({ card }: Props) {
  const cardClass = {
    FREE: "",
    PRO: "",
    PREMIUM:
      " bg-gradient-to-b  from-primary/20 to-primary/0 shadow-lg shadow-primary/30",
  };

  return (
    <Card className={`${cardClass[card.plan]} `}>
      <CardHeader>
        <CardTitle className="text-xl">
          {card.plan.replace(
            card.plan.at(0) as string,
            card.plan.at(0)?.toUpperCase() as string
          )}
        </CardTitle>
        <CardDescription>{card.description}</CardDescription>
        <CardAction className="font-bold">{formatPrice(card.price)}</CardAction>
      </CardHeader>
      <CardContent>
        {card.pros.map((pro, index) => (
          <p className="flex items-center gap-2" key={index}>
            <Check className="size-4" />
            <span>{pro}</span>
          </p>
        ))}

        {card.cons.length > 0 && (
          <>
            {card.cons.map((con, index) => (
              <p key={index} className="flex items-center gap-2">
                <X className="size-4" />
                <s>{con}</s>
              </p>
            ))}
          </>
        )}
      </CardContent>

      <PricingCardFooter plan={card.plan} />
    </Card>
  );
}
