import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, 
  TrendingUp, 
  ShoppingBag, 
  Factory, 
  ArrowRight, 
  ChevronRight,
  Zap,
  Shield,
  BarChart3,
  Globe,
  Mail,
  MessageSquare,
  MapPin,
  Phone,
  Linkedin,
  Facebook,
  MessageCircle
} from 'lucide-react';

// --- Components ---

const Logo = ({ className = "h-8" }: { className?: string }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    {/* Recreating the Bings Logo with SVG for crispness and brand accuracy */}
    <svg viewBox="0 0 120 40" className="h-full fill-current">
      <path d="M15 10v20h4v-8.5c1.5-1.5 3.5-2 5-2 3 0 5 2 5 5V30h4v-9c0-5-3-8-8-8-3 0-5 1.5-6.5 3.5V10h-4z" fill="#32D74B" />
      <circle cx="45" cy="25" r="4" fill="#32D74B" />
      <path d="M45 10c0-3 2-5 4-5s4 2 4 5-2 5-4 5-4-2-4-5z" fill="#FF9500" />
      <path d="M60 13v17h4v-9c0-3 2-5 5-5s5 2 5 5v9h4v-9c0-5-3-8-8-8-3 0-5 1.5-6.5 3.5V13h-4z" fill="#32D74B" />
      <path d="M95 21.5c-1.5-1.5-3.5-2-5.5-2-4 0-7 3-7 7s3 7 7 7c2 0 4-0.5 5.5-2V30c0 4-3 6-7 6-3 0-5.5-1-7-2.5l-2 3c2 2 5.5 3.5 9 3.5 6 0 11-3 11-10V13h-4v8.5z" fill="#32D74B" />
      <path d="M115 20c-1.5-1-3-1.5-4.5-1.5-2 0-3 1-3 2s1 1.5 3 2c3 1 5 2 5 5s-2 5-6 5c-2 0-4-0.5-5.5-1.5l1.5-3c1.5 1 3 1.5 4 1.5 2 0 3-1 3-2s-1-1.5-3-2c-3-1-5-2-5-5s2-5 6-5c2 0 4 0.5 5.5 1.5l-1.5 3z" fill="#32D74B" />
    </svg>
  </div>
);

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
    <motion.div 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="material-ultra-thin rounded-full px-6 py-3 flex items-center gap-8 max-w-4xl w-full justify-between shadow-2xl"
    >
      <div className="flex items-center gap-2">
        <Logo className="h-6" />
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium vibrant-secondary">
        <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
        <a href="#features" className="hover:text-white transition-colors">Features</a>
        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
      </div>
      <button className="liquid-button !px-6 !py-2 !text-sm">
        Connect
      </button>
    </motion.div>
  </nav>
);

