import { Bug, Code, Palette } from "lucide-react"
import { useEffect, useRef, useState } from "react";

// tiny count-up hook (no extra libs)
function useCountUp({ end, duration = 1200, start = false }) {
  const [val, setVal] = useState(0);
  const rafRef = useRef(null);
  const t0Ref = useRef(null);

  useEffect(() => {
    if (!start) return;

    const step = (t) => {
      if (!t0Ref.current) t0Ref.current = t;
      const p = Math.min((t - t0Ref.current) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      setVal(Math.round(end * eased));
      if (p < 1) rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [end, duration, start]);

  return val;
}

export const AboutSection = () => {
    const boxRef = useRef(null);
  const [shouldStart, setShouldStart] = useState(false);
  const startedRef = useRef(false); // guard against StrictMode double-mount

  // Start the animation once when the strip enters the viewport
  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          setShouldStart(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    if (boxRef.current) io.observe(boxRef.current);
    return () => io.disconnect();
  }, []);

  const projects = useCountUp({ end: 50, start: shouldStart });
  const satisfaction = useCountUp({ end: 100, start: shouldStart });
  const clients = useCountUp({ end: 10, start: shouldStart });

    return (
        <section id="about" className="py-24 px-4 relative">
            <div className="container mx-auto mx-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-secondary">
                    About <span className="text-primary"> Me</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center text-secondary">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold">Branding and social media campaigns</h3>
                        <p className="text-muted-foreground ">
                            I’m a graphic designer, digital marketer, and web developer with 1+ year of experience crafting
                            branding and social media campaigns that stand out. I build bright, modern visuals and engage
                            audiences with strategy.
                        </p>
                        {/* <p className="text-muted-foreground ">
                            With 4 years of hands-on experience, I’ve built and maintained a wide range of websites and web apps — from landing pages to full SaaS platforms. I pay close attention to detail, focus on accessibility, and continuously learn new tools and trends to stay ahead in the fast-moving world of web development.
                        </p> */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <a href="#contact" className="px-6 py-2 rounded-full bg-primary text-primary-foreground 
                            font-medium transition-all duration-300 hover:shaow-[0_0_10px_rgba(139,93,246,0.5)] hover:scale-10s active:scale-95">Get In Contact Me</a>
                            {/* <a href="" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">Download CV</a> */}
                        </div>
                    </div>

        
                    <div
      ref={boxRef}
      className="w-full rounded-3xl bg-gradient-to-r from-blue-500 to-indigo-600 shadow-sm p-8 md:p-10"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 text-center md:divide-x md:divide-slate-200">
        <div className="py-3 px-6">
          <div className="text-4xl md:text-5xl font-semibold tabular-nums">
            {projects}+ 
          </div>
          <p className="mt-2 md:divide-slate-200">Project Done</p>
        </div>

        <div className="py-3 px-6">
          <div className="text-4xl md:text-5xl font-semibold tabular-nums">
            {satisfaction}%
          </div>
          <p className="mt-2 md:divide-slate-200">Satisfied Clients</p>
        </div>

        <div className="py-3 px-6">
          <div className="text-4xl md:text-5xl font-semibold tabular-nums">
            {clients}+ 
          </div>
          <p className="mt-2 md:divide-slate-200">Clients</p>
        </div>
      </div>
    </div>

                </div>
            </div>
        </section>
    )
}