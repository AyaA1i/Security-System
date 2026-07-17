export interface ColorOption {
  name: string
  image: string
}

export interface ItemBadge {
  type: "save"
  value: string
}

export interface CatalogItem {
  id: string
  name: string
  description: string
  image: string
  badge?: ItemBadge | null
  colors?: ColorOption[]
  originalPrice: number
  salePrice: number | null
  currency: string
  defaultQuantity: number
  required?: boolean
}

export interface PlanOption {
  id: string
  name: string
  brand: string
  originalPricePerMonth: number
  salePricePerMonth: number
  description: string
}

export interface ShippingOption {
  name: string
  originalPrice: number
  salePrice: number
}

export interface SecuritySystemData {
  cameras: CatalogItem[]
  sensors: CatalogItem[]
  accessories: CatalogItem[]
  plans: PlanOption[]
  shipping: ShippingOption
}