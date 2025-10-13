import { Link } from "react-router-dom";
import { Button } from "./ui/button";

interface props {
  children?: React.ReactNode;
  to: string;
  heading: string;
  description: string;
}

export default function ProfileAction({
  children,
  heading,
  description,
  to,
}: props) {
  return (
    <Button
      asChild
      variant="outline"
      className="h-auto justify-start p-4 bg-transparent"
    >
      <Link to={to}>
        {children}
        {/* <CreditCard className="mr-2 h-5 w-5" /> */}
        <div className="text-left">
          <div className="font-semibold">{heading}</div>
          <div className="text-xs text-muted-foreground">{description}</div>
        </div>
      </Link>
    </Button>
  );
}
