import Pricing from "@/components/Pricing";
import { Button } from "@/components/ui/button";
import Wrapper from "@/components/Wrapper";
import useUser from "@/hooks/useUser";
import { useRef } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const { user } = useUser();
  const pricingRef = useRef<HTMLDivElement>(null);

  function scrollToPlans() {
    pricingRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="">
      <div className="gradient">
        <Wrapper className=" flex flex-col items-center gap-5 text-center h-[90dvh] py-6 sm:py-12 ">
          <h1 className="text-4xl sm:text-5xl sm:leading-[3.5rem] font-extrabold">
            Share, discuss, and connect effortlessly. Start Free.
            <span className="text-primary drop-shadow-black/40 drop-shadow-md">
              {" "}
              Upgrade{" "}
            </span>
            When You’re Ready.
          </h1>
          <p>
            Your all-in-one platform to share ideas, discover content, and
            engage with a growing community. Start free — upgrade anytime to
            unlock powerful tools for creators and professionals.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            {!user && (
              <Button size={"lg"} variant={"outline"} asChild>
                <Link to="/login">Get Started</Link>
              </Button>
            )}
            <Button onClick={scrollToPlans} size="lg" className="font-bold ">
              Show Prices
            </Button>
          </div>

          <div className=" sm:block relative aspect-square sm:h-full max-h-[300px] mt-auto w-full overflow-hidden">
            <img
              className="object-contain w-full h-full"
              src="/src/assets/hero.svg"
              alt="hero"
            />
          </div>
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
