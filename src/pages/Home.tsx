import Pricing from "@/components/Pricing";
import { Button } from "@/components/ui/button";
import Wrapper from "@/components/Wrapper";
import { useRef } from "react";

export default function Home() {
  const pricingRef = useRef<HTMLDivElement>(null);

  function scrollToPlans() {
    pricingRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="">
      <div className="gradient">
        <Wrapper className=" flex flex-col items-center gap-5 text-center h-[90dvh] py-12 ">
          <h1 className="text-5xl font-extrabold">
            The
            <span className="text-primary drop-shadow-black/40 drop-shadow-md">
              {" "}
              Open Source{" "}
            </span>
            Product OS
          </h1>
          <p>A suit of tools to help you build products faster</p>
          <Button onClick={scrollToPlans} size="lg" className="font-bold ">
            Show Prices
          </Button>
        </Wrapper>
      </div>

      <Wrapper className=" py-9">
        <div ref={pricingRef} id="pricing">
          <h1 className="text-4xl font-extrabold">Pricing</h1>
          <p className="text-muted-foreground">
            You can chose a plan that fits your needs
          </p>
          <Pricing />
        </div>
      </Wrapper>
    </div>
  );
}
