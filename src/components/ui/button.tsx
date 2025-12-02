import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center rounded-lg text-sm px-4 py-2",
  {
    variants: {
      variant: {
        default: "bg-background-100 text-background-950 hover:bg-background-200 active:bg-background-400",
        secondary: "bg-background-800 text-foreground-50 hover:bg-background-700 active:bg-background-600",
        outline: "border border-background-700 text-foreground-50 hover:bg-background-800 active:border-background-600",
        ghost: "text-foreground-50 hover:bg-background-800 active:bg-background-700",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> { }

const Button = ({
  className,
  variant,
  size,
  ...props
}: ButtonProps) => (
  <button
    className={cn(buttonVariants({ variant, size, className }))}
    {...props}
  />
);

Button.displayName = "Button";

export { Button, buttonVariants };
