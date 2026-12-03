import {
  Landmark,
  HeartHandshake,
  GraduationCap,
  Building2,
  Code2,
  Database,
  Sparkles,
  ClipboardCheck,
  Search,
  Globe,
  Users,
  Lightbulb,
  ShieldCheck,
  Gem,
  Server,
  Scale,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Smartphone,
  BookOpenText,
  HeartPulse,
  Handshake,
  SlidersHorizontal,
  ShoppingCart,
  Receipt,
  Boxes,
  HandCoins,
  ChartColumn,
  UserCheck,
  FileSearch,
  PenTool,
  Hammer,
  Rocket,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react"

/**
 * One icon vocabulary for the whole site. Icons are information anchors —
 * they sit inline at text scale on a hairline rule, never inside a large
 * rounded card.
 */
export const icons = {
  // Audiences
  government: Landmark,
  ngo: HeartHandshake,
  education: GraduationCap,
  business: Building2,
  // Capabilities / services
  software: Code2,
  mis: Database,
  transformation: Sparkles,
  consultancy: ClipboardCheck,
  analysis: Search,
  website: Globe,
  training: Users,
  infrastructure: Server,
  mobile: Smartphone,
  publications: BookOpenText,
  healthcare: HeartPulse,
  // Values
  customer: UserCheck,
  collaboration: Handshake,
  tailored: SlidersHorizontal,
  // Product features
  sales: ShoppingCart,
  expenses: Receipt,
  inventory: Boxes,
  debt: HandCoins,
  reporting: ChartColumn,
  innovation: Lightbulb,
  integrity: Scale,
  excellence: Gem,
  reliability: ShieldCheck,
  accountability: ClipboardCheck,
  // Contact
  email: Mail,
  phone: Phone,
  whatsapp: MessageCircle,
  location: MapPin,
  hours: Clock,
  // Process
  discover: FileSearch,
  define: ClipboardCheck,
  design: PenTool,
  build: Hammer,
  deploy: Rocket,
  support: LifeBuoy,
} satisfies Record<string, LucideIcon>

export type IconName = keyof typeof icons

export function Icon({
  name,
  className = "size-5",
}: {
  name: IconName
  className?: string
}) {
  const Cmp = icons[name]
  return <Cmp className={className} strokeWidth={1.5} aria-hidden="true" />
}
