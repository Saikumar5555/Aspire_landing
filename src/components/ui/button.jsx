import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aspireTeal focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-aspireBlue text-white hover:bg-aspireBlueDeep hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(26,60,110,0.25)]",
        teal:
          "bg-aspireTeal text-white hover:bg-aspireTeal/85 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,168,204,0.3)]",
        outline:
          "border border-aspireBorder bg-white text-aspireBlue hover:bg-aspireBgAlt hover:-translate-y-0.5",
        ghost:
          "hover:bg-aspireBgAlt text-aspireInk",
        link:
          "text-aspireTeal underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  );
});
Button.displayName = "Button";

export { Button, buttonVariants };
