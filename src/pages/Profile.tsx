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
import { CreditCard } from "lucide-react";
import { Link } from "react-router-dom";
import ProfileActions from "@/components/ProfileActions";
import UserBalance from "@/components/UserBalance";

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

          <UserBalance balance={user.balance} />
        </CardContent>
      </Card>

      <ProfileActions />
    </Wrapper>
  );
}
