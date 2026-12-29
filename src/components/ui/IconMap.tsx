import React from "react";
import {
  Database,
  Users,
  Globe,
  Cpu,
  Megaphone,
  LineChart,
  Factory,
  Fuel,
  HeartPulse,
  Store,
  ShoppingBag,
  GraduationCap,
  Building2,
  Truck,
  Briefcase,
  Rocket,
  Sparkles,
  ShieldCheck,
  Handshake,
  Eye,
  Target,
  TrendingUp,
  Layers,
  type LucideProps,
} from "lucide-react";

const iconRegistry: Record<string, React.ComponentType<LucideProps>> = {
  Database,
  Users,
  Globe,
  Cpu,
  Megaphone,
  LineChart,
  Factory,
  Fuel,
  HeartPulse,
  Store,
  ShoppingBag,
  GraduationCap,
  Building2,
  Truck,
  Briefcase,
  Rocket,
  Sparkles,
  ShieldCheck,
  Handshake,
  Eye,
  Target,
  TrendingUp,
  Layers,
};

interface DynamicIconProps extends LucideProps {
  name: string;
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const IconComponent = iconRegistry[name] || Layers;
  return <IconComponent {...props} />;
}
