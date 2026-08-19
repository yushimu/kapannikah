import * as React from "react"
import { cn } from "../../lib/utils"
import { LucideIcon } from "lucide-react"

interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> { className?: string;
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ className, icon: Icon, title, description, action, ...props }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex min-h-[400px] flex-col items-center justify-center rounded-3xl border border-dashed border-primary-200 bg-primary-50/50 p-8 text-center animate-in fade-in-50",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary-100 mb-6 shadow-sm shadow-primary-500/10">
        <Icon className="h-10 w-10 text-primary-600" />
      </div>
      <h3 className="mb-2 text-2xl font-serif font-bold text-primary-900">{title}</h3>
      <p className="mb-8 max-w-sm text-sm text-slate-500 leading-relaxed">
        {description}
      </p>
      {action && <div>{action}</div>}
    </div>
  )
}
