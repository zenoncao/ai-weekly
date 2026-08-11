import * as React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type LinkButtonProps = React.ComponentProps<"a"> & {
  size?: "default" | "xs" | "sm" | "lg"
  variant?: "default" | "outline" | "secondary" | "ghost" | "destructive" | "link"
}

function LinkButton({ className, children, size = "default", variant = "default", ...props }: LinkButtonProps) {
  return (
    <Button
      className={cn(className)}
      render={<a {...props} />}
      size={size}
      variant={variant}
    >
      {children}
    </Button>
  )
}

export { LinkButton }
