import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-lg border border-aspireBorder bg-white px-4 py-2 text-sm text-aspireInk placeholder:text-aspireBody/45 transition-all duration-200 focus:outline-none focus:border-aspireTeal focus:ring-2 focus:ring-aspireTeal/15 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
