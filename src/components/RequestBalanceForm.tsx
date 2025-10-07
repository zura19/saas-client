import { useForm } from "react-hook-form";
import FormInput from "./FormInput";
import { Form } from "./ui/form";
import FormButton from "./FormButton";
import { requestBalance } from "@/services/requestService";
// import useUser from "@/hooks/useUser";
import { requestBalanceSchema, type requestBalanceSchemaType } from "@/lib/zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

interface props {
  closeDialog: () => void;
}

export default function RequestBalanceForm({ closeDialog }: props) {
  // const { token } = useUser();
  const form = useForm<requestBalanceSchemaType>({
    resolver: zodResolver(requestBalanceSchema),
    defaultValues: { balance: "0" },
  });

  async function onsubmit(params: requestBalanceSchemaType) {
    const numBalance = Number(params.balance);
    if (isNaN(numBalance)) return toast.error("Invalid balance.");
    console.log(numBalance);
    const data = await requestBalance(numBalance);

    if (data.success) {
      form.reset();
      toast.success("Request sent successfully.");
      closeDialog();
    } else {
      toast.error(data.message || "Something went wrong.");
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onsubmit)}
        className="flex flex-col gap-4"
      >
        <FormInput
          control={form.control}
          name="balance"
          placeholder="Balance"
          type="number"
          label="Balance"
        />

        <FormButton
          type="submit"
          isLoading={form.formState.isSubmitting}
          loadingText="Sending..."
        >
          Send
        </FormButton>
      </form>
    </Form>
  );
}
