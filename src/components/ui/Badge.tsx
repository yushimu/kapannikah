import * as React from "react"
import { cn } from "../../lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> { className?: string;
  variant?: "default" | "secondary" | "outline" | "destructive" | "success";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default:
      "border-transparent bg-primary-100 text-primary-800 hover:bg-primary-200",
    secondary:
      "border-transparent bg-cream-100 text-cream-900 hover:bg-cream-200",
    destructive:
      "border-transparent bg-red-100 text-red-800 hover:bg-red-200",
    success:
      "border-transparent bg-emerald-100 text-emerald-800 hover:bg-emerald-200",
    outline: "text-slate-900 border-slate-200",
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge }
