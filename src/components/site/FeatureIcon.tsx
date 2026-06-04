import {
  Brain,
  Users,
  Mic,
  Sprout,
  Zap,
  Bot,
  Lightbulb,
  Globe,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  brain: Brain,
  users: Users,
  mic: Mic,
  sprout: Sprout,
  zap: Zap,
  bot: Bot,
  lightbulb: Lightbulb,
  globe: Globe,
};

export function FeatureIcon({ name, size = 22 }: { name: string; size?: number }) {
  const Icon = ICON_MAP[name] ?? Lightbulb;
  return (
    <div className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
      <Icon size={size} strokeWidth={1.75} />
    </div>
  );
}
