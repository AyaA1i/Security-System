import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { cn } from "@/lib/utils"
import { formatPrice } from "@/lib/format"
import type { PlanOption } from "@/lib/types"

interface PlanStepProps {
  plans: PlanOption[]
  planId: string
  onChange: (id: string) => void
}

export function PlanStep({ plans, planId, onChange }: PlanStepProps) {
  return (
    <RadioGroup value={planId} onValueChange={onChange} className="flex flex-col gap-3">
      {plans.map((plan) => (
        <Label
          key={plan.id}
          htmlFor={plan.id}
          className={cn(
            "flex cursor-pointer items-center justify-between rounded-2xl border-2 p-4 transition-colors",
            planId === plan.id
              ? "border-violet-300 bg-violet-50/40"
              : "border-border bg-background hover:bg-muted/40"
          )}
        >
          <div className="flex items-center gap-3">
            <RadioGroupItem value={plan.id} id={plan.id} />
            <div>
              <p className="text-sm font-semibold text-foreground">
                {plan.brand} <span className="text-violet-600">{plan.name}</span>
              </p>
              <p className="text-xs text-muted-foreground">{plan.description}</p>
            </div>
          </div>
          <div className="flex flex-col items-end leading-tight">
            <span className="text-xs text-red-500 line-through">
              {formatPrice(plan.originalPricePerMonth)}/mo
            </span>
            <span className="text-base font-semibold text-foreground">
              {formatPrice(plan.salePricePerMonth)}/mo
            </span>
          </div>
        </Label>
      ))}
    </RadioGroup>
  )
}