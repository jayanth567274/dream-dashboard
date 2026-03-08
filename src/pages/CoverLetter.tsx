import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Copy, Download, Sparkles, Wand2 } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export default function CoverLetter() {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [letter, setLetter] = useState("");
  const [generating, setGenerating] = useState(false);

  const generate = async (e: React.FormEvent) => {
    e.preventDefault();
    setGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-cover-letter", {
        body: { company, role, jobDescription: jobDesc },
      });
      if (error) throw error;
      if (data.error) throw new Error(data.error);
      setLetter(data.letter);
      toast.success("Cover letter generated!");
    } catch (e: any) {
      toast.error(e.message || "Generation failed");
    } finally {
      setGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(letter);
    toast.success("Copied to clipboard");
  };

  const downloadFile = () => {
    const blob = new Blob([letter], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cover-letter-${company.toLowerCase().replace(/\s+/g, "-")}.txt`;
    a.click();
    toast.success("Downloaded!");
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">AI Cover Letter Generator</h1>
        <p className="text-muted-foreground mt-1">Generate a tailored cover letter in seconds</p>
      </div>

      <Card className="card-elevated rounded-2xl overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />
        <CardContent className="p-6 sm:p-8">
          <form onSubmit={generate} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Company Name</Label>
                <Input value={company} onChange={e => setCompany(e.target.value)} placeholder="e.g. Stripe" required className="h-11 rounded-xl" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium">Job Role</Label>
                <Input value={role} onChange={e => setRole(e.target.value)} placeholder="e.g. Senior Frontend Engineer" required className="h-11 rounded-xl" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">Job Description</Label>
              <Textarea value={jobDesc} onChange={e => setJobDesc(e.target.value)} placeholder="Paste the job description here..." rows={6} required className="rounded-xl resize-none" />
            </div>
            <Button type="submit" disabled={generating} className="gap-2 h-11 rounded-xl font-semibold glow-subtle">
              <Wand2 className="w-4 h-4" />
              {generating ? "Generating with AI..." : "Generate Cover Letter"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {letter && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Card className="card-elevated rounded-2xl overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" /> Generated Cover Letter
              </CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={copyToClipboard} className="rounded-xl gap-1.5"><Copy className="w-3.5 h-3.5" /> Copy</Button>
                <Button variant="outline" size="sm" onClick={downloadFile} className="rounded-xl gap-1.5"><Download className="w-3.5 h-3.5" /> Download</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="whitespace-pre-wrap text-sm leading-relaxed bg-muted/30 p-6 sm:p-8 rounded-xl border border-border/60">{letter}</div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
