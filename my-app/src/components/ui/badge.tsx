import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "secondary";

function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { variant?: BadgeVariant }) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
        variant === "default"
          ? "border-transparent bg-primary text-primary-foreground"
          : "border-transparent bg-secondary text-secondary-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
