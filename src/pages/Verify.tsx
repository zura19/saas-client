import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { verifyEmail } from "@/services/authService";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle, XCircle } from "lucide-react";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

export default function Verify() {
  const { token } = useParams();
  const {
    isSuccess: success,
    isError: error,
    error: err,
    isLoading,
  } = useQuery({
    queryKey: ["verify"],
    queryFn: () => verifyEmail(token as string),
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (success) {
      setTimeout(() => {
        toast.success("Now you can login.");
        navigate("/login");
      }, 2000);
    }
  });
  return (
    <div className="flex items-center justify-center h-dvh">
      {!success && !error && isLoading && (
        <div className="flex flex-col items-center gap-1">
          <h1 className="text-2xl font-semibold ">Verifing...</h1>
          <p className="text-muted-foreground">
            Please wait while we verify your account
          </p>
          <Spinner className="size-6" />
        </div>
      )}

      {success && (
        <div className="flex flex-col items-center gap-1">
          <CheckCircle className="size-10 text-green-500" />
          <h1 className="text-4xl font-semibold ">Success</h1>
          <p className="text-muted-foreground">
            Your account has been verified
          </p>
        </div>
      )}

      {error && (
        <div className="flex flex-col items-center gap-1">
          <XCircle className="size-10 text-red-500" />
          <h1 className="text-4xl font-semibold ">Error</h1>
          <p className="text-muted-foreground">{err?.message}</p>
          <Button onClick={() => navigate("/")}>Retun Home</Button>
        </div>
      )}
    </div>
  );
}
