/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Shield, AlertTriangle, CheckCircle, Info, Search, MessageSquare, Phone, Briefcase, AlertCircle, Loader2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { analyzeFraud, FraudAnalysisResult } from "@/services/gemini";
import { cn } from "@/lib/utils";

export default function App() {
  const [input, setInput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<FraudAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    
    setIsAnalyzing(true);
    setError(null);
    setResult(null);
    
    try {
      const analysis = await analyzeFraud(input);
      setResult(analysis);
    } catch (err) {
      setError("Something went wrong with the analysis. Please try again.");
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case "Safe": return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
      case "Suspicious": return "text-amber-400 bg-amber-400/10 border-amber-400/20";
      case "Highly Dangerous": return "text-red-400 bg-red-400/10 border-red-400/20";
      default: return "text-slate-400 bg-slate-400/10 border-slate-400/20";
    }
  };

  const getScoreColor = (score: number) => {
    if (score <= 3) return "bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]";
    if (score <= 7) return "bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]";
    return "bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]";
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] font-sans text-slate-100 relative overflow-hidden">
      {/* Background Watermark/Pattern */}
      <div className="absolute inset-0 circuit-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#0A0E1A]/60 backdrop-blur-xl box-border">
        <div className="container mx-auto flex h-20 items-center justify-between px-6 w-full box-border">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8A2BE2] to-[#4B0082] text-white shadow-[0_0_20px_rgba(138,43,226,0.4)]">
              <Shield className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-[var(--font-size-h3)] font-black tracking-tighter text-white leading-none">SAFEGUARD AI</h1>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-purple-400">West Africa Security Protocol</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-bold text-slate-400 hover:text-purple-400 transition-colors uppercase tracking-widest">Protocol</a>
            <a href="#" className="text-sm font-bold text-slate-400 hover:text-purple-400 transition-colors uppercase tracking-widest">Database</a>
            <Button variant="outline" size="sm" className="rounded-xl border-purple-500/30 text-purple-400 hover:bg-purple-500/10 hover:border-purple-500 font-bold uppercase tracking-widest px-6">
              Report Threat
            </Button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto max-w-6xl px-6 py-12 md:py-20 relative z-10 w-full box-border">
        <div className="flex flex-col lg:flex-row gap-10 w-full box-border">
          {/* Left Column: Input */}
          <div className="flex-[7] w-full box-border space-y-8">
            <section className="w-full box-border">
              <div className="mb-10">
                <Badge className="mb-4 bg-purple-500/10 text-purple-400 border-purple-500/20 px-4 py-1 rounded-full font-bold uppercase tracking-widest text-[10px]">
                  System Active
                </Badge>
                <h2 className="text-[var(--font-size-h1)] font-black tracking-tighter text-white mb-4 leading-tight">
                  Analyze <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Threats</span>
                </h2>
                <p className="text-slate-400 text-lg max-w-xl leading-relaxed">
                  Deploy SafeGuard AI to scan for social engineering, MoMo fraud, and regional scams across West Africa.
                </p>
              </div>

              <Card className="glass border-white/10 overflow-hidden rounded-3xl group">
                <CardContent className="p-0">
                  <Textarea
                    placeholder="Paste suspicious message or transcript here..."
                    className="min-h-[280px] border-none focus-visible:ring-0 resize-none p-8 text-xl placeholder:text-slate-600 bg-transparent text-white glow-input"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                  />
                </CardContent>
                <CardFooter className="bg-white/[0.02] border-t border-white/5 p-6 flex justify-between items-center">
                  <div className="flex gap-4">
                    <Button variant="ghost" size="icon" className="text-slate-500 hover:text-purple-400 hover:bg-purple-500/10 rounded-xl transition-all">
                      <MessageSquare className="h-6 w-6" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-slate-500 hover:text-purple-400 hover:bg-purple-500/10 rounded-xl transition-all">
                      <Phone className="h-6 w-6" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-slate-500 hover:text-purple-400 hover:bg-purple-500/10 rounded-xl transition-all">
                      <Briefcase className="h-6 w-6" />
                    </Button>
                  </div>
                  <Button 
                    onClick={handleAnalyze} 
                    disabled={isAnalyzing || !input.trim()}
                    className="cyber-button rounded-2xl px-10 py-6 h-auto text-base shadow-lg active:scale-95"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                        Scanning...
                      </>
                    ) : (
                      <>
                        Initialize Scan
                        <ArrowRight className="ml-3 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </section>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <Card className="border-red-500/20 bg-red-500/10 backdrop-blur-md rounded-2xl">
                    <CardContent className="p-5 flex items-center gap-4 text-red-400">
                      <AlertCircle className="h-6 w-6 shrink-0" />
                      <p className="font-bold">{error}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results Section */}
            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8 w-full box-border"
                >
                  <Card className="glass border-white/10 overflow-hidden rounded-3xl w-full box-border">
                    <div className={cn("h-2 w-full", getScoreColor(result.risk_score))} />
                    <CardHeader className="p-8 pb-4">
                      <div className="flex items-center justify-between mb-6">
                        <Badge variant="outline" className={cn("px-5 py-2 text-xs font-black uppercase tracking-[0.2em] border-2", getVerdictColor(result.verdict))}>
                          {result.verdict}
                        </Badge>
                        <div className="flex flex-col items-end">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Risk Assessment</span>
                          <span className={cn("text-4xl font-black tracking-tighter", result.risk_score > 7 ? "text-red-500" : result.risk_score > 3 ? "text-amber-500" : "text-emerald-500")}>
                            {result.risk_score}<span className="text-lg text-slate-600">/10</span>
                          </span>
                        </div>
                      </div>
                      <CardTitle className="text-[var(--font-size-h2)] font-black text-white mb-4 leading-tight">Intelligence Report</CardTitle>
                      <CardDescription className="text-slate-400 text-lg leading-relaxed font-medium">
                        {result.local_context}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-8 pt-0 space-y-8">
                      {/* Red Flags */}
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-4 flex items-center gap-3">
                          <AlertTriangle className="h-5 w-5 text-amber-500" />
                          Threat Indicators
                        </h4>
                        <div className="grid gap-3">
                          {result.red_flags.map((flag, i) => (
                            <motion.div 
                              key={i}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1 }}
                              className="flex items-center gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/[0.05] text-slate-300 font-medium"
                            >
                              <div className="h-2 w-2 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(138,43,226,0.6)] shrink-0" />
                              {flag}
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Advice */}
                      <div className="p-8 rounded-3xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-white/10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                          <Shield className="h-24 w-24" />
                        </div>
                        <h4 className="text-xs font-black uppercase tracking-[0.2em] text-purple-400 mb-4 flex items-center gap-3">
                          <Info className="h-5 w-5" />
                          Counter-Measure Advice
                        </h4>
                        <p className="text-2xl font-black text-white italic leading-tight">
                          "{result.advice}"
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Info & Education */}
          <div className="flex-[5] w-full box-border space-y-8">
            <Card className="glass border-white/10 rounded-3xl overflow-hidden w-full box-border">
              <CardHeader className="p-8 pb-4">
                <CardTitle className="text-[var(--font-size-h3)] font-black text-white flex items-center gap-3 leading-tight">
                  <Search className="h-6 w-6 text-purple-400" />
                  Threat Database
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-5">
                {[
                  { title: "MoMo 'Wrong Transaction'", region: "Ghana/Nigeria", color: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20", desc: "Scammer calls claiming accidental transfer, demanding immediate refund before verification." },
                  { title: "Fake Bank Alert (SMS)", region: "Nigeria", color: "text-amber-400 bg-amber-400/10 border-amber-400/20", desc: "Professional SMS credit alerts sent without actual balance updates. Common in marketplace fraud." },
                  { title: "Commitment Fee Jobs", region: "Regional", color: "text-purple-400 bg-purple-500/10 border-purple-500/20", desc: "Fake job listings requiring payment for 'processing' or 'uniforms' prior to any interview." },
                  { title: "Emergency Family Scam", region: "Regional", color: "text-red-400 bg-red-400/10 border-red-400/20", desc: "Distress calls impersonating relatives in urgent need of funds for accidents or legal issues." }
                ].map((scam, i) => (
                  <div key={i} className="group p-5 rounded-2xl border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.04] hover:border-white/10 transition-all cursor-default">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-black text-white">{scam.title}</h4>
                      <Badge variant="outline" className={cn("text-[8px] font-black uppercase tracking-widest px-2 py-0.5 border", scam.color)}>
                        {scam.region}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">
                      {scam.desc}
                    </p>
                  </div>
                ))}
              </CardContent>
              <CardFooter className="p-8 pt-0">
                <Button variant="link" className="text-purple-400 p-0 h-auto text-sm font-black uppercase tracking-widest hover:text-white transition-colors">
                  Access Full Archives
                </Button>
              </CardFooter>
            </Card>

            <Card className="bg-gradient-to-br from-[#8A2BE2] to-[#4B0082] text-white rounded-3xl shadow-2xl shadow-purple-900/40 border-none overflow-hidden relative">
              <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <CardHeader className="p-8">
                <CardTitle className="text-xl font-black flex items-center gap-3">
                  <CheckCircle className="h-6 w-6" />
                  Security Protocol
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-5">
                {[
                  "Never disclose OTP or PIN credentials to any external party.",
                  "Verify all financial alerts through official banking applications.",
                  "Exercise extreme caution with unsolicited high-urgency requests."
                ].map((tip, i) => (
                  <div key={i} className="flex gap-4 text-sm font-bold leading-relaxed">
                    <div className="h-6 w-6 rounded-lg bg-white/20 flex items-center justify-center shrink-0 text-[10px] font-black">0{i+1}</div>
                    <p>{tip}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-black/20 py-16 relative z-10">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-6 opacity-40">
            <Shield className="h-6 w-6 text-purple-500" />
            <span className="text-xl font-black tracking-tighter text-white">SAFEGUARD AI</span>
          </div>
          <p className="text-sm text-slate-500 max-w-lg mx-auto font-medium leading-relaxed">
            SafeGuard AI utilizes neural network analysis to identify social engineering patterns. 
            Always cross-reference financial data through verified institutional channels.
          </p>
          <div className="mt-10 flex justify-center gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600">
            <a href="#" className="hover:text-purple-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
