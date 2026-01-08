import * as React from "react";

import { cn } from "@/lib/utils";

interface LoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "primary" | "secondary" | "accent";
  label?: string;
}

const Loader = React.forwardRef<HTMLDivElement, LoaderProps>(
  ({ className, size = "md", variant = "default", label, ...props }, ref) => {
    const sizeClasses = {
      sm: "h-4 w-4",
      md: "h-8 w-8",
      lg: "h-12 w-12",
    };

    const variantClasses = {
      default: "text-foreground",
      primary: "text-primary",
      secondary: "text-secondary-foreground",
      accent: "text-accent-foreground",
    };

    return (
      <div 
        ref={ref} 
        className={cn("flex flex-col items-center justify-center gap-2", className)} 
        {...props}
        role="status"
        aria-label={label || "Loading"}
      >
        <div
          className={cn(
            "animate-spin rounded-full border-4 border-current border-t-transparent",
            sizeClasses[size],
            variantClasses[variant],
            "align-[-0.125em]"
          )}
          aria-hidden="true"
        />
        {label && (
          <span className="text-sm font-medium text-foreground">{label}</span>
        )}
      </div>
    );
  }
);
Loader.displayName = "Loader";

export { Loader };