import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CalendarDays } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-violet-600/10 to-background pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEuNSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA0KSIvPjwvc3ZnPg==')] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="inline-block py-1 px-4 rounded-full bg-white/5 border border-white/10 text-primary font-semibold text-sm mb-6">
            Start Your Transformation Today
          </span>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            Ready to Build Something{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400">
              Extraordinary?
            </span>
          </h2>
          
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            From a 15-minute discovery call to full enterprise engagement — every great project starts with a conversation. Let's build the system your business deserves.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="w-full sm:w-auto h-14 px-8 text-lg bg-gradient-to-r from-primary to-violet-600 hover:opacity-90 border-0 text-white font-semibold shadow-[0_0_30px_rgba(37,99,235,0.4)] group"
              data-testid="cta-get-started"
            >
              Get Started Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto h-14 px-8 text-lg font-semibold border-white/20 hover:bg-white/5 text-white group"
              data-testid="cta-book-consultation"
            >
              <CalendarDays className="mr-2 w-5 h-5" />
              Book a Free Consultation
            </Button>
          </div>

          <div className="mt-10 flex items-center justify-center gap-8 text-sm text-slate-400">
            <span>No commitment required</span>
            <span className="w-1 h-1 rounded-full bg-slate-600" />
            <span>Response within 24 hours</span>
            <span className="w-1 h-1 rounded-full bg-slate-600" />
            <span>Free discovery call</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
