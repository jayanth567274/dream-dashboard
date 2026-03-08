import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, Target, Award, BarChart3 } from "lucide-react";

const COLORS = ["hsl(250, 85%, 60%)", "hsl(38, 92%, 50%)", "hsl(145, 65%, 42%)", "hsl(0, 75%, 55%)"];

export default function Analytics() {
  const { data: applications = [], isLoading } = useQuery({
    queryKey: ["applications"],
    queryFn: async () => {
      const { data, error } = await supabase.from("applications").select("*").order("date_applied", { ascending: true });
      if (error) throw error;
      return data;
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div><Skeleton className="h-8 w-48 mb-2" /><Skeleton className="h-5 w-72" /></div>
        <div className="grid md:grid-cols-3 gap-5">{[1,2,3].map(i => <Skeleton key={i} className="h-32 rounded-2xl" />)}</div>
        <div className="grid lg:grid-cols-2 gap-6"><Skeleton className="h-80 rounded-2xl" /><Skeleton className="h-80 rounded-2xl" /></div>
      </div>
    );
  }

  const statusData = [
    { name: "Applied", value: applications.filter(a => a.status === "Applied").length },
    { name: "Interview", value: applications.filter(a => a.status === "Interview").length },
    { name: "Offer", value: applications.filter(a => a.status === "Offer").length },
    { name: "Rejected", value: applications.filter(a => a.status === "Rejected").length },
  ];

  const monthlyMap = new Map<string, number>();
  applications.forEach(a => {
    const d = new Date(a.date_applied);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    monthlyMap.set(key, (monthlyMap.get(key) || 0) + 1);
  });
  const monthlyData = Array.from(monthlyMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, count]) => ({ month, applications: count }));

  const total = applications.length;
  const interviewRate = total > 0 ? ((statusData[1].value + statusData[2].value) / total * 100).toFixed(0) : "0";
  const offerRate = total > 0 ? (statusData[2].value / total * 100).toFixed(0) : "0";

  const metricCards = [
    { label: "Total Applications", value: total, icon: BarChart3, color: "primary" },
    { label: "Interview Rate", value: `${interviewRate}%`, icon: TrendingUp, color: "accent" },
    { label: "Offer Rate", value: `${offerRate}%`, icon: Award, color: "success" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground mt-1">Insights into your job search progress</p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {metricCards.map((m, i) => (
          <motion.div
            key={m.label}
            className="card-elevated rounded-2xl p-6 group"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -2 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 ${
                m.color === "accent" ? "bg-accent/10 text-accent shadow-accent/10" :
                m.color === "success" ? "bg-success/10 text-success shadow-success/10" :
                "bg-primary/10 text-primary shadow-primary/10"
              }`}>
                <m.icon className="w-5 h-5" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-medium mb-1">{m.label}</p>
            <p className="text-4xl font-bold tracking-tight">{m.value}</p>
          </motion.div>
        ))}
      </div>

      {total === 0 ? (
        <div className="text-center py-20 text-muted-foreground border-2 border-dashed border-border rounded-2xl bg-muted/30">
          <Target className="w-10 h-10 mx-auto mb-3 text-muted-foreground/50" />
          <p className="font-medium mb-1">No data yet</p>
          <p className="text-sm">Add applications to see analytics here.</p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="card-elevated rounded-2xl overflow-hidden">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" /> Applications Per Month
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-2">
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(250, 85%, 60%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(250, 85%, 60%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.5} />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        background: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: 12,
                        fontSize: 12,
                        boxShadow: "0 4px 20px -4px hsl(var(--foreground) / 0.1)",
                      }}
                    />
                    <Area type="monotone" dataKey="applications" stroke="hsl(250, 85%, 60%)" strokeWidth={2.5} fill="url(#colorApps)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="card-elevated rounded-2xl overflow-hidden">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <Target className="w-5 h-5 text-accent" /> Status Distribution
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-2">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusData.filter(s => s.value > 0)}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={4}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                      strokeWidth={0}
                    >
                      {statusData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: 12,
                        fontSize: 12,
                        boxShadow: "0 4px 20px -4px hsl(var(--foreground) / 0.1)",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap justify-center gap-4 mt-2">
                  {statusData.filter(s => s.value > 0).map((s, i) => (
                    <div key={s.name} className="flex items-center gap-2 text-sm">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                      <span className="text-muted-foreground">{s.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      )}
    </div>
  );
}
