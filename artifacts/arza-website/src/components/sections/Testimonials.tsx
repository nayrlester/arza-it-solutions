import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "CTO",
    company: "NovaTech Global",
    content: "ARZA IT SOLUTIONS transformed our legacy monolith into a microservices architecture in 6 months — ahead of schedule and under budget. Their engineers write code like they own the product. The quality is simply unmatched in our 15 years of outsourcing.",
    rating: 5,
    initial: "SM",
    gradient: "from-blue-500 to-cyan-400"
  },
  {
    name: "David Chen",
    role: "VP Engineering",
    company: "Meridian Financial",
    content: "We evaluated 12 firms before choosing ARZA. Three years in, they've delivered five major platforms, including our core trading infrastructure. Their security-first approach and uptime record are the reason we sleep at night. A true strategic partner.",
    rating: 5,
    initial: "DC",
    gradient: "from-violet-500 to-purple-400"
  },
  {
    name: "Priya Sharma",
    role: "Head of Digital",
    company: "Apex Health Systems",
    content: "Building a HIPAA-compliant telehealth platform felt daunting. ARZA made it seamless — from architecture review to launch in 8 months. 500K patients are now using what they built. Their attention to compliance and UX simultaneously is rare.",
    rating: 5,
    initial: "PS",
    gradient: "from-emerald-500 to-teal-400"
  },
  {
    name: "Marcus Webb",
    role: "CEO",
    company: "LogiCorp International",
    content: "Our supply chain platform needed to track a million shipments daily across 15 countries. ARZA architected a system that does exactly that, with sub-second response times globally. They're the only vendor who actually understood our complexity.",
    rating: 5,
    initial: "MW",
    gradient: "from-rose-500 to-pink-400"
  }
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<number>(1);

  const navigate = (dir: number) => {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-50 rounded-full blur-[100px] pointer-events-none opacity-60" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-violet-50 rounded-full blur-[100px] pointer-events-none opacity-60" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm mb-2 block">Client Voices</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            What Our Clients <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-violet-500">Say</span>
          </h2>
          <p className="text-slate-500 text-lg">
            Words from the enterprise leaders who've trusted us with their most critical systems.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 60 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="light-card rounded-3xl p-8 md:p-12 relative"
              >
                <Quote className="absolute top-8 right-8 w-10 h-10 text-slate-100 md:w-14 md:h-14" />
                <div className="flex mb-6">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 text-lg md:text-xl leading-relaxed mb-8 italic relative z-10">
                  "{testimonials[current].content}"
                </p>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonials[current].gradient} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                    {testimonials[current].initial}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">{testimonials[current].name}</div>
                    <div className="text-sm text-slate-500">{testimonials[current].role}, {testimonials[current].company}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-blue-600" : "w-2 bg-slate-300"}`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => navigate(-1)}
                className="w-10 h-10 rounded-full light-card flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                data-testid="testimonial-prev"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigate(1)}
                className="w-10 h-10 rounded-full light-card flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                data-testid="testimonial-next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