const Hero = () => (
  <section className="relative pt-48 pb-32 px-6 overflow-hidden min-h-screen flex items-center">
    {/* visionOS Background Orbs */}
    <div className="orb w-[600px] h-[600px] bg-brand-green/20 top-[-10%] left-[-10%]" />
    <div className="orb w-[500px] h-[500px] bg-brand-orange/20 bottom-[-10%] right-[-10%]" />
    
    <div className="max-w-6xl mx-auto text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="inline-block px-4 py-1.5 rounded-full liquid-glass text-[10px] font-bold tracking-[0.2em] uppercase text-brand-green mb-8 border-white/20">
          Bings Limited • Hong Kong
        </span>
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-10 leading-[0.95]">
          <span className="hero-text-gradient">The future of</span> <br />
          <span className="opacity-30 text-white">industrial AI.</span>
        </h1>
        <p className="text-xl md:text-2xl vibrant-secondary max-w-3xl mx-auto mb-12 leading-relaxed font-light">
          Bings Limited provides bespoke AI architectures for Fintech, E-commerce, and Manufacturing leaders across the Asia-Pacific.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="liquid-button-primary !px-10 !py-5 !text-lg">
            Start Project <ArrowRight size={20} />
          </button>
          <button className="liquid-button !px-10 !py-5 !text-lg">
            Our Solutions
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const SolutionCard = ({ icon: Icon, title, description, color }: any) => (
  <motion.div 
    whileHover={{ y: -10, scale: 1.02 }}
    className="material-thin liquid-glass-hover p-10 rounded-[32px] flex flex-col gap-8 group cursor-pointer specular"
  >
    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${color} bg-opacity-20 border border-white/10 shadow-inner`}>
      <Icon className="text-white" size={32} strokeWidth={2} />
    </div>
    <div>
      <h3 className="text-3xl font-bold mb-4 tracking-tight vibrant-text">{title}</h3>
      <p className="vibrant-secondary leading-relaxed text-lg font-light">{description}</p>
    </div>
    <div className="mt-auto pt-8 flex items-center gap-2 text-sm font-bold text-white/20 group-hover:text-white transition-colors">
      Explore Architecture <ChevronRight size={18} />
    </div>
  </motion.div>
);

const Solutions = () => (
  <section id="solutions" className="py-32 px-6 max-w-7xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      <SolutionCard 
        icon={TrendingUp}
        title="Fintech"
        description="High-frequency predictive models and autonomous risk management for modern financial institutions."
        color="bg-blue-400"
      />
      <SolutionCard 
        icon={ShoppingBag}
        title="E-commerce"
        description="Hyper-personalized customer journeys and intelligent inventory forecasting at global scale."
        color="bg-brand-green"
      />
      <SolutionCard 
        icon={Factory}
        title="Manufacturing"
        description="Next-gen computer vision and IoT orchestration for fully autonomous production environments."
        color="bg-brand-orange"
      />
    </div>
  </section>
);

const ContactSection = () => (
  <section id="contact" className="py-32 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="liquid-glass rounded-[48px] p-12 md:p-24 grid grid-cols-1 lg:grid-cols-2 gap-20 specular">
        <div>
          <h2 className="text-5xl md:text-6xl font-bold mb-8 tracking-tight">
            Let's build <br />
            <span className="opacity-30">together.</span>
          </h2>
          <p className="text-white/50 text-xl mb-12 font-light leading-relaxed">
            Ready to integrate advanced AI into your workflow? Our team in Hong Kong is here to help you design the future.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-2xl material-thin flex items-center justify-center text-brand-green group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/30 mb-1">Email Us</p>
                <p className="text-lg font-medium">contact@bings.tech</p>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-2xl material-thin flex items-center justify-center text-brand-orange group-hover:scale-110 transition-transform">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/30 mb-1">Visit Us</p>
                <p className="text-lg font-medium">Central, Hong Kong</p>
              </div>
            </div>

            <div className="pt-8 flex gap-4">
              <a href="#" className="w-12 h-12 rounded-xl material-ultra-thin flex items-center justify-center hover:bg-white/10 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-xl material-ultra-thin flex items-center justify-center hover:bg-white/10 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-xl material-ultra-thin flex items-center justify-center hover:bg-white/10 transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="liquid-glass rounded-3xl p-8 md:p-12 border-white/10">
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/30 ml-1">Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-green transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/30 ml-1">Email</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-green transition-colors" placeholder="john@company.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/30 ml-1">Industry</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-green transition-colors appearance-none">
                <option>Fintech</option>
                <option>E-commerce</option>
                <option>Manufacturing</option>
                <option>Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/30 ml-1">Message</label>
              <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-green transition-colors resize-none" placeholder="Tell us about your project..."></textarea>
            </div>
            <button className="liquid-button-primary !w-full !py-5 !rounded-2xl">
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-24 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-16">
      <div className="max-w-sm">
        <Logo className="h-8 mb-8" />
        <p className="vibrant-secondary text-lg font-light leading-relaxed">
          Bings Limited is a premier technology firm based in Hong Kong, dedicated to engineering the intelligent backbone for global industry leaders.
        </p>
        <p className="mt-4 text-xs text-white/20 font-mono">bings.tech</p>
      </div>
      <div className="grid grid-cols-2 gap-20">
        <div>
          <h5 className="font-bold mb-6 text-xs uppercase tracking-[0.2em] text-white/20">Solutions</h5>
          <ul className="space-y-4 text-white/50 font-light">
            <li><a href="#" className="hover:text-white transition-colors">Fintech AI</a></li>
            <li><a href="#" className="hover:text-white transition-colors">E-commerce</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Manufacturing</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold mb-6 text-xs uppercase tracking-[0.2em] text-white/20">Company</h5>
          <ul className="space-y-4 text-white/50 font-light">
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-24 pt-10 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-white/20">
      <p>© 2024 Bings Limited. Registered in Hong Kong.</p>
      <div className="flex gap-8">
        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
      </div>
    </div>
  </footer>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Solutions />
        
        {/* Features Preview */}
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: "Real-time", text: "Sub-millisecond inference latency.", color: "from-yellow-400 to-orange-500" },
              { icon: Shield, title: "Secure", text: "Enterprise-grade data isolation.", color: "from-blue-400 to-indigo-600" },
              { icon: BarChart3, title: "Scalable", text: "Cloud-native elastic architecture.", color: "from-brand-green to-emerald-600" },
              { icon: Globe, title: "Global", text: "Edge deployment across APAC.", color: "from-purple-400 to-pink-600" }
            ].map((f, i) => (
              <div key={i} className="material-thin p-10 rounded-[40px] border-white/10 group hover:bg-white/[0.08] transition-all duration-500">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${f.color} p-[1px] mb-8 group-hover:scale-110 transition-transform duration-500`}>
                  <div className="w-full h-full rounded-2xl bg-[#08080A]/80 flex items-center justify-center">
                    <f.icon className="text-white" size={28} strokeWidth={1.5} />
                  </div>
                </div>
                <h4 className="text-xl font-bold mb-3 vibrant-text">{f.title}</h4>
                <p className="text-base vibrant-secondary font-light leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

