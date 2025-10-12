import { signUpSchema, type signUpSchemaType } from "@/lib/zod";
import { signUpService } from "@/services/authService";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export default function useSignUp() {
  const form = useForm<signUpSchemaType>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: "",
      password: "",
      name: "",
    },
  });

  async function onSubmit(data: signUpSchemaType) {
    try {
      const res = await signUpService(data);
      if (res.success) {
        form.reset();
        // navigate("/login");
        toast.success(res.message);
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
