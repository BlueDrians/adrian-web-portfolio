import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outline: "text-foreground",
        "gcp-blue": "border-transparent bg-[#4285F4]/10 text-[#4285F4] hover:bg-[#4285F4]/20",
        "gcp-green": "border-transparent bg-[#34A853]/10 text-[#34A853] hover:bg-[#34A853]/20",
        "gcp-yellow": "border-transparent bg-[#FBBC05]/10 text-[#FBBC05] hover:bg-[#FBBC05]/20",
        "gcp-red": "border-transparent bg-[#EA4335]/10 text-[#EA4335] hover:bg-[#EA4335]/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
