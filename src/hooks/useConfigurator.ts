import { useCallback, useMemo, useState } from "react"
import type { CatalogItem, SecuritySystemData } from "@/lib/types"

const STORAGE_KEY = "security-system-config"

interface SavedConfig {
  quantities: Record<string, number>
  colors: Record<string, string>
  planId: string
  shippingSelected: boolean
}

function loadSavedConfig(): SavedConfig | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return null
}

function buildDefaultQuantities(data: SecuritySystemData): Record<string, number> {
  const result: Record<string, number> = {}
  for (const item of [...data.cameras, ...data.sensors, ...data.accessories]) {
    if (item.colors && item.colors.length > 0) {
      for (const c of item.colors) {
        const isDefault = c.name === item.colors[0].name
        result[`${item.id}:${c.name}`] = isDefault ? item.defaultQuantity : 0
      }
    } else {
      result[item.id] = item.defaultQuantity
    }
  }
  return result
}

function buildDefaultColors(data: SecuritySystemData): Record<string, string> {
  const result: Record<string, string> = {}
  for (const item of [...data.cameras, ...data.sensors, ...data.accessories]) {
    if (item.colors && item.colors.length > 0) {
      result[item.id] = item.colors[0].name
    }
  }
  return result
}

export function useConfigurator(data: SecuritySystemData) {
  const allItems = useMemo(
    () => [...data.cameras, ...data.sensors, ...data.accessories],
    [data]
  )

  const saved = useMemo(() => loadSavedConfig(), [])

  const [quantities, setQuantities] = useState<Record<string, number>>(
    () => saved?.quantities ?? buildDefaultQuantities(data)
  )

  const [colors, setColors] = useState<Record<string, string>>(
    () => saved?.colors ?? buildDefaultColors(data)
  )

  const [planId, setPlanId] = useState<string>(
    () => saved?.planId ?? data.plans[0]?.id ?? ""
  )

  const [shippingSelected, setShippingSelected] = useState(
    () => saved?.shippingSelected ?? true
  )

  function setQuantity(id: string, quantity: number, color?: string) {
    const key = color ? `${id}:${color}` : id
    setQuantities((prev) => ({ ...prev, [key]: Math.max(0, quantity) }))
  }

  function getQuantity(id: string, color?: string): number {
    const key = color ? `${id}:${color}` : id
    return quantities[key] ?? 0
  }

  function setColor(id: string, color: string) {
    setColors((prev) => ({ ...prev, [id]: color }))
  }

  function countSelected(items: CatalogItem[]) {
    return items.filter((item) => {
      if (item.required) return false
      if (item.colors && item.colors.length > 0) {
        return item.colors.some((c) => getQuantity(item.id, c.name) > 0)
      }
      return getQuantity(item.id) > 0
    }).length
  }

  const selectedPlan = useMemo(
    () => data.plans.find((p) => p.id === planId) ?? data.plans[0],
    [data.plans, planId]
  )

  const hardwareTotal = useMemo(() => {
    let total = 0
    for (const item of allItems) {
      const unit = item.salePrice ?? item.originalPrice
      if (item.colors && item.colors.length > 0) {
        for (const c of item.colors) {
          total += unit * (quantities[`${item.id}:${c.name}`] ?? 0)
        }
      } else {
        total += unit * (quantities[item.id] ?? 0)
      }
    }
    return total
  }, [allItems, quantities])

  const hardwareOriginalTotal = useMemo(() => {
    let total = 0
    for (const item of allItems) {
      if (item.colors && item.colors.length > 0) {
        for (const c of item.colors) {
          total += item.originalPrice * (quantities[`${item.id}:${c.name}`] ?? 0)
        }
      } else {
        total += item.originalPrice * (quantities[item.id] ?? 0)
      }
    }
    return total
  }, [allItems, quantities])

  const shippingPrice = shippingSelected ? data.shipping.salePrice : 0
  const shippingOriginal = shippingSelected ? data.shipping.originalPrice : 0

  const grandTotal = hardwareTotal + shippingPrice
  const grandOriginalTotal = hardwareOriginalTotal + shippingOriginal
  const totalSavings = grandOriginalTotal - grandTotal
  const monthlyFinancing = grandTotal / 12

  const getLineItems = useCallback(
    (items: CatalogItem[]) => {
      const result: Array<{
        item: CatalogItem
        color?: string
        quantity: number
      }> = []
      for (const item of items) {
        if (item.colors && item.colors.length > 0) {
          for (const c of item.colors) {
            const key = `${item.id}:${c.name}`
            const qty = quantities[key] ?? 0
            if (qty > 0 || item.required) {
              result.push({ item, color: c.name, quantity: qty })
            }
          }
        } else {
          const qty = quantities[item.id] ?? 0
          if (qty > 0 || item.required) {
            result.push({ item, quantity: qty })
          }
        }
      }
      return result
    },
    [quantities]
  )

  const saveConfig = useCallback(() => {
    const config: SavedConfig = {
      quantities,
      colors,
      planId,
      shippingSelected,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
  }, [quantities, colors, planId, shippingSelected])

  const clearSavedConfig = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  return {
    quantities,
    colors,
    planId,
    selectedPlan,
    shippingSelected,
    setQuantity,
    getQuantity,
    setColor,
    setPlanId,
    setShippingSelected,
    countSelected,
    getLineItems,
    hardwareTotal,
    grandTotal,
    totalSavings,
    monthlyFinancing,
    saveConfig,
    clearSavedConfig,
  }
}

export type ConfiguratorState = ReturnType<typeof useConfigurator>
