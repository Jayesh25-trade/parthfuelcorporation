import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { ShieldCheck, Truck, Leaf, Award, MapPin, CheckCircle2, Factory, Phone, Mail } from "lucide-react";

const About = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="pt-32 pb-16 bg-[#141618] text-[#ECE5D8] border-b border-[#2E3338]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D2024] border border-[#D87033]/40 text-[#D87033] text-xs font-semibold uppercase tracking-wider">
              <span>Coal Hub: Mumbai · Briquettes Plants: Khamgaon & Jalgaon</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-[#ECE5D8] leading-tight">
              About Parth Fuel<br />
              <span className="text-[#D87033] italic">Corporation</span>
            </h1>
            <p className="text-sm md:text-base text-[#ECE5D8]/80 leading-relaxed font-sans max-w-2xl">
              Powering India's manufacturing backbone with reliable solid fuel supply chains, high-GCV imported Indonesian coal, and eco-friendly biomass briquettes.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content & Story */}
      <section className="py-20 bg-[#ECE5D8] text-[#1F2226]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold tracking-[0.25em] text-[#D87033] uppercase">OUR HERITAGE & MISSION</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight">
                Built on Integrity, Reliability & Sustainable Energy
              </h2>
              <div className="space-y-4 text-sm text-[#6E747B] font-sans leading-relaxed">
                <p>
                  Parth Fuel Corporation was founded in 2022 by Mahesh Mal with a clear objective: to bring radical transparency and consistent quality to industrial solid fuel procurement in India.
                </p>
                <p>
                  Industrial boilers and furnaces require consistent calorific energy and strict moisture control. Variances in ash or moisture cause boiler fouling, steam pressure drops, and unexpected shutdown costs. We established our primary imported coal screening and dispatch operations at our <strong>Mumbai Port Hub</strong>, and our biomass briquetting and pellet manufacturing plants in <strong>Khamgaon and Jalgaon</strong>, Maharashtra.
                </p>
                <p>
                  Today, we serve power plants, cement factories, steel mills, textile dyeing plants, chemical processors, and food agro-industries across Maharashtra, Gujarat, Madhya Pradesh, Chhattisgarh, and Southern India.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-[#F7F2E9] p-4 rounded-xl border border-[#DDD5C4]">
                  <h4 className="font-serif font-bold text-lg text-[#1F2226] mb-1">900+ MT</h4>
                  <p className="text-xs text-[#6E747B]">Monthly Supply Capacity</p>
                </div>
                <div className="bg-[#F7F2E9] p-4 rounded-xl border border-[#DDD5C4]">
                  <h4 className="font-serif font-bold text-lg text-[#1F2226] mb-1">5800+ kcal</h4>
                  <p className="text-xs text-[#6E747B]">Indonesian Coal GCV</p>
                </div>
              </div>
            </div>

            {/* Sidebar Photo Frame */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#F7F2E9] p-4 rounded-2xl border border-[#DDD5C4] shadow-xl">
                <div className="aspect-[4/3] rounded-xl overflow-hidden relative">
                  <img src="/media/briquette-press-machine.jpg" alt="Parth Fuel Corporation Briquetting Plant" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-xs text-white font-semibold">Briquette Extrusion Press · Khamgaon</span>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-white rounded-lg border border-[#DDD5C4] space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-[#D87033] font-bold">
                    <MapPin size={14} />
                    <span>Central Siding & Warehouse Hub</span>
                  </div>
                  <p className="text-[#6E747B]">
                    Shegaon & Khamgaon, Buldhana District, Maharashtra 444303, India.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Profile */}
      <section className="py-20 bg-[#141618] text-[#ECE5D8] border-t border-[#2E3338]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto bg-[#1D2024] rounded-2xl border border-[#2E3338] p-8 md:p-12 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 flex justify-center">
                <img
                  src="/owner-mahesh-mal.jpeg"
                  alt="Mahesh Mal - Founder"
                  className="w-44 h-44 rounded-full object-cover border-4 border-[#D87033] shadow-xl"
                />
              </div>
              <div className="md:col-span-8 space-y-3 text-center md:text-left">
                <span className="text-xs font-bold tracking-widest uppercase text-[#D87033]">Leadership</span>
                <h3 className="text-3xl font-serif font-bold text-[#ECE5D8]">Mahesh Mal</h3>
                <p className="text-xs uppercase tracking-wider text-[#ECE5D8]/60 font-semibold">Founder & Managing Director</p>
                <p className="text-xs text-[#ECE5D8]/80 italic leading-relaxed font-sans pt-2">
                  "We prioritize honest weights, unadulterated grades, and punctual fleet delivery. When an industrial client places an order with Parth Fuel Corporation, they receive exact specifications, laboratory certificates, and the certainty that their boilers will never face unforced downtime."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#ECE5D8] text-[#1F2226] border-t border-[#DDD5C4]">
        <div className="container mx-auto px-6 lg:px-12 text-center space-y-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1F2226]">
            Looking for a Trustworthy Solid Fuel Partner?
          </h2>
          <p className="text-sm text-[#6E747B] font-sans">
            Contact our supply desk for trial batch quotes, coal sieve analysis, or biomass briquette samples.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <Link
              to="/#contact"
              className="bg-[#D87033] text-white px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#C25F24] transition-all shadow-lg"
            >
              Request Fuel Quote
            </Link>
            <a
              href="tel:+919881125511"
              className="border border-[#1F2226] text-[#1F2226] px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#1F2226] hover:text-white transition-all flex items-center gap-2"
            >
              <Phone size={14} /> Call Supply Desk
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
