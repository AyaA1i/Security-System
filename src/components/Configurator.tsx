import { useState } from "react"
import { Camera, Radio, ShieldCheck, Grid3x3 } from "lucide-react"
import { Accordion } from "@/components/ui/accordion"
import type { SecuritySystemData } from "@/lib/types"
import { useConfigurator } from "@/hooks/useConfigurator"
import { StepSection } from "@/components/StepSection"
import { CatalogStep } from "@/components/steps/CatalogStep"
import { PlanStep } from "@/components/steps/PlanStep"
import { ReviewSidebar } from "@/components/ReviewSidebar"

export function Configurator({ data }: { data: SecuritySystemData }) {
  const state = useConfigurator(data)
  const [openStep, setOpenStep] = useState("cameras")

  return (
    <div className="mx-auto flex w-full flex-col gap-8 p-6 lg:flex-row lg:items-start">
      <Accordion
        type="single"
        collapsible
        value={openStep}
        onValueChange={(v) => setOpenStep(v)}
        className="flex flex-1 flex-col gap-4"
      >
        <StepSection
          value="cameras"
          step={1}
          totalSteps={4}
          icon={<Camera className="h-5 w-5" />}
          title="Choose your cameras"
          selectedCount={state.countSelected(data.cameras)}
        >
          <CatalogStep
            items={data.cameras}
            state={state}
            nextLabel="Next: Choose your plan"
            onNext={() => setOpenStep("plan")}
          />
        </StepSection>

        <StepSection
          value="plan"
          step={2}
          totalSteps={4}
          icon={<ShieldCheck className="h-5 w-5" />}
          title="Choose your plan"
        >
          <PlanStep plans={data.plans} planId={state.planId} onChange={state.setPlanId} />
        </StepSection>

        <StepSection
          value="sensors"
          step={3}
          totalSteps={4}
          icon={<Radio className="h-5 w-5" />}
          title="Choose your sensors"
          selectedCount={state.countSelected(data.sensors)}
        >
          <CatalogStep items={data.sensors} state={state} />
        </StepSection>

        <StepSection
          value="accessories"
          step={4}
          totalSteps={4}
          icon={<Grid3x3 className="h-5 w-5" />}
          title="Add extra protection"
          selectedCount={state.countSelected(data.accessories)}
        >
          <CatalogStep items={data.accessories} state={state} />
        </StepSection>
      </Accordion>

      <div className="w-full lg:w-[380px]">
        <ReviewSidebar data={data} state={state} />
      </div>
    </div>
  )
}