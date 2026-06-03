import * as React from "react";
import { cn } from "@/lib/utils";

const Badge = React.forwardRef(({ className, variant = "default", ...props }, ref) => {
  const variants = {
    default: "bg-aspireTeal/10 border border-aspireTeal/25 text-aspireTeal",
    secondary: "bg-aspireBgBand border border-aspireBorder text-aspireBody",
    outline: "border border-aspireBorder text-aspireInk",
    warning: "bg-amber-50 border border-amber-200 text-amber-700",
    danger: "bg-red-50 border border-red-200 text-red-700",
    success: "bg-emerald-50 border border-emerald-200 text-emerald-700",
  };
  return (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider",
        variants[variant],
        className
      )}
      {...props}
    />
  );
});
Badge.displayName = "Badge";

export { Badge };
