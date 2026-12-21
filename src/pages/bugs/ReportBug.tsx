import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Bug, CheckCircle2, ChevronRight, Info, Laptop, Layers, Mail, MapPin, Shield, Compass, Code, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import PageTransition from "@/components/PageTransition";

const INBOX = "support@anoneurx.com";
const PRODUCTS = ["Black Wall OS", "Black Link", "Authenticator", "LYNX", "ATLAS", "Website", "Other"];
/** /blackwall -> "Black Wall OS" */
const PRODUCT_IDS: Record<string, string> = {
  blackwall: "Black Wall OS", blacklink: "Black Link", authenticator: "Authenticator", lynx: "LYNX", atlas: "ATLAS",
};
const KINDS = ["Bug", "Idea", "Other feedback"];

const fieldClass = "bg-white/5 border-white/10 backdrop-blur-md rounded-[5px] text-white placeholder:text-gray-500 focus:border-primary/50 text-sm";
const labelClass = "text-[11px] uppercase font-bold text-gray-400 tracking-widest ml-1";

const ReportBug = () => {
  const params = useParams<{ product: string }>();
  const [product, setProduct] = useState(PRODUCT_IDS[params.product?.toLowerCase() ?? ""] ?? "");
  const [kind, setKind] = useState(KINDS[0]);
  /** The prepared email, once the form is filled in. */
  const [mail, setMail] = useState<string | null>(null);

  const isBlackwall = product === "Black Wall OS";
  const isBug = kind === "Bug";

  // There is no feedback API, so the report is sent from the visitor's own email app.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const version = String(form.get("version") ?? "").trim();
    const subject = `[${product}] ${kind}: ${String(form.get("title")).trim()}`;
    const body = `Product: ${product}\n${version ? `Version: ${version}\n` : ""}\n${String(form.get("description")).trim()}`;
    const url = `mailto:${INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMail(url);
    window.location.href = url;
  };

  const productInfo = isBlackwall ? {
    title: "Black Wall OS Intelligence",
    description: "Provide system-level diagnostics for kernel-level bugs.",
    tips: [
      { icon: Code, text: "Include kernel panic logs or stack traces if available." },
      { icon: Activity, text: "Specify the hardware environment and driver versions." },
      { icon: Shield, text: "Note any security policy violations or firewall issues." }
    ],
    accent: "text-blue-400"
  } : {
    title: "Product Insights",
    description: "Help us track down what went wrong and where.",
    tips: [
      { icon: Laptop, text: "Export console logs (F12) for rendering or JS errors." },
      { icon: Compass, text: "Specify the URL where the misbehavior occurred." },
      { icon: Activity, text: "Note any conflicting extensions or proxy settings." }
    ],
    accent: "text-blue-400"
  };

  return (
    <PageTransition>
      <div className="section-padding min-h-screen flex items-center justify-center">
        <div className="container-responsive max-w-5xl">
          <AnimatePresence mode="wait">
            {mail ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full flex justify-center"
              >
                <Card className="bg-white/5 backdrop-blur-xl border-white/10 rounded-[5px] text-center p-12 max-w-md shadow-2xl">
                  <div className="h-20 w-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 className="h-10 w-10 text-emerald-400" />
                  </div>
                  <CardTitle className="text-3xl font-bold text-white mb-3 tracking-tight">One last step</CardTitle>
                  <CardDescription className="text-gray-400 mb-10 leading-relaxed text-sm">
                    Your message is ready in your email app. Press send there and it goes to our team. If nothing
                    opened, write to <a href={mail} className="text-white underline">{INBOX}</a>.
                  </CardDescription>
                  <Button variant="glass" onClick={() => setMail(null)} className="w-full h-14 rounded-[5px] text-sm font-bold transition-all">
                    Send more feedback
                  </Button>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid lg:grid-cols-2 gap-8 items-stretch"
              >
                {/* Form Card */}
                <Card className="bg-white/5 backdrop-blur-xl border-white/10 rounded-[5px] overflow-hidden shadow-2xl flex flex-col">
                  <form onSubmit={handleSubmit} className="flex flex-col h-full">
                    <CardHeader className="bg-white/5 border-b border-white/10 px-8 py-6">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <h1 className="text-lg font-bold text-white uppercase tracking-widest flex items-center gap-2">
                            <Bug className={`h-5 w-5 text-blue-400`} />
                            Send feedback
                          </h1>
                          <CardDescription className="text-xs text-gray-400">
                            Report a bug or tell us what to improve.
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="p-8 space-y-6 flex-1">
                      <div className="grid gap-6 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="kind" className={labelClass}>Type</Label>
                          <select id="kind" value={kind} onChange={(e) => setKind(e.target.value)} className={`h-12 w-full border px-3 [color-scheme:dark] ${fieldClass}`}>
                            {KINDS.map((k) => <option key={k} className="bg-neutral-900">{k}</option>)}
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="product" className={labelClass}>Product</Label>
                          <select id="product" required value={product} onChange={(e) => setProduct(e.target.value)} className={`h-12 w-full border px-3 [color-scheme:dark] ${fieldClass}`}>
                            <option value="" disabled className="bg-neutral-900">Choose a product</option>
                            {PRODUCTS.map((p) => <option key={p} className="bg-neutral-900">{p}</option>)}
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="title" className={labelClass}>Summary</Label>
                        <Input id="title" name="title" required maxLength={150} placeholder={isBug ? "Briefly say what failed" : "Your feedback in one line"} className={`h-12 ${fieldClass}`} />
                      </div>

                      {isBug && (
                        <div className="space-y-2">
                          <Label htmlFor="version" className={labelClass}>Version (optional)</Label>
                          <Input id="version" name="version" maxLength={60} placeholder="e.g. v2.0.4" className={`h-12 ${fieldClass}`} />
                        </div>
                      )}

                      <div className="space-y-2">
                        <Label htmlFor="description" className={labelClass}>{isBug ? "Steps to reproduce" : "Details"}</Label>
                        <Textarea id="description" name="description" required rows={6} maxLength={1500} placeholder={isBug ? "What did you do, what happened, and what did you expect?" : "Tell us more"} className={`resize-none leading-relaxed ${fieldClass}`} />
                      </div>
                    </CardContent>

                    <CardFooter className="px-8 pb-10 pt-4">
                      <Button
                        type="submit"
                        className={`w-full h-14 bg-blue-600 hover:bg-blue-500 text-white rounded-[5px] font-bold text-sm transition-all group shadow-xl`}
                      >
                        <span className="flex items-center gap-2">
                          Continue in email
                          <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </Button>
                    </CardFooter>
                  </form>
                </Card>

                {/* Info Card */}
                <div className="flex flex-col gap-8">
                  <Card className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[5px] p-8 flex-1">
                    <CardHeader className="p-0 mb-8">
                      <CardTitle className="text-2xl font-bold text-white uppercase tracking-tighter mb-2">{productInfo.title}</CardTitle>
                      <CardDescription className="text-gray-400 text-sm leading-relaxed">
                        {productInfo.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0 space-y-6">
                      {productInfo.tips.map((tip, i) => (
                        <div key={i} className="flex items-start gap-4 group">
                          <div className={`mt-1 p-2 rounded-lg bg-white/5 border border-white/10 ${productInfo.accent} transition-colors group-hover:bg-white/10`}>
                            <tip.icon className="h-4 w-4" />
                          </div>
                          <p className="text-xs text-gray-400 leading-relaxed pt-1 group-hover:text-gray-300 transition-colors">
                            {tip.text}
                          </p>
                        </div>
                      ))}
                    </CardContent>
                    <div className="mt-12 pt-8 border-t border-white/10">
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-4">Urgent Inquiries</p>
                      <div className="grid gap-4">
                        <div className="flex items-center gap-3 group cursor-pointer">
                          <div className="p-2 rounded-full bg-white/5 border border-white/10 group-hover:bg-white/10 transition-all text-blue-400">
                            <Mail className="h-4 w-4" />
                          </div>
                          <span className="text-xs text-gray-400">securityops@anoneurx.com</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  );
};

export default ReportBug;
