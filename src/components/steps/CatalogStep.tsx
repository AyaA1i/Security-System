import type { CatalogItem } from "@/lib/types"
import type { ConfiguratorState } from "@/hooks/useConfigurator"
import { CatalogItemCard } from "@/components/CatalogItemCard"
import { Button } from "@/components/ui/button"

interface CatalogStepProps {
  items: CatalogItem[]
  state: ConfiguratorState
  nextLabel?: string
  onNext?: () => void
}

export function CatalogStep({ items, state, nextLabel, onNext }: CatalogStepProps) {
  return (
    <div className="flex flex-col gap-5">
      <div
        className={[
          "grid grid-cols-1 gap-4",
          "sm:grid-cols-2",
          "md:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))] md:gap-4",
          "lg:grid-cols-2 lg:gap-5",
        ].join(" ")}
      >
        {items.map((item) => {
          const selectedColor = item.colors?.length ? state.colors[item.id] : undefined
          const qty = state.getQuantity(item.id, selectedColor)
          return (
            <CatalogItemCard
              key={item.id}
              item={item}
              quantity={qty}
              selectedColor={selectedColor}
              onQuantityChange={(q) => state.setQuantity(item.id, q, selectedColor)}
              onColorChange={(c) => state.setColor(item.id, c)}
            />
          )
        })}
      </div>

      {nextLabel && (
        <Button
          onClick={onNext}
          variant="outline"
          className="mx-auto w-full max-w-xs rounded-full border-2 border-violet-600 text-base font-semibold text-violet-600 hover:bg-violet-50"
        >
          {nextLabel}
        </Button>
      )}
    </div>
  )
}