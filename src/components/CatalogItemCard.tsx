import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/format";
import type { CatalogItem } from "@/lib/types";
import { QuantityStepper } from "./QuantityStepper";

interface CatalogItemCardProps {
  item: CatalogItem;
  quantity: number;
  selectedColor?: string;
  onQuantityChange: (quantity: number) => void;
  onColorChange: (color: string) => void;
}

export function CatalogItemCard({
  item,
  quantity,
  selectedColor,
  onQuantityChange,
  onColorChange,
}: CatalogItemCardProps) {
  const isSelected = quantity > 0;
  const hasDiscount =
    item.salePrice !== null && item.salePrice < item.originalPrice;

  return (
    <Card
      className={cn(
        "relative overflow-visible rounded-2xl border-2 transition-colors",
        isSelected
          ? "border-violet-300 bg-violet-50/40"
          : "border-border bg-background",
      )}
    >
      {item.badge && (
        <div className="absolute left-4 z-10 rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
          {item.badge.type === "save"
            ? `Save ${item.badge.value}`
            : item.badge.value}
        </div>
      )}

      <CardContent
        className={cn(
          "flex flex-col items-center gap-3 p-4 pt-6 text-center",
          "lg:flex-row lg:items-start lg:gap-4 lg:p-5 lg:pt-6 lg:text-left",
        )}
      >
        <div className="flex w-16 flex-none items-center justify-center sm:w-20 lg:w-24">
          <img
            src={item.image}
            alt={item.name}
            className="h-auto w-full object-contain"
          />
        </div>

        <div className="flex min-w-0 w-full flex-1 flex-col items-center gap-2 lg:items-start lg:gap-2.5">
          <div>
            <h3 className="text-sm font-bold leading-tight text-foreground lg:text-base">
              {item.name}
            </h3>
            <p className="mt-1 hidden text-sm text-muted-foreground lg:block">
              {item.description}{" "}
              <a
                href="#"
                className="text-[#0000EE] underline underline-offset-2"
              >
                Learn More
              </a>
            </p>
            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground lg:hidden">
              {item.description}
            </p>
          </div>

          {item.colors && item.colors.length > 0 && (
            <div className="flex flex-wrap justify-center gap-1.5 lg:justify-start lg:gap-2">
              {item.colors.map((c) => {
                const active = selectedColor === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => onColorChange(c.name)}
                    className={cn(
                      "flex items-center gap-1.5 rounded-lg border-2 px-2 py-1 text-xs font-medium transition-colors lg:px-2.5 lg:py-1.5",
                      active
                        ? "border-emerald-400 bg-emerald-50 text-foreground"
                        : "border-border bg-background text-foreground hover:bg-muted",
                    )}
                  >
                    <img
                      src={c.image}
                      alt={c.name}
                      className="h-4 w-4 rounded-md object-cover lg:h-5 lg:w-5"
                    />
                    <span className="hidden sm:inline">{c.name}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="mt-1 flex w-full gap-2 flex-row items-end lg:justify-between flex-wrap">
            {item.required ? (
              <span className="text-sm font-medium text-muted-foreground">
                Required
              </span>
            ) : (
              <QuantityStepper value={quantity} onChange={onQuantityChange} />
            )}

            <div className="flex lg:flex-col items-center leading-tight lg:items-end gap-1 m-auto">
              {hasDiscount && (
                <span className="text-sm text-red-500 line-through">
                  {formatPrice(item.originalPrice, item.currency)}
                </span>
              )}
              <span className="text-sm text-[#575757] lg:text-base">
                {item.required && item.salePrice === 0
                  ? "FREE"
                  : formatPrice(
                      hasDiscount ? item.salePrice! : item.originalPrice,
                      item.currency,
                    )}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
