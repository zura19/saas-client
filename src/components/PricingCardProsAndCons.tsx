import { Check, X } from "lucide-react";
import { Separator } from "./ui/separator";

interface props {
  pros: string[];
  cons: string[] | [];
  size: "sm" | "lg";
}
export default function PricingCardProsAndCons({ pros, cons, size }: props) {
  if (size === "sm")
    return (
      <ul>
        {pros.map((pro, index) => (
          <li className="flex items-center gap-2" key={index}>
            <Check className="size-4" />
            <span>{pro}</span>
          </li>
        ))}

        {cons.length > 0 && (
          <>
            {cons.map((con, index) => (
              <li key={index} className="flex items-center gap-2">
                <X className="size-4" />
                <s>{con}</s>
              </li>
            ))}
          </>
        )}
      </ul>
    );

  return (
    <>
      <div className="space-y-3">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Check className="h-5 w-5 text-green-600" />
          What's Included
        </h3>
        <ul className="space-y-2">
          {pros.map((pro, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-muted-foreground">{pro}</span>
            </li>
          ))}
        </ul>
      </div>

      {cons.length !== 0 && (
        <>
          <Separator />
          <div className="space-y-3">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <X className="h-5 w-5 text-red-600" />
              Limitations
            </h3>
            <ul className="space-y-2">
              {cons.map((con, index) => (
                <li key={index} className="flex items-start gap-3">
                  <X className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </>
  );
}
