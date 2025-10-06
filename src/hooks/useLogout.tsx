import { logout } from "@/services/authService";
import { removeUser } from "@/store/reducers/userSlice";
import { useAppDispatch } from "@/store/store";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function useLogout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { mutateAsync: handleLogout, isPending: isLoading } = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      dispatch(removeUser());
      localStorage.removeItem("user");
      navigate("/login");
      toast.success("Logout successful.");
    },
    onError: (error) => {
      console.log(error);
      toast.error(error.message || "Something went wrong");
    },
  });

  return { handleLogout, isLoading };
}
