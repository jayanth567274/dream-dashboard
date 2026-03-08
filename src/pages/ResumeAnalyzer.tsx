import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Upload, FileText, CheckCircle, AlertTriangle, Lightbulb, Loader2, X } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.mjs",
  import.meta.url
).toString();

interface AnalysisResult {
  score: number;
  strengths: string[];
  improvements: string[];
  keywords: string[];
}

async function extractTextFromPdf(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const pages: string[] = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    pages.push(content.items.map((item: any) => item.str).join(" "));
  }
  return pages.join("\n\n");
}

export default function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const processFile = useCallback(async (f: File) => {
    if (f.type !== "application/pdf") {
      toast.error("Please upload a PDF file");
      return;
    }
    if (f.size > 10 * 1024 * 1024) {
      toast.error("File too large. Max 10MB.");
      return;
    }
    setFile(f);
    setResult(null);
    setExtracting(true);
    try {
      const text = await extractTextFromPdf(f);
      if (!text.trim()) {
        toast.error("Could not extract text. The PDF may be scanned/image-based.");
        setResumeText("");
      } else {
        setResumeText(text);
        toast.success(`Extracted ${text.length.toLocaleString()} characters from PDF`);
      }
    } catch (err) {
      console.error("PDF extraction error:", err);
      toast.error("Failed to read PDF.");
      setResumeText("");
    } finally {
      setExtracting(false);
    }
  }, []);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) processFile(f);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f) processFile(f);
  }, [processFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const clearFile = () => {
    setFile(null);
    setResumeText("");
    setResult(null);
  };

  const analyze = async () => {
    const text = resumeText.trim();
    if (!text) {
      toast.error("Please upload a PDF to analyze");
      return;
    }
    setAnalyzing(true);
    try {
      const { data, error } = await supabase.functions.invoke("analyze-resume", {
        body: { resumeText: text },
      });
      if (error) throw error;
      if (data.error) throw new Error(data.error);
      setResult(data);
      toast.success("Analysis complete!");
    } catch (e: any) {
      toast.error(e.message || "Analysis failed");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold">AI Resume Analyzer</h1>
        <p className="text-muted-foreground">Upload your resume PDF and get AI-powered ATS feedback</p>
      </div>

      <Card
        className={`border-2 border-dashed transition-colors ${
          dragOver ? "border-primary bg-primary/5" : "border-border"
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <CardContent className="p-8">
          <input type="file" accept=".pdf" onChange={handleUpload} className="hidden" id="resume-upload" />

          {extracting ? (
            <div className="flex flex-col items-center gap-3 text-center">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
              <p className="font-medium">Extracting text from PDF...</p>
            </div>
          ) : file ? (
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="relative">
                <FileText className="w-12 h-12 text-primary" />
                <button
                  onClick={clearFile}
                  className="absolute -top-2 -right-2 p-0.5 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="font-medium">{file.name}</p>
              <p className="text-sm text-muted-foreground">{(file.size / 1024).toFixed(0)} KB</p>
              {resumeText && (
                <>
                  <p className="text-sm text-success">✓ {resumeText.length.toLocaleString()} characters extracted</p>
                  <details className="w-full text-sm">
                    <summary className="cursor-pointer text-muted-foreground hover:text-foreground">Preview extracted text</summary>
                    <pre className="mt-2 p-3 rounded-lg bg-muted/50 border border-border text-xs whitespace-pre-wrap max-h-48 overflow-y-auto text-left">
                      {resumeText.substring(0, 2000)}{resumeText.length > 2000 ? "..." : ""}
                    </pre>
                  </details>
                </>
              )}
            </div>
          ) : (
            <label htmlFor="resume-upload" className="cursor-pointer block">
              <div className="flex flex-col items-center gap-3 text-center">
                <Upload className="w-12 h-12 text-muted-foreground" />
                <p className="font-medium">
                  {dragOver ? "Drop your PDF here" : "Drag & drop your resume PDF here"}
                </p>
                <p className="text-sm text-muted-foreground">or click to browse · PDF files only, max 10MB</p>
              </div>
            </label>
          )}

          {file && resumeText && !result && (
            <Button className="mt-6 w-full" onClick={analyze} disabled={analyzing}>
              {analyzing ? "Analyzing with AI..." : "Analyze Resume"}
            </Button>
          )}
        </CardContent>
      </Card>

      {result && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <Card>
            <CardHeader><CardTitle className="text-lg">ATS Score</CardTitle></CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="text-5xl font-bold gradient-text">{result.score}</div>
                <div className="flex-1">
                  <Progress value={result.score} className="h-3" />
                  <p className="text-sm text-muted-foreground mt-2">
                    {result.score >= 80 ? "Excellent" : result.score >= 60 ? "Good, but room for improvement" : "Needs significant improvement"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2"><CheckCircle className="w-5 h-5 text-success" /> Strengths</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {result.strengths.map((s, i) => (
                    <li key={i} className="text-sm flex gap-2"><span className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 shrink-0" />{s}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-warning" /> Improvements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {result.improvements.map((s, i) => (
                    <li key={i} className="text-sm flex gap-2"><span className="w-1.5 h-1.5 rounded-full bg-warning mt-1.5 shrink-0" />{s}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2"><Lightbulb className="w-5 h-5 text-primary" /> Suggested Keywords</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {result.keywords.map((k) => (
                  <span key={k} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">{k}</span>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
