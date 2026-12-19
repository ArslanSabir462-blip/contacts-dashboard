import {
  ShoppingBag,
  MessageCircle,
  Mail,
  Calendar,
  Ticket,
  Smile,
  UserCircle,
  FileText,
  Copy,
  Lock,
  Gift,
  ChevronDown,
  Users,
  X,
} from 'lucide-react'

const sections = [
  {
    label: 'Apps',
    items: [
      { name: 'Ecommerce', icon: ShoppingBag, hasChildren: true },
      { name: 'Chat', icon: MessageCircle },
      { name: 'Email', icon: Mail },
      { name: 'Calendar', icon: Calendar, hasChildren: true },
      { name: 'Todo', icon: Ticket },
      { name: 'Social', icon: Smile },
      { name: 'Contacts', icon: UserCircle, active: true },
      { name: 'Invoices', icon: FileText, hasChildren: true },
    ],
  },
  {
    label: 'Custom',
    items: [
      { name: 'Pages', icon: Copy, hasChildren: true },
      { name: 'Authentication', icon: Lock, hasChildren: true },
      { name: 'Widgets', icon: Gift },
    ],
  },
]

function NavItem({ item }) {
  const Icon = item.icon
  const base =
    'group flex w-full items-center gap-3 px-6 py-2.5 text-left text-[15px] transition-colors'
  const state = item.active
    ? 'bg-gradient-to-r from-brand/10 to-transparent font-medium text-brand'
    : 'text-muted hover:bg-brand/5 hover:text-brand'

  return (
    <li>
      <a
        href="#"
        onClick={(e) => e.preventDefault()}
        aria-current={item.active ? 'page' : undefined}
        title={item.active ? undefined : 'Not part of this assignment'}
        className={`${base} ${state}`}
      >
        <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} />
        <span className="flex-1">{item.name}</span>
        {item.hasChildren && <ChevronDown className="h-4 w-4 opacity-70" />}
      </a>
    </li>
  )
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Dark overlay, mobile only */}
      <div
        className={`fixed inset-0 z-30 bg-slate-900/40 transition-opacity lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 transform flex-col border-r border-slate-200/70 bg-white transition-transform duration-200 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Main navigation"
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-6">
          <div className="flex items-center gap-2 text-lg font-semibold text-ink">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white">
              <Users className="h-4 w-4" />
            </span>
            Admin Panel
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-muted hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="sidebar-scroll flex-1 overflow-y-auto pb-6">
          {sections.map((section) => (
            <div key={section.label}>
              <p className="px-6 pb-2 pt-5 text-[11px] font-semibold uppercase tracking-wider text-muted/70">
                {section.label}
              </p>
              <ul>
                {section.items.map((item) => (
                  <NavItem key={item.name} item={item} />
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </>
  )
}
