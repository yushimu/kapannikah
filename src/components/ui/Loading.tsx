import * as React from "react"
import { cn } from "../../lib/utils"
import { Loader2 } from "lucide-react"

interface LoadingProps extends React.HTMLAttributes<HTMLDivElement> { className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  text?: string;
  fullScreen?: boolean;
}

export function Loading({ className, size = "md", text, fullScreen = false, ...props }: LoadingProps) {
  const sizes = {
    sm: "h-4 w-4",
    md: "h-8 w-8",
    lg: "h-12 w-12",
    xl: "h-16 w-16",
  }

  const content = (
    <div className={cn("flex flex-col items-center justify-center gap-3 text-primary-600", className)} {...props}>
      <Loader2 className={cn("animate-spin", sizes[size])} />
      {text && <p className="text-sm font-medium animate-pulse">{text}</p>}
    </div>
  )

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
        {content}
      </div>
    )
  }

  return content;
}
