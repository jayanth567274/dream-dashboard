import { Briefcase, CalendarCheck, Trophy, XCircle, TrendingUp, ArrowUpRight } from "lucide-react";
import { StatsCard } from "@/components/StatsCard";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const statusColors: Record<string, string> = {
  Applied: "bg-primary/10 text-primary border-primary/20",
  Interview: "bg-warning/10 text-warning border-warning/20",
  Offer: "bg-success/10 text-success border-success/20",
  Rejected: "bg-destructive/10 text-destructive border-destructive/20",
};

export default function Dashboard() {
  const { data: applications = [], isLoading: appsLoading } = useQuery({
    queryKey: ["applications"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("applications")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const { data: interviews = [], isLoading: intLoading } = useQuery({
    queryKey: ["interviews"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("interviews")
        .select("*")
        .gte("interview_date", new Date().toISOString())
        .order("interview_date", { ascending: true })
        .limit(5);
      if (error) throw error;
      return data;
    },
  });

  const stats = {
    total: applications.length,
    interviews: applications.filter(a => a.status === "Interview").length,
    offers: applications.filter(a => a.status === "Offer").length,
    rejected: applications.filter(a => a.status === "Rejected").length,
  };

  if (appsLoading || intLoading) {
    return (
      <div className="space-y-8">
        <div><Skeleton className="h-8 w-48 mb-2" /><Skeleton className="h-5 w-72" /></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1,2,3,4].map(i => <Skeleton key={i} className="h-32 rounded-2xl" />)}
        </div>
        <Skeleton className="h-72 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of your job search progress</p>
        </div>
        <Button asChild size="sm" className="gap-1.5 glow-subtle font-medium">
          <Link to="/applications">
            <TrendingUp className="w-4 h-4" /> View All
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatsCard title="Total Applications" value={stats.total} icon={Briefcase} color="primary" />
        <StatsCard title="Interviews" value={stats.interviews} icon={CalendarCheck} color="warning" />
        <StatsCard title="Offers" value={stats.offers} icon={Trophy} color="success" />
        <StatsCard title="Rejected" value={stats.rejected} icon={XCircle} color="destructive" />
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.4 }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold tracking-tight">Recent Applications</h2>
          {applications.length > 6 && (
            <Link to="/applications" className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
              See all <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
        {applications.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground border-2 border-dashed border-border rounded-2xl bg-muted/30">
            <Briefcase className="w-10 h-10 mx-auto mb-3 text-muted-foreground/50" />
            <p className="font-medium mb-1">No applications yet</p>
            <p className="text-sm">Go to Applications to add your first one!</p>
          </div>
        ) : (
          <div className="card-elevated rounded-2xl overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead className="font-semibold">Company</TableHead>
                  <TableHead className="font-semibold">Role</TableHead>
                  <TableHead className="hidden md:table-cell font-semibold">Location</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="hidden sm:table-cell font-semibold">Date Applied</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {applications.slice(0, 6).map((app) => (
                  <TableRow key={app.id} className="hover:bg-muted/20 transition-colors">
                    <TableCell className="font-semibold">{app.company}</TableCell>
                    <TableCell className="text-muted-foreground">{app.role}</TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">{app.location}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`${statusColors[app.status]} font-medium`}>{app.status}</Badge>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-muted-foreground text-sm">{app.date_applied}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </motion.div>

      {interviews.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.4 }}>
          <h2 className="text-lg font-bold tracking-tight mb-4">Upcoming Interviews</h2>
          <div className="grid gap-3">
            {interviews.map((iv, i) => (
              <motion.div
                key={iv.id}
                className="card-interactive rounded-2xl p-5 flex items-center justify-between"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shadow-lg shadow-primary/10">
                    <CalendarCheck className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">{iv.company} — {iv.role}</p>
                    <p className="text-sm text-muted-foreground mt-0.5">{new Date(iv.interview_date).toLocaleString()}</p>
                  </div>
                </div>
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 font-medium">{iv.interview_type}</Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
