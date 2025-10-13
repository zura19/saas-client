import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { profileActions } from "@/constants/profileActions";
import ProfileAction from "./ProfileAction";
import FormButton from "./FormButton";
import { LogOut } from "lucide-react";
import useLogout from "@/hooks/useLogout";

export default function ProfileActions() {
  const { isLoading, handleLogout } = useLogout();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Access your content and settings</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5 sm:grid-cols-2">
        {profileActions.map((action) => (
          <ProfileAction
            key={action.id}
            to={action.to}
            heading={action.heading}
            description={action.description}
          >
            <action.icon className="mr-2 h-5 w-5" />
          </ProfileAction>
        ))}

        <FormButton
          type="button"
          isLoading={isLoading}
          loadingText="Signing out..."
          variant="outline"
          className="h-auto justify-start p-4 text-destructive hover:text-destructive  bg-transparent"
          onClick={handleLogout}
        >
          <LogOut className="mr-2 h-5 w-5" />
          <div className="text-left">
            <div className="font-semibold">Logout</div>
            <div className="text-xs opacity-70">Sign out of your account</div>
          </div>
        </FormButton>
      </CardContent>
    </Card>
  );
}
