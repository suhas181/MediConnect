import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  variant?: 'default' | 'glass' | 'outline';
  required?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, variant = "default", required, ...props }, ref) => {
    const baseClasses = "flex h-11 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200";
    
    const variantClasses = {
      default: "bg-card",
      glass: "bg-card/60 backdrop-blur-sm border-border/50",
      outline: "bg-transparent border-2 border-border",
    };
    
    const errorClasses = error ? "border-destructive focus-visible:ring-destructive" : "";

    const inputElement = (
      <input
        type={type}
        className={cn(
          baseClasses,
          variantClasses[variant],
          errorClasses,
          className
        )}
        ref={ref}
        {...props}
      />
    );

    if (label) {
      return (
        <div className="w-full">
          <label className="block text-sm font-medium mb-2 text-foreground">
            {label} {required && <span className="text-destructive">*</span>}
          </label>
          {inputElement}
          {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
        </div>
      );
    }

    return inputElement;
  }
);
Input.displayName = "Input";

export { Input };