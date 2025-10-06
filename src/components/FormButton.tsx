import { Button } from "./ui/button";
import { Spinner } from "./ui/spinner";

interface Props {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type: "submit" | "button" | "reset";
  isLoading?: boolean;
  disabled?: boolean;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  size?: "default" | "sm" | "lg" | "icon";
  spinnerClassName?: string;
}

export default function FormButton({
  children,
  className,
  onClick,
  type = "button",
  disabled,
  isLoading,
  variant = "default",
  size = "default",
  spinnerClassName,
}: Props) {
  return (
    <Button
      variant={variant}
      size={size}
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={` ${className}`}
    >
      {!isLoading && children}
      {isLoading && <Spinner className={`size-5 ${spinnerClassName}`} />}
    </Button>
  );
}
