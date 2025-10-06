import { loginSchema, type loginSchemaType } from "@/lib/zod";
import { loginService } from "@/services/authService";
import { setUser } from "@/store/reducers/userSlice";
import { useAppDispatch } from "@/store/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function useLogin() {
  const form = useForm<loginSchemaType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  async function onSubmit(data: loginSchemaType) {
    try {
      // await new Promise((resolve) => setTimeout(resolve, 2000));
      const res = await loginService(data);

      if (res.success) {
        form.reset();
        dispatch(setUser(res.user));
        localStorage.setItem("user", JSON.stringify(res.user));
        navigate("/");
        toast.success("Login successful.");
      } else {
        toast.error(res.message || "Something went wrong");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  }

  return { form, onSubmit };
}
