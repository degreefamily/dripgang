import { motion, useScroll, useTransform } from "framer-motion";
import { ShoppingBag, Flame, Coffee, Disc3, Headphones, Zap, MapPin, Star, Play, PlayCircle, ArrowRight } from "lucide-react";

const Button = ({ children, className = "", variant = "primary" }: { children: React.ReactNode, className?: string, variant?: "primary" | "outline" }) => {
  const baseStyle = "inline-flex items-center justify-center font-display text-xl px-8 py-3 rounded-full transition-all duration-300 ease-out uppercase tracking-widest cursor-pointer";
  const variants = {
    primary: "bg-primary text-primary-foreground hover:scale-105 glow-green-hover glow-green border-2 border-primary",
    outline: "border-2 border-primary text-primary hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(0,255,127,0.3)]"
  };
  
  return (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

const SectionHeading = ({ children, align = "left", subtitle }: { children: React.ReactNode, align?: "left" | "center", subtitle?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className={`mb-16 ${align === "center" ? "text-center" : ""}`}
    >
      {subtitle && (
        <div className={`text-primary font-sans font-bold tracking-[0.2em] text-sm mb-4 ${align === "center" ? "flex justify-center" : ""}`}>
          {subtitle}
        </div>
      )}
      <h2 className="text-5xl md:text-7xl lg:text-8xl font-display text-white mb-6 leading-none">
        {children}
      </h2>
      <div className={`w-24 h-1 bg-primary ${align === "center" ? "mx-auto" : ""}`}></div>
    </motion.div>
  );
};

function App() {
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-black font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/5 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="font-display text-3xl font-bold tracking-wider cursor-pointer">
            <span className="text-white">DRIP</span><span className="text-primary glow-green text-transparent bg-clip-text bg-gradient-to-r from-[#00FF7F] to-[#00BF5F]">GANG</span>
          </div>
          <div className="hidden md:flex gap-10 font-sans text-sm font-bold tracking-[0.2em] text-gray-400">
            <a href="#drops" className="hover:text-primary transition-colors">THE DROPS</a>
            <a href="#process" className="hover:text-primary transition-colors">THE PROCESS</a>
            <a href="#vibe" className="hover:text-primary transition-colors">THE VIBE</a>
            <a href="#cypher" className="hover:text-primary transition-colors">CYPHER</a>
          </div>
          <Button className="px-6 py-2 text-base md:text-lg">ORDER NOW</Button>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden">
        <motion.div style={{ y: yBg }} className="absolute inset-0 z-0 scale-110">
          <div className="w-full h-full" style={{ background: "radial-gradient(ellipse at 60% 40%, rgba(0,255,127,0.18) 0%, rgba(0,180,80,0.08) 40%, #000 75%)" }}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
        </motion.div>
        
        <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:col-span-8 lg:col-span-7"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary font-sans font-bold text-xs md:text-sm tracking-[0.2em] mb-8"
            >
              <Flame size={16} className="text-primary animate-pulse" /> NEW DROP: MIDNIGHT ROAST
            </motion.div>
            
            <h1 className="text-[12vw] sm:text-[10vw] md:text-8xl lg:text-[130px] font-display leading-[0.8] mb-8 tracking-tight">
              STREET CULTURE <br />
              <span className="text-gradient-green glow-green inline-block mt-2">PREMIUM CAFFEINE</span>
            </h1>
            
            <p className="text-lg md:text-2xl font-sans text-gray-300 mb-10 max-w-xl leading-relaxed font-light">
              No weak beans. No decaf energy. Just pure, unapologetic hustle fuel for the late night sessions and early morning grinds.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="py-4 px-10 text-2xl">COP THE BEANS</Button>
              <Button variant="outline" className="py-4 px-10 text-2xl gap-3">
                <PlayCircle size={24} /> PLAY THE MIX
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-primary/50 flex flex-col items-center gap-2"
        >
          <span className="font-sans text-xs tracking-[0.3em] font-bold">SCROLL</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary/50 to-transparent"></div>
        </motion.div>
      </section>

      {/* 2. Manifesto / Brand Story */}
      <section id="manifesto" className="py-32 bg-black border-y border-white/5 relative overflow-hidden">
        <div className="absolute left-[-5%] top-1/2 -translate-y-1/2 text-[25vw] font-display text-white/[0.02] whitespace-nowrap pointer-events-none leading-none select-none">
          HUSTLE HARD
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-8 border border-primary/30 text-primary">
                <Zap className="w-8 h-8" />
              </div>
              <h2 className="text-5xl md:text-7xl font-display mb-8 leading-[0.9]">WE DON'T DO <span className="text-gradient-green">BASIC.</span></h2>
              <div className="space-y-6 text-lg md:text-xl text-gray-400 font-sans font-light leading-relaxed">
                <p>
                  Drip Gang was born in the studio. Built for the producers, the writers, the graff artists, and everyone pushing their craft past midnight.
                </p>
                <p>
                  Mainstream coffee got soft. We brought the edge back. Our beans are sourced ethically from the underground, roasted aggressively, and brewed to hit like an 808.
                </p>
                <div className="border-l-4 border-primary pl-6 py-2 mt-8 bg-gradient-to-r from-primary/5 to-transparent">
                  <p className="text-white font-medium text-2xl font-display tracking-wide">
                    NO SYRUPS. NO FLUFF. JUST RAW ENERGY.
                  </p>
                </div>
              </div>
              <div className="mt-12">
                <a href="#drops" className="inline-flex items-center gap-2 text-primary font-bold tracking-[0.2em] hover:text-white transition-colors group">
                  EXPLORE THE ROASTS <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden group"
            >
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500"></div>
              <div className="absolute inset-0 border-2 border-primary/20 rounded-3xl z-20 m-4 pointer-events-none"></div>
              <div className="w-full h-full scale-105 group-hover:scale-100 transition-transform duration-700" style={{ background: "radial-gradient(ellipse at 30% 60%, rgba(0,255,127,0.25) 0%, rgba(0,100,40,0.15) 40%, #0a0a0a 80%)" }}></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. The Process (Features) */}
      <section id="process" className="py-32 bg-[#050505] relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] pointer-events-none"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <SectionHeading align="center" subtitle="HOW WE DO IT">THE SCIENCE OF DRIP</SectionHeading>
          
          <div className="grid md:grid-cols-3 gap-8 mt-20">
            {[
              { icon: MapPin, title: "SOURCED FROM THE MUD", desc: "Single-origin beans from high-altitude farms. Direct trade only. We know our growers like we know our beats." },
              { icon: Flame, title: "HELLFIRE ROASTED", desc: "Small batch roasted in Brooklyn. Pushed to the absolute limit before burning. Maximum flavor extraction." },
              { icon: Zap, title: "HIGH VOLTAGE YIELD", desc: "Specially calibrated to deliver 2x the caffeine of your standard corporate cup. Guaranteed to wake the dead." }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-black/50 p-10 rounded-3xl border border-white/5 hover:border-primary/50 transition-colors group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <feature.icon className="w-12 h-12 text-primary mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-3xl font-display mb-4">{feature.title}</h3>
                <p className="text-gray-400 font-sans leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Products / The Drops */}
      <section id="drops" className="py-32 bg-black relative">
        <div className="absolute left-0 top-1/3 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] pointer-events-none -translate-x-1/2"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <SectionHeading subtitle="CURRENT ROTATION">LATEST DROPS</SectionHeading>
            <Button variant="outline" className="hidden md:flex mb-8">VIEW ALL GEAR</Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { bg: "radial-gradient(ellipse at 50% 30%, rgba(0,255,127,0.3) 0%, rgba(0,80,30,0.2) 50%, #0d0d0d 100%)", name: "CYPHER BLEND", desc: "Dark Roast / Notes of Cacao & Smoke / Bold", price: "$24", tag: "BEST SELLER" },
              { bg: "radial-gradient(ellipse at 50% 70%, rgba(0,255,127,0.2) 0%, rgba(0,120,50,0.15) 40%, #050505 100%)", name: "NEON NITRO", desc: "Cold Brew / 24hr Steep / High Voltage", price: "$6", tag: "NEW" },
              { bg: "radial-gradient(ellipse at 70% 50%, rgba(0,200,100,0.22) 0%, rgba(0,60,25,0.12) 50%, #080808 100%)", name: "STUDIO DRIP", desc: "Pour Over / Smooth / Long Lasting", price: "$5" }
            ].map((product, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group border-gradient-green rounded-[2rem] p-6 bg-card backdrop-blur-sm relative"
              >
                {product.tag && (
                  <div className="absolute top-10 right-10 z-20 bg-primary text-black font-bold font-sans text-xs tracking-widest px-4 py-2 rounded-full">
                    {product.tag}
                  </div>
                )}
                <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-6 relative bg-[#111] flex items-center justify-center">
                  <div className="w-full h-full group-hover:scale-110 transition-transform duration-700" style={{ background: product.bg }}></div>
                  <Coffee className="absolute w-20 h-20 text-primary/40 group-hover:text-primary/60 transition-colors" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                </div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-4xl font-display mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
                    <p className="text-gray-400 font-sans text-sm tracking-wide">{product.desc}</p>
                  </div>
                  <div className="text-3xl font-display text-primary">{product.price}</div>
                </div>
                <button className="w-full py-4 rounded-full border-2 border-white/10 hover:border-primary hover:bg-primary text-white hover:text-black font-display text-2xl transition-all flex items-center justify-center gap-3 group/btn cursor-pointer">
                  <ShoppingBag size={24} className="group-hover/btn:animate-bounce" /> ADD TO STASH
                </button>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center md:hidden">
            <Button variant="outline" className="w-full">VIEW ALL GEAR</Button>
          </div>
        </div>
      </section>

      {/* 5. The Vibe (Playlist / Lifestyle) */}
      <section id="vibe" className="py-32 bg-[#050505] relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="bg-black border border-white/10 rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
            <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3"></div>
            
            <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <Headphones className="w-10 h-10 text-primary" />
                  <span className="text-primary font-sans font-bold tracking-[0.2em]">OFFICIAL PLAYLIST</span>
                </div>
                <h2 className="text-6xl md:text-8xl font-display mb-6 leading-none">THE MIDNIGHT<br/>SESSION</h2>
                <p className="text-xl text-gray-400 font-sans mb-10 max-w-md">
                  Curated tracks for deep focus. Boom bap, lo-fi, and underground hip hop to keep your head nodding while the caffeine does its work.
                </p>
                <div className="flex items-center gap-6">
                  <Button className="gap-3">
                    <Play fill="currentColor" size={20} /> LISTEN ON SPOTIFY
                  </Button>
                  <div className="flex -space-x-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-12 h-12 rounded-full bg-white/10 border-2 border-black flex items-center justify-center backdrop-blur-md">
                        <Disc3 className="w-6 h-6 text-gray-400" />
                      </div>
                    ))}
                    <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-primary text-primary flex items-center justify-center font-bold text-xs">
                      +99
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-square rounded-full border border-white/10 absolute inset-0 animate-[spin_20s_linear_infinite]"></div>
                <div className="aspect-square rounded-full border border-primary/30 absolute inset-4 animate-[spin_15s_linear_infinite_reverse]"></div>
                <div className="aspect-square rounded-full bg-[#111] m-8 relative overflow-hidden shadow-[0_0_50px_rgba(0,255,127,0.1)] flex items-center justify-center group cursor-pointer">
                  <div className="absolute inset-0 opacity-50 group-hover:scale-110 transition-transform duration-700" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,255,127,0.35) 0%, rgba(0,100,40,0.2) 50%, #050505 100%)" }}></div>
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                  <PlayCircle className="w-24 h-24 text-primary absolute z-10 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all drop-shadow-[0_0_15px_rgba(0,255,127,0.5)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Cypher (Testimonials / Social Proof) */}
      <section id="cypher" className="py-32 bg-black relative">
        <div className="container mx-auto px-6">
          <SectionHeading align="center" subtitle="WORD ON THE STREET">THE CYPHER</SectionHeading>
          
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            {[
              { text: "This is the only thing keeping me awake during 48-hour studio lock-ins. The Midnight Roast is lethal.", author: "PRODUCER X", role: "BEATMAKER" },
              { text: "Drip Gang changed the game. No pretentious coffee shop vibes, just straight up quality fuel for the hustle.", author: "SARAH J.", role: "STREETWEAR DESIGNER" },
              { text: "Hits different. The cold brew has me vibrating at a higher frequency. Respect the grind.", author: "MARCUS T.", role: "CREATIVE DIRECTOR" }
            ].map((quote, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[2rem] bg-gradient-to-b from-white/5 to-transparent border border-white/5 relative"
              >
                <div className="flex gap-1 text-primary mb-6">
                  {[1, 2, 3, 4, 5].map(star => <Star key={star} size={20} fill="currentColor" />)}
                </div>
                <p className="text-xl font-sans text-gray-300 italic mb-8">"{quote.text}"</p>
                <div>
                  <div className="font-display text-2xl text-white">{quote.author}</div>
                  <div className="font-sans text-primary text-xs font-bold tracking-widest">{quote.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Footer CTA / Order Section */}
      <section className="py-40 bg-black text-center relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiMwMDAiLz48cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjMjIyIi8+PC9zdmc+')] opacity-50 mix-blend-overlay"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Zap className="w-16 h-16 text-primary mx-auto mb-8 drop-shadow-[0_0_15px_rgba(0,255,127,0.5)]" />
            <h2 className="text-7xl md:text-9xl lg:text-[150px] font-display mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 leading-none">
              JOIN THE <span className="text-primary glow-green drop-shadow-[0_0_30px_rgba(0,255,127,0.4)]">GANG</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-400 font-sans mb-12 max-w-2xl mx-auto font-light">
              Subscribe for exclusive drops, secret cyphers, and 15% off your first bag of beans. Don't sleep on this.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center max-w-2xl mx-auto gap-4 p-2 bg-white/5 rounded-full border border-white/10 backdrop-blur-md">
              <input 
                type="email" 
                placeholder="ENTER YOUR EMAIL..." 
                className="bg-transparent px-8 py-4 font-sans text-white focus:outline-none w-full tracking-wider"
              />
              <Button className="w-full sm:w-auto shrink-0 py-4 px-10 text-xl">SUBSCRIBE</Button>
            </div>
            <p className="text-gray-600 text-sm mt-6 font-sans">NO SPAM. JUST DROP ALERTS AND VIBES.</p>
          </motion.div>
        </div>
      </section>

      {/* 8. Footer */}
      <footer className="bg-black py-16 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="font-display text-4xl font-bold tracking-wider mb-6">
                <span className="text-white">DRIP</span><span className="text-primary">GANG</span>
              </div>
              <p className="text-gray-500 font-sans max-w-sm">
                Street culture meets premium caffeine. Roasted for the late nights and early mornings. Stay up.
              </p>
            </div>
            <div>
              <h4 className="font-display text-2xl mb-6 text-white">SHOP</h4>
              <ul className="space-y-4 font-sans text-gray-400 text-sm tracking-widest font-bold">
                <li><a href="#" className="hover:text-primary transition-colors">ALL DROPS</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">BEANS</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">COLD BREW</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">MERCH</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display text-2xl mb-6 text-white">CONNECT</h4>
              <ul className="space-y-4 font-sans text-gray-400 text-sm tracking-widest font-bold">
                <li><a href="#" className="hover:text-primary transition-colors">INSTAGRAM</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">SPOTIFY</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">TWITTER</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">CONTACT</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 gap-4">
            <div className="text-gray-600 font-sans text-xs tracking-widest">
              © {new Date().getFullYear()} DRIP GANG COFFEE. ALL RIGHTS RESERVED.
            </div>
            <div className="flex gap-6 text-gray-600 font-sans text-xs tracking-widest">
              <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
              <a href="#" className="hover:text-white transition-colors">TERMS</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;