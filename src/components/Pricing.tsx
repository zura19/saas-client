// import type { Icard } from "@/types/cardType";
import PricingCard from "./PricingCard";
import { useAppSelector } from "@/store/store";

export default function Pricing() {
  const pricing = useAppSelector((state) => state.pricing);
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-12 mt-6">
      {pricing.map((c) => (
        <PricingCard card={c} key={c.id} />
      ))}
    </div>
  );
}
