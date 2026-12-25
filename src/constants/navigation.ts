export type NavIconName =
  | 'LayoutDashboard'
  | 'Package'
  | 'LayoutGrid'
  | 'Warehouse'
  | 'Truck'
  | 'ShoppingBag'
  | 'ReceiptText'
  | 'Store'
  | 'Users'
  | 'Wallet'
  | 'BarChart3'
  | 'Sparkles'
  | 'UserCog'
  | 'Settings'

export interface NavItem {
  label: string
  path: string
  icon: NavIconName
}

export interface NavSection {
  title: string
  items: NavItem[]
}

export const NAV_SECTIONS: NavSection[] = [
  {
    title: 'Catalog & Stock',
    items: [
      { label: 'Products', path: '/products', icon: 'Package' },
      { label: 'Categories', path: '/categories', icon: 'LayoutGrid' },
      { label: 'Inventory', path: '/inventory', icon: 'Warehouse' },
    ],
  },
  {
    title: 'Procurement',
    items: [
      { label: 'Purchases', path: '/purchases', icon: 'ShoppingBag' },
      { label: 'Suppliers', path: '/suppliers', icon: 'Truck' },
    ],
  },
  {
    title: 'Commerce',
    items: [
      { label: 'Sales', path: '/sales', icon: 'ReceiptText' },
      { label: 'Point of Sale', path: '/pos', icon: 'Store' },
      { label: 'Customers', path: '/customers', icon: 'Users' },
    ],
  },
  {
    title: 'Finance & Intelligence',
    items: [
      { label: 'Expenses', path: '/expenses', icon: 'Wallet' },
      { label: 'Reports & Analytics', path: '/reports', icon: 'BarChart3' },
      { label: 'AI Assistant', path: '/ai-assistant', icon: 'Sparkles' },
    ],
  },
  {
    title: 'Administration',
    items: [
      { label: 'User Management', path: '/users', icon: 'UserCog' },
      { label: 'Settings', path: '/settings', icon: 'Settings' },
    ],
  },
]

export const DASHBOARD_NAV: NavItem = { label: 'Dashboard', path: '/', icon: 'LayoutDashboard' }
