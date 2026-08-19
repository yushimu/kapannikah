import * as React from "react"
import { cn } from "../../lib/utils"
import { X, CheckCircle2, AlertCircle, Info } from "lucide-react"

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> { className?: string;
  variant?: "default" | "success" | "error";
  title: string;
  description?: string;
  onClose?: () => void;
}

export function Toast({ className, variant = "default", title, description, onClose, ...props }: ToastProps) {
  const variants = {
    default: "bg-white border-slate-200 text-slate-900 shadow-lg",
    success: "bg-emerald-50 border-emerald-200 text-emerald-900 shadow-lg shadow-emerald-500/10",
    error: "bg-red-50 border-red-200 text-red-900 shadow-lg shadow-red-500/10",
  }
  
  const icons = {
    default: <Info className="h-5 w-5 text-blue-500" />,
    success: <CheckCircle2 className="h-5 w-5 text-emerald-500" />,
    error: <AlertCircle className="h-5 w-5 text-red-500" />,
  }

  return (
    <div
      className={cn(
        "pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-2xl border p-6 pr-8 transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
        variants[variant],
        className
      )}
      {...props}
    >
      <div className="flex gap-4">
        <div className="flex-shrink-0 mt-0.5">{icons[variant]}</div>
        <div className="flex flex-col gap-1">
          <div className="text-sm font-semibold">{title}</div>
          {description && (
            <div className="text-sm opacity-90">{description}</div>
          )}
        </div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="absolute right-2 top-2 rounded-md p-1 text-slate-500 opacity-0 transition-opacity hover:text-slate-900 focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
