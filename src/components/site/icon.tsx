import {
  Bot,
  BrainCircuit,
  Briefcase,
  Building2,
  Code2,
  Factory,
  GraduationCap,
  HeartPulse,
  Layers,
  Printer,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Utensils,
  BarChart3,
  MonitorSmartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const registry: Record<string, LucideIcon> = {
  bot: Bot,
  workflow: Workflow,
  "code-2": Code2,
  sparkles: Sparkles,
  layers: Layers,
  "bar-chart-3": BarChart3,
  "monitor-smartphone": MonitorSmartphone,
  utensils: Utensils,
  "heart-pulse": HeartPulse,
  "building-2": Building2,
  "graduation-cap": GraduationCap,
  "shopping-bag": ShoppingBag,
  factory: Factory,
  briefcase: Briefcase,
  "brain-circuit": BrainCircuit,
  printer: Printer,
  "shield-check": ShieldCheck,
};

export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Cmp = registry[name] ?? Bot;
  return <Cmp className={className} aria-hidden="true" />;
}
