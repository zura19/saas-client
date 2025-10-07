import { cn } from "@/lib/utils";
import { GalleryVerticalEnd } from "lucide-react";
import { Link } from "react-router-dom";
import FormInput from "./FormInput";
import { Form } from "./ui/form";
import FormButton from "./FormButton";
import useSignUp from "@/hooks/useSignUp";

export default function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { form, onSubmit } = useSignUp();

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col items-center gap-2">
              <Link
                to="/"
                className="flex flex-col items-center gap-2 font-medium"
              >
                <div className="flex size-8 items-center justify-center rounded-md">
                  <GalleryVerticalEnd className="size-6" />
                </div>
                <span className="sr-only">Saas Platform.</span>
              </Link>
              <h1 className="text-xl font-bold">Welcome Saas Platform.</h1>
              <div className="text-center text-sm">
                Alredy have an account?{" "}
                <Link to="/login" className="underline underline-offset-4">
                  Log in
                </Link>
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <FormInput
                control={form.control}
                name="name"
                type="text"
                label="name"
                placeholder="JohnDoe"
              />

              <FormInput
                control={form.control}
                name="email"
                type="text"
                label="email"
                placeholder="m@example.com"
              />

              <FormInput
                control={form.control}
                name="password"
                type="password"
                label="password"
                placeholder="password"
              />

              <FormButton
                type="submit"
                className="w-full font-bold"
                isLoading={form.formState.isSubmitting}
                loadingText="Signing up..."
              >
                Signup
              </FormButton>
            </div>
          </div>
        </form>
        <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
          By clicking continue, you agree to our{" "}
          <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
        </div>
      </Form>
    </div>
  );
}
