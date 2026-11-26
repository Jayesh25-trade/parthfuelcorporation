import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { Factory, Layers, Flame, Shirt, FlaskConical, Droplets, CheckCircle2, ArrowRight } from "lucide-react";

const caseStudies = [
  {
    title: "High-Pressure Textile Boilers in Western Maharashtra",
    category: "Textile & Dyeing Industry",
    fuel: "Double-Screened Indonesian Coal (8-25mm) · Mumbai Hub",
    impact: "18% reduction in unburnt fly ash and steady 10.5 bar steam pressure.",
    image: "/media/coal-screened-8-25mm.jpg",
    desc: "Supplying 250 MT monthly double-screened nut coal directly from our Mumbai terminal to industrial fabric processing units in Ichalkaranji, Solapur, and Surat."
  },
  {
    title: "Eco-Friendly Biomass Briquette Transition",
    category: "Food Processing & Dairy Industry",
    fuel: "90mm Seasoned Corn & Soya Briquettes · Khamgaon & Jalgaon",
    impact: "Achieved Net-Zero renewable heating targets with zero boiler grid clinkering.",
    image: "/media/briquette-quality-cut.jpg",
    desc: "Supplying high-density biomass briquettes manufactured at our Khamgaon and Jalgaon plants to food and dairy boilers across Vidarbha and Khandesh."
  },
  {
    title: "Continuous Kiln Combustion for Cement & Lime Works",
    category: "Cement & Heavy Industry",
    fuel: "Imported Indonesian Coal (0-50mm ROM & 20-50mm) · Mumbai Hub",
    impact: "High volatile matter (40%) enabled instant ignition and uniform kiln temperatures.",
    image: "/media/coal-godown-stock.jpg",
    desc: "Coordinated heavy multi-trailer deliveries directly from our Mumbai port terminal to cement and lime plants under tamper-evident numbered locks."
  }
];

const Work = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="pt-32 pb-16 bg-[#141618] text-[#ECE5D8] border-b border-[#2E3338]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold tracking-[0.25em] text-[#D87033] uppercase">INDUSTRIAL PORTFOLIO</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-[#ECE5D8] leading-tight">
              Fueling India's<br />
              <span className="text-[#D87033] italic">Heavy Industries</span>
            </h1>
            <p className="text-sm md:text-base text-[#ECE5D8]/80 leading-relaxed font-sans max-w-2xl">
              Discover how our calibrated Indonesian coal and high-density biomass briquettes deliver continuous thermal efficiency across India's premier industrial sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-24 bg-[#ECE5D8] text-[#1F2226]">
        <div className="container mx-auto px-6 lg:px-12 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, idx) => (
              <div key={idx} className="bg-[#F7F2E9] rounded-2xl overflow-hidden border border-[#DDD5C4] shadow-lg flex flex-col justify-between">
                <div>
                  <div className="h-60 overflow-hidden relative">
                    <img src={study.image} alt={study.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-4 left-4 bg-[#141618] text-[#ECE5D8] px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider">
                      {study.category}
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="font-serif font-bold text-xl text-[#1F2226] leading-tight">{study.title}</h3>
                    <p className="text-xs text-[#6E747B] font-sans leading-relaxed">{study.desc}</p>
                    <div className="pt-2 space-y-1.5 border-t border-[#DDD5C4]/70">
                      <div className="text-xs font-semibold text-[#D87033]">Fuel Supplied:</div>
                      <div className="text-xs text-[#1F2226] font-medium">{study.fuel}</div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="p-3 bg-white rounded-xl border border-[#DDD5C4] text-[11px] text-[#1F2226] font-medium flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                    <span>{study.impact}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Plant Media Banner */}
          <div className="bg-[#141618] text-[#ECE5D8] rounded-2xl p-8 md:p-12 border border-[#2E3338] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D87033]">Live Verified Operations</span>
              <h3 className="font-serif font-bold text-2xl md:text-3xl text-[#ECE5D8]">
                Inspect Our 16 On-Site Plant & Yard Media
              </h3>
              <p className="text-xs text-[#ECE5D8]/70 leading-relaxed font-sans">
                Watch real video reels of our screening decks, heavy loaders, briquetting extrusion machinery, and bulk covered godown storage.
              </p>
            </div>
            <Link 
              to="/#operations"
              className="bg-[#D87033] text-white px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#C25F24] transition-all shadow-xl whitespace-nowrap"
            >
              View Plant & Yard →
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Work;
