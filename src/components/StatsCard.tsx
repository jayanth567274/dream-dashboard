import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  color?: string;
}

const iconBgMap: Record<string, string> = {
  primary: "bg-primary/10 text-primary shadow-primary/10",
  accent: "bg-accent/10 text-accent shadow-accent/10",
  warning: "bg-warning/10 text-warning shadow-warning/10",
  destructive: "bg-destructive/10 text-destructive shadow-destructive/10",
  success: "bg-success/10 text-success shadow-success/10",
};

export function StatsCard({ title, value, icon: Icon, trend, color = "primary" }: StatsCardProps) {
  const bg = iconBgMap[color] || iconBgMap.primary;
  return (
    <motion.div
      className="card-elevated rounded-2xl p-6 group"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
      whileHover={{ y: -2 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-lg ${bg} transition-transform duration-300 group-hover:scale-110`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <span className="text-xs font-medium text-success bg-success/10 px-2 py-0.5 rounded-full">{trend}</span>
        )}
      </div>
      <p className="text-sm text-muted-foreground font-medium mb-1">{title}</p>
      <p className="text-3xl font-bold tracking-tight">{value}</p>
    </motion.div>
  );
}
