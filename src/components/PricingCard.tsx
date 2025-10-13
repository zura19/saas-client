import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatPrice } from "@/utils/numberUtils";
import { type Icard } from "@/types/cardType";
import PricingCardFooter from "./PricingCardFooter";
import { Badge } from "./ui/badge";
import PricingCardProsAndCons from "./PricingCardProsAndCons";

interface Props {
  card: Icard;
  size?: "sm" | "lg";
  contentClassName?: string;
}

export default function PricingCard({
  card,
  size = "sm",
  contentClassName,
}: Props) {
  const cardClass = {
    FREE: "",
    PRO: " bg-gradient-to-b  from-primary/20 to-primary/0 shadow-lg shadow-primary/30",
    PREMIUM: "",
  };

  return (
    <Card className={`${cardClass[card.plan]} `}>
      <CardHeader>
        <CardTitle className={`${size === "lg" ? "text-2xl" : "text-xl"}`}>
          {card.plan}
        </CardTitle>
        <CardDescription>{card.description}</CardDescription>
        <CardAction className="font-bold">
          {size === "sm" ? (
            formatPrice(card.price)
          ) : (
            <Badge variant="secondary" className="font-bold text-lg px-3 py-2">
              {formatPrice(card.price)}
            </Badge>
          )}
        </CardAction>
      </CardHeader>

      <CardContent className={` ${contentClassName}`}>
        <PricingCardProsAndCons pros={card.pros} cons={card.cons} size={size} />
      </CardContent>

      {size === "sm" && <PricingCardFooter plan={card.plan} />}
    </Card>
  );
}
