import { BarChart3, LayoutDashboard, LayoutGrid, Package, ReceiptText, Settings, ShoppingBag, Sparkles, Store, Truck, UserCog, Users, Wallet, Warehouse } from 'lucide-react'
import type { LucideProps } from 'lucide-react'
import type { NavIconName } from '../../constants/navigation'

const ICONS: Record<NavIconName, React.ComponentType<LucideProps>> = {
  LayoutDashboard,
  Package,
  LayoutGrid,
  Warehouse,
  Truck,
  ShoppingBag,
  ReceiptText,
  Store,
  Users,
  Wallet,
  BarChart3,
  Sparkles,
  UserCog,
  Settings,
}

export function NavIcon({ name, className }: { name: NavIconName; className?: string }) {
  const Icon = ICONS[name]
  return <Icon size={18} strokeWidth={1.75} className={className} aria-hidden="true" />
}
