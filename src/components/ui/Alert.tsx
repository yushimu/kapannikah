import * as React from "react"
import { cn } from "../../lib/utils"
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from "lucide-react"

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> { className?: string;
  variant?: "default" | "destructive" | "success" | "warning";
  title?: string;
  children: React.ReactNode;
}

export function Alert({ className, variant = "default", title, children, ...props }: AlertProps) {
  const variants = {
    default: "bg-blue-50 border-blue-200 text-blue-800",
    destructive: "bg-red-50 border-red-200 text-red-800",
    success: "bg-emerald-50 border-emerald-200 text-emerald-800",
    warning: "bg-amber-50 border-amber-200 text-amber-800",
  }

  const icons = {
    default: <Info className="h-5 w-5 text-blue-600" />,
    destructive: <AlertCircle className="h-5 w-5 text-red-600" />,
    success: <CheckCircle2 className="h-5 w-5 text-emerald-600" />,
    warning: <AlertTriangle className="h-5 w-5 text-amber-600" />,
  }

  return (
    <div
      role="alert"
      className={cn(
        "relative w-full rounded-2xl border p-4 flex gap-4",
        variants[variant],
        className
      )}
      {...props}
    >
      <div className="flex-shrink-0 mt-0.5">{icons[variant]}</div>
      <div className="flex-1">
        {title && <h5 className="mb-1 font-semibold leading-none tracking-tight">{title}</h5>}
        <div className="text-sm opacity-90 leading-relaxed">{children}</div>
      </div>
    </div>
  )
}
