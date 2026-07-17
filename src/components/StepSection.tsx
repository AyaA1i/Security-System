import type { ReactNode } from "react"
import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

interface StepSectionProps {
  value: string
  step: number
  totalSteps: number
  icon: ReactNode
  title: string
  selectedCount?: number
  children: ReactNode
}

export function StepSection({
  value,
  step,
  totalSteps,
  icon,
  title,
  selectedCount,
  children,
}: StepSectionProps) {
  return (
    <AccordionItem value={value} className="overflow-hidden rounded-2xl border-none bg-violet-50/60">
      <div className="px-6">
        <p className="pt-4 text-xs font-semibold tracking-wide text-muted-foreground">
          STEP {step} OF {totalSteps}
        </p>
        <AccordionTrigger className="py-4 hover:no-underline [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-violet-600">
          <div className="flex flex-1 items-center justify-between pr-2">
            <div className="flex items-center gap-3">
              <span className="text-[#6F7882]">{icon}</span>
              <span className="text-xl font-bold text-foreground">{title}</span>
            </div>
            {typeof selectedCount === "number" && selectedCount > 0 && (
              <span className="text-sm font-semibold text-violet-600">
                {selectedCount} selected
              </span>
            )}
          </div>
        </AccordionTrigger>
        <AccordionContent className="pb-6">{children}</AccordionContent>
      </div>
    </AccordionItem>
  )
}