import UserAvatar from "@/components/UserAvatar";
import Wrapper from "@/components/Wrapper";
import useUser from "@/hooks/useUser";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CreditCard, Wallet } from "lucide-react";
import RequestBalanceDialog from "@/components/RequestBalanceDialog";
import { Link } from "react-router-dom";
import ProfileActions from "@/components/ProfileActions";

export default function Profile() {
  const { user } = useUser();
  if (!user) return null;

  return (
    <Wrapper className="py-6 space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>
            Manage your account settings and preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <UserAvatar className="size-24" fallbackClassName="text-3xl" />

            <div className="flex-1 space-y-2 text-center sm:text-left">
              <h2 className="text-2xl font-semibold">{user.name}</h2>
              <p className="text-muted-foreground">{user.email}</p>
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <span className="text-sm text-muted-foreground">Plan:</span>
                <Badge className="font-bold" variant="secondary">
                  {user.plan}
                </Badge>
                <Button
                  className="ml-auto h-6 text-xs"
                  asChild
                  variant="outline"
                >
                  <Link to="/pricing">
                    <CreditCard className="hidden sm:inline mr size-3.5" />
                    Change Plan
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          <Separator />

          <div className="rounded-lg border bg-muted/50 p-4 flex flex-col gap-2 items-center sm:gap-0 sm:flex-row sm:justify-between">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Current Balance</p>
              <p className="text-2xl font-bold">${user.balance.toFixed(2)}</p>
            </div>
            <RequestBalanceDialog>
              <Button variant="outline">
                <Wallet className="mr-2 h-4 w-4" />
                Request Balance
              </Button>
            </RequestBalanceDialog>
          </div>
        </CardContent>
      </Card>

      <ProfileActions />
    </Wrapper>
  );
}
