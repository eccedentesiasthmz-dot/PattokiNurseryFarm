import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-background hover:bg-primary-soft shadow-[0_8px_24px_rgba(14,59,46,0.25)] hover:shadow-[0_12px_32px_rgba(14,59,46,0.3)]",
        secondary:
          "bg-secondary text-background hover:bg-secondary-soft shadow-[0_8px_24px_rgba(62,124,65,0.22)]",
        accent:
          "bg-accent text-primary hover:bg-accent-soft shadow-[0_8px_24px_rgba(212,175,55,0.35)]",
        outline:
          "border border-primary/25 bg-transparent text-primary hover:border-accent hover:text-primary-soft",
        ghost: "bg-transparent text-primary hover:bg-primary/5",
        glass:
          "glass text-primary hover:border-accent/40 hover:shadow-lift",
      },
      size: {
        sm: "h-10 px-5 text-xs",
        md: "h-12 px-7 text-sm",
        lg: "h-14 px-9 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
