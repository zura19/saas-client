import { Wallet } from "lucide-react";
import RequestBalanceDialog from "./RequestBalanceDialog";
import { Button } from "./ui/button";
import { formatPrice } from "@/utils/numberUtils";

interface props {
  balance: number;
}

export default function UserBalance({ balance }: props) {
  return (
    <div className="rounded-lg border bg-muted/50 p-4 flex flex-col gap-2 items-center sm:gap-0 sm:flex-row sm:justify-between">
      <div className="space-y-1">
        <p className="text-sm text-muted-foreground">Current Balance</p>
        <p className="text-2xl font-bold">{formatPrice(balance)}</p>
      </div>
      <RequestBalanceDialog>
        <Button variant="outline">
          <Wallet className="mr-2 h-4 w-4" />
          Request Balance
        </Button>
      </RequestBalanceDialog>
    </div>
  );
}
