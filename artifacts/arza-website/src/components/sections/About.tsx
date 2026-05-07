import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function About() {
  return (
    <section id="about" className="py-24 bg-card/30 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-2 block">About ARZA</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Building the Future of Enterprise Technology
            </h2>
            <p className="text-slate-300 text-lg mb-6 leading-relaxed">
              Since 2018, ARZA IT SOLUTIONS has been the strategic partner for ambitious enterprises and fast-growing startups. We combine Silicon Valley engineering standards with deep industry expertise to build systems that scale, perform, and dominate.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                "Global talent pool of top-tier engineers",
                "Agile methodologies tailored for enterprise scale",
                "Uncompromising focus on security and performance",
                "Long-term strategic partnership approach"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary w-5 h-5 flex-shrink-0" />
                  <span className="text-slate-300">{item}</span>
                </div>
              ))}
            </div>
            
            <Button className="bg-white text-background hover:bg-slate-200 font-semibold px-6 py-6 group">
              Learn More About Us
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass-card rounded-2xl p-2 relative z-10 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-violet-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="aspect-[4/3] rounded-xl bg-card flex flex-col items-center justify-center p-8 text-center relative overflow-hidden border border-white/5">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGwyMCAyME0yMCAwbC0yMCAyMCIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDIpIiBmaWxsPSJub25lIi8+PC9zdmc+')] opacity-30" />
                
                <div className="grid grid-cols-2 gap-4 w-full relative z-10">
                  <div className="glass-card p-6 rounded-xl flex flex-col items-center justify-center">
                    <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-2">2018</span>
                    <span className="text-sm text-slate-400 uppercase tracking-wider font-semibold">Founded</span>
                  </div>
                  <div className="glass-card p-6 rounded-xl flex flex-col items-center justify-center">
                    <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 mb-2">200+</span>
                    <span className="text-sm text-slate-400 uppercase tracking-wider font-semibold">Projects</span>
                  </div>
                  <div className="glass-card p-6 rounded-xl flex flex-col items-center justify-center">
                    <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 mb-2">99%</span>
                    <span className="text-sm text-slate-400 uppercase tracking-wider font-semibold">Retention</span>
                  </div>
                  <div className="glass-card p-6 rounded-xl flex flex-col items-center justify-center">
                    <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-400 mb-2">24/7</span>
                    <span className="text-sm text-slate-400 uppercase tracking-wider font-semibold">Support</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-primary to-violet-600 rounded-full blur-[40px] opacity-50" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-tr from-cyan-500 to-blue-500 rounded-full blur-[50px] opacity-40" />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
