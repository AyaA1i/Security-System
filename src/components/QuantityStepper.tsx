import { Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

interface QuantityStepperProps {
  value: number
  onChange: (value: number) => void
  min?: number
  size?: "sm" | "default"
}

export function QuantityStepper({ value, onChange, min = 0, size = "default" }: QuantityStepperProps) {
  const btnSize = size === "sm" ? "h-7 w-7" : "h-7 w-7 lg:h-9 lg:w-9"
  const iconSize = size === "sm" ? "h-3 w-3" : "h-3 w-3 lg:h-4 lg:w-4"

  return (
    <div className="flex items-center gap-2 lg:gap-2.5">
      <Button
        type="button"
        variant="outline"
        size="icon"
        className={`${btnSize} rounded-lg bg-muted/60`}
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label="Decrease quantity"
      >
        <Minus className={iconSize} />
      </Button>
      <span className="w-4 text-center text-sm font-semibold tabular-nums lg:text-base">{value}</span>
      <Button
        type="button"
        variant="outline"
        size="icon"
        className={`${btnSize} rounded-lg bg-muted/60`}
        onClick={() => onChange(value + 1)}
        aria-label="Increase quantity"
      >
        <Plus className={iconSize} />
      </Button>
    </div>
  )
}