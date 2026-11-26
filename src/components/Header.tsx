import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About Us" },
    { href: "#products", label: "Products" },
    { href: "#operations", label: "Live Plant & Yard" },
    { href: "#presence", label: "Our Presence" },
    { href: "#services", label: "Process" },
    { href: "#why-us", label: "Why Us" },
    { href: "#clients", label: "Industries" },
    { href: "#careers", label: "Careers" },
    { href: "#contact", label: "Contact Us" },
  ];

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#141618]/95 backdrop-blur-md border-b border-[#2E3338]/80 shadow-xl py-2.5 sm:py-3" : "bg-gradient-to-b from-black/90 via-black/50 to-transparent py-3 sm:py-5"}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between">
          <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2.5 sm:gap-3 group">
            <img src={logo} alt="Parth Fuel Corporation" className="h-9 w-9 sm:h-10 sm:w-10 brightness-110 shrink-0" />
            <div className="flex flex-col">
              <span className="font-serif text-base sm:text-lg font-bold tracking-wider text-[#ECE5D8] uppercase group-hover:text-[#D87033] transition-colors leading-tight">
                Parth Fuel
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.25em] text-[#ECE5D8]/70 uppercase font-sans font-medium">
                Corporation
              </span>
            </div>
          </a>

          {/* Desktop Nav links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-xs tracking-wider uppercase font-semibold text-[#ECE5D8]/85 hover:text-[#D87033] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#D87033] hover:after:w-full after:transition-all"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right side CTA Badge */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            <div className="text-right border-r border-[#ECE5D8]/20 pr-3 lg:pr-4 hidden xl:block">
              <span className="block text-[8px] font-bold tracking-[0.2em] uppercase text-[#D87033]">
                MUMBAI · KHAMGAON · JALGAON
              </span>
              <span className="block text-[10px] font-serif tracking-[0.12em] uppercase text-[#ECE5D8]/90">
                SOLID FUEL SOLUTIONS
              </span>
            </div>
            <button
              onClick={() => scrollTo("#contact")}
              className="bg-[#D87033] text-white px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#C25F24] transition-all shadow-md flex items-center gap-2 group active:scale-95"
            >
              <span>Get Quote</span>
              <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs group-hover:translate-x-0.5 transition-transform">→</span>
            </button>
          </div>

          {/* Mobile Menu Button with high touch target */}
          <div className="flex items-center gap-2 md:hidden">
            <a 
              href="tel:+919881125511" 
              className="p-2 rounded-full bg-[#1D2024] border border-[#2E3338] text-emerald-400 hover:text-emerald-300"
              aria-label="Call"
            >
              <span className="text-xs">📞</span>
            </a>
            <button
              className="p-2.5 rounded-xl bg-[#1D2024] border border-[#2E3338] text-[#ECE5D8] hover:text-[#D87033] focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div className={`md:hidden fixed inset-x-0 top-[60px] bg-[#141618]/98 backdrop-blur-xl border-b border-[#2E3338] shadow-2xl overflow-y-auto transition-all duration-300 ease-in-out ${mobileMenuOpen ? "max-h-[85vh] opacity-100 py-4" : "max-h-0 opacity-0 py-0 pointer-events-none"}`}>
        <div className="container mx-auto px-6 flex flex-col gap-1 divide-y divide-[#2E3338]/40">
          <div className="pb-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-left text-[#ECE5D8] py-2.5 px-3 rounded-lg text-sm font-semibold uppercase tracking-wider hover:bg-[#1D2024] hover:text-[#D87033] transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#ECE5D8]/40">→</span>
              </button>
            ))}
          </div>

          {/* Mobile Quick Hub Links */}
          <div className="pt-3 pb-2 space-y-2">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#D87033]">
              Primary Supply Hubs:
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 rounded-lg bg-[#1D2024] border border-[#2E3338] text-[#ECE5D8]/80">
                <span className="block font-bold text-white">Mumbai</span>
                <span className="text-[10px] text-[#D87033]">Indonesian Coal Yard</span>
              </div>
              <div className="p-2 rounded-lg bg-[#1D2024] border border-[#2E3338] text-[#ECE5D8]/80">
                <span className="block font-bold text-white">Khamgaon & Jalgaon</span>
                <span className="text-[10px] text-emerald-400">Briquette Plants</span>
              </div>
            </div>
          </div>

          <div className="pt-3 flex flex-col gap-2">
            <button
              onClick={() => scrollTo("#inquiry-form")}
              className="w-full bg-[#D87033] text-white py-3 rounded-xl text-xs font-semibold uppercase tracking-wider shadow-lg active:scale-95 transition-transform"
            >
              Request Custom Fuel Quote
            </button>
            <div className="grid grid-cols-2 gap-2">
              <a
                href="tel:+919881125511"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 text-xs font-semibold"
              >
                <span>📞 Call +91 9881125511</span>
              </a>
              <a
                href="https://wa.me/919881125511"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-green-500/20 border border-green-500/30 text-green-400 text-xs font-semibold"
              >
                <span>💬 WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
