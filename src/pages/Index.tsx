import { useState, useRef } from "react";
import Layout from "@/components/Layout";
import { 
  Leaf, Flame, Droplets, Factory, FlaskConical, Shirt, 
  FileText, Truck, ShieldCheck, 
  Phone, Mail, MapPin, ChevronRight, CheckCircle2, ArrowRight, Layers, Search, X,
  Play, Eye, Filter, Sparkles, MessageSquare, Award, Clock
} from "lucide-react";
import { toast } from "sonner";

interface OperationMedia {
  id: string;
  title: string;
  category: "coal" | "briquette" | "logistics";
  type: "video" | "image";
  src: string;
  poster?: string;
  location: string;
  specs: string;
  description: string;
}

const Index = () => {
  const [activeTab, setActiveTab] = useState<"briquettes" | "pellets" | "indonesian-coal">("briquettes");
  const [heroVideo, setHeroVideo] = useState<"/media/loader-loading-coal-truck.mp4" | "/godown-video.mp4">("/media/loader-loading-coal-truck.mp4");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [selectedOperation, setSelectedOperation] = useState<OperationMedia | null>(null);
  const [galleryFilter, setGalleryFilter] = useState<"all" | "coal" | "briquette" | "video">("all");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [fabOpen, setFabOpen] = useState(false);
  const [selectedCoalSize, setSelectedCoalSize] = useState<"0-50" | "0-10" | "8-25" | "8-20" | "20-50">("8-25");

  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const coalSizesDetails: Record<string, { name: string; desc: string; mediaType: "image" | "video"; src: string; poster?: string }> = {
    "0-50": {
      name: "0-50 mm (Run of Mine / Mixed Coal) · Mumbai Hub",
      desc: "Wide-spectrum graded mix of coal granules, fines, and medium chunks up to 50mm. Sourced directly from premier Indonesian mines and screened at our Mumbai terminal for heavy industrial boilers.",
      mediaType: "video",
      src: "/media/coal-bulk-mountain-inspection.mp4",
      poster: "/media/coal-bulk-mountain-inspection-poster.jpg"
    },
    "0-10": {
      name: "0-10 mm (Coal Dust / Fine Screenings) · Mumbai Hub",
      desc: "Finely screened coal particles and lustrous grains ranging from 0mm to 10mm. Ideal for specialized pulverized coal injection systems and stoker boilers requiring rapid, high-ignition fine fuel.",
      mediaType: "image",
      src: "/media/coal-lump-grain-macro.jpg"
    },
    "8-25": {
      name: "8-25 mm (Premium Double-Screened Nut Coal) · Mumbai Hub",
      desc: "Our flagship double-screened grade at Mumbai stockyard, meticulously sized between 8mm and 25mm. Ultra-clean with zero fine dust, providing maximum furnace airflow and uniform thermal output.",
      mediaType: "video",
      src: "/media/coal-stock-pan-inspection.mp4",
      poster: "/media/coal-stock-pan-inspection-poster.jpg"
    },
    "8-20": {
      name: "8-20 mm (Uniform Screened Boiler Coal) · Mumbai Hub",
      desc: "Precision double-screened coal chunks sizing 8mm to 20mm. Very tight size distribution, free of fines and moisture, engineered for automated pneumatic feeds and consistent steam generation.",
      mediaType: "video",
      src: "/media/coal-sizing-close-inspection.mp4",
      poster: "/media/coal-sizing-close-inspection-poster.jpg"
    },
    "20-50": {
      name: "20-50 mm (Large Screened Stove Coal) · Mumbai Hub",
      desc: "Large, dense coal chunks ranging from 20mm to 50mm (egg-to-palm sized). Offers long combustion duration, stable bed temperature, and clean burning profiles for heavy-duty industrial furnaces.",
      mediaType: "image",
      src: "/media/coal-screened-20-50mm.jpg"
    }
  };

  const briquetteImages = [
    { src: "/media/briquette-quality-cut.jpg", label: "Core Compaction Density", caption: "Split face showing 100% agro-waste compaction with natural lignin binding (Khamgaon Plant)" },
    { src: "/media/briquette-density-hands.jpg", label: "90mm Cylindrical Briquette", caption: "Hand-held inspection verifying smooth cured exterior and zero dusting (Jalgaon & Khamgaon)" },
    { src: "/media/briquettes-plant-shed.jpg", label: "Factory Production Floor", caption: "Continuous extrusion bay depositing freshly compressed briquettes into cooling areas (Khamgaon Plant)" },
    { src: "/media/briquettes-warehouse-stock.jpg", label: "Central Dispatch Godown", caption: "All-weather covered inventory stacked high for immediate multi-truck dispatch (Khamgaon & Jalgaon Hubs)" }
  ];

  // ALL COAL -> MUMBAI | ALL BRIQUETTES -> KHAMGAON & JALGAON
  const operationsMedia: OperationMedia[] = [
    {
      id: "op-1",
      title: "Heavy SDLG Loader Fleet Dispatch",
      category: "logistics",
      type: "video",
      src: "/media/loader-loading-coal-truck.mp4",
      poster: "/media/loader-loading-coal-truck-poster.jpg",
      location: "Coal Stockyard & Terminal, Mumbai",
      specs: "88-Sec Live Loading Footage · Multi-Axle Fleet",
      description: "Heavy SDLG wheel loader scooping up high-GCV imported Indonesian coal at our Mumbai terminal and loading commercial 30-ton dump trucks for dispatch to industrial boilers."
    },
    {
      id: "op-2",
      title: "Dual-Conveyor Coal Screening Plant",
      category: "coal",
      type: "image",
      src: "/media/coal-screening-plant.jpg",
      location: "Central Coal Screening Yard, Mumbai",
      specs: "Screening Decks: 0-10, 8-20, 8-25, 20-50mm",
      description: "Industrial multi-deck screening station in Mumbai separating Run-of-Mine imported coal into clean, double-screened fractions with automated dust elimination."
    },
    {
      id: "op-3",
      title: "Heavy Briquetting Extrusion Press",
      category: "briquette",
      type: "image",
      src: "/media/briquette-press-machine.jpg",
      location: "Biomass Manufacturing Facility, Khamgaon",
      specs: "Diameter: 90mm & 70mm · Zero Binder Addition",
      description: "Heavy mechanical piston extrusion press in Khamgaon processing seasoned soybean and corn biomass into high-density industrial fuel cylinders."
    },
    {
      id: "op-4",
      title: "Tractor Feeding Agricultural Biomass",
      category: "briquette",
      type: "video",
      src: "/media/biomass-tractor-raw-material.mp4",
      poster: "/media/biomass-tractor-raw-material-poster.jpg",
      location: "Raw Biomass Yard, Khamgaon & Jalgaon",
      specs: "Raw Inputs: 100% Soyabean & Corn Residue",
      description: "Heavy tractor front loader feeding dried agro residues into the primary pulverizing hoppers, creating the pure raw base for briquettes in Khamgaon and Jalgaon."
    },
    {
      id: "op-5",
      title: "90mm Briquette Cylindrical Density Audit",
      category: "briquette",
      type: "video",
      src: "/media/briquette-high-density-cylinder.mp4",
      poster: "/media/briquette-high-density-cylinder-poster.jpg",
      location: "Briquette Quality Lab, Khamgaon & Jalgaon",
      specs: "GCV: ~3500+ kcal/kg · Moisture: < 10%",
      description: "Manual stress and density verification of a 90mm biomass briquette cylinder showing its rock-solid cured surface, minimal crumbling, and pure composition."
    },
    {
      id: "op-6",
      title: "Covered Coal Storage Bay & Godown",
      category: "coal",
      type: "image",
      src: "/media/coal-godown-stock.jpg",
      location: "Central Coal Godown, Mumbai Hub",
      specs: "Storage Capacity: Multi-Acre All-Weather Bays",
      description: "Massive covered godown inventory of double-screened Indonesian coal in Mumbai, fully shielded from coastal rain to guarantee ready-to-burn moisture levels."
    },
    {
      id: "op-7",
      title: "High-Bay Cured Briquette Stockpile",
      category: "briquette",
      type: "image",
      src: "/media/briquettes-warehouse-stock.jpg",
      location: "Briquette Godown, Khamgaon & Jalgaon",
      specs: "Ready Dispatch: 900+ MT Monthly Capacity",
      description: "Thousands of metric tonnes of cured 90mm biomass briquettes stacked under dry elevated bays in Khamgaon and Jalgaon for immediate dispatch to industrial clients."
    },
    {
      id: "op-8",
      title: "Screened Indonesian Coal Stock Sweep",
      category: "coal",
      type: "video",
      src: "/media/coal-stock-pan-inspection.mp4",
      poster: "/media/coal-stock-pan-inspection-poster.jpg",
      location: "Coal Import Terminal, Mumbai",
      specs: "GCV: 5800+ kcal/kg GAD · Low Ash (< 8%)",
      description: "High-definition sweep along our ready-to-ship screened coal stock in Mumbai verifying uniform sizing, sharp fracture facets, and total absence of stone."
    },
    {
      id: "op-9",
      title: "Split Briquette Internal Compaction",
      category: "briquette",
      type: "image",
      src: "/media/briquette-quality-cut.jpg",
      location: "Quality Audit Lab, Khamgaon",
      specs: "Natural Lignin Bond · High Mechanical Compaction",
      description: "Two freshly cleaved briquettes showing the tightly locked internal fibers and zero void spaces that provide long, steady boiler burning cycles."
    },
    {
      id: "op-10",
      title: "Double-Screened Nut Coal Shovel Audit",
      category: "coal",
      type: "image",
      src: "/media/coal-shovel-inspection.jpg",
      location: "Screening Bay, Mumbai",
      specs: "Nut Grade: 8-25mm · High Volatile Matter",
      description: "Manual shovel sampling revealing lustrous black coal chunks with natural mineral sheen, rapid ignition readiness, and superior thermal efficiency at our Mumbai facility."
    },
    {
      id: "op-11",
      title: "Engineered High-Bay Steel Godown",
      category: "logistics",
      type: "video",
      src: "/media/warehouse-coal-storage-bay.mp4",
      poster: "/media/warehouse-coal-storage-bay-poster.jpg",
      location: "Logistics Terminal, Mumbai",
      specs: "All-Weather Covered Storage · Zero Runoff",
      description: "Structural view inside our massive high-ceiling warehouse ensuring imported coal remains dry, stable, and protected year-round."
    },
    {
      id: "op-12",
      title: "Continuous Briquette Production Bay",
      category: "briquette",
      type: "image",
      src: "/media/briquettes-plant-shed.jpg",
      location: "Manufacturing Floor, Khamgaon & Jalgaon",
      specs: "Daily Output: Continuous Mechanical Briquetting",
      description: "Freshly extruded biomass briquettes cooling in designated ventilation bays before quality check, lot tagging, and truck loading."
    },
    {
      id: "op-13",
      title: "Uniform 8-25 mm Screened Boiler Coal",
      category: "coal",
      type: "image",
      src: "/media/coal-screened-8-25mm.jpg",
      location: "Screening Terminal, Mumbai",
      specs: "Double Screened · Ideal for Stoker Grates",
      description: "Evenly sized 8-25mm boiler coal bed engineered to provide optimal airflow and prevent grate clinkering in high-pressure steam boilers."
    },
    {
      id: "op-14",
      title: "Coal Sizing & Cleanliness Close Review",
      category: "coal",
      type: "video",
      src: "/media/coal-sizing-close-inspection.mp4",
      poster: "/media/coal-sizing-close-inspection-poster.jpg",
      location: "Quality Station, Mumbai",
      specs: "Low Total Moisture · High Net Calorific Value",
      description: "Close camera inspection highlighting clean fracture facets, consistent granulometry, and complete separation of fines at our Mumbai yard."
    },
    {
      id: "op-15",
      title: "1,000+ MT Corn Cob Raw Material Reserve",
      category: "briquette",
      type: "video",
      src: "/media/biomass-corncob-stockpile.mp4",
      poster: "/media/biomass-corncob-stockpile-poster.jpg",
      location: "Agro Sourcing Yard, Jalgaon & Khamgaon",
      specs: "Circular Economy · Direct Farmer Sourcing",
      description: "Huge stock of sun-dried agricultural corn cobs gathered from regional farmers across Khandesh and Vidarbha, supporting circular rural economy."
    },
    {
      id: "op-16",
      title: "Bulk Vessel-Discharged Indonesian Coal",
      category: "coal",
      type: "image",
      src: "/media/coal-bulk-mountain-pile.jpg",
      location: "Mumbai Port Import Terminal",
      specs: "Import Origin: South Kalimantan, Indonesia",
      description: "Vessel-discharged bulk coal reserves at Mumbai port ready for rapid mechanical screening and multi-ton rake/fleet delivery across India."
    }
  ];

  const filteredOperations = operationsMedia.filter((item) => {
    if (galleryFilter === "all") return true;
    if (galleryFilter === "coal") return item.category === "coal";
    if (galleryFilter === "briquette") return item.category === "briquette";
    if (galleryFilter === "video") return item.type === "video";
    return true;
  });

  // Form submission with Resend API direct call & fail-safe mailto fallback
  const handleInquirySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("userName") as string;
    const email = formData.get("userEmail") as string;
    const phone = formData.get("userPhone") as string;
    const fuelType = formData.get("fuelType") as string;
    const message = formData.get("userMsg") as string;

    const emailSubject = `Fuel Enquiry from ${name} - Parth Fuel Corporation`;
    const emailBody = `Hello Parth Fuel Corporation,

I would like to make an enquiry regarding fuel solutions.

Name: ${name}
Email: ${email}
Phone: ${phone}
Fuel Interest: ${fuelType}
Monthly Requirement / Destination:
${message}

Regards,
${name}`;

    toast.loading("Sending enquiry...", { id: "inquiry" });

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer re_FMquLAi5_6w1TpczRh4tZjqdhKMzvZayk"
        },
        mode: "cors",
        body: JSON.stringify({
          from: "onboarding@resend.dev",
          to: "parthfuelcorporation23@gmail.com",
          subject: emailSubject,
          html: `<p><strong>Name:</strong> ${name}</p>
                 <p><strong>Email:</strong> ${email}</p>
                 <p><strong>Phone:</strong> ${phone}</p>
                 <p><strong>Fuel Interest:</strong> ${fuelType}</p>
                 <p><strong>Message / Requirement:</strong></p>
                 <p>${message.replace(/\n/g, "<br/>")}</p>`,
          reply_to: email
        })
      });

      if (response.ok) {
        toast.success("Enquiry sent successfully! Our supply desk will contact you shortly.", { id: "inquiry" });
        e.currentTarget.reset();
      } else {
        throw new Error("Resend API rejected request");
      }
    } catch (error) {
      const mailtoUrl = `mailto:parthfuelcorporation23@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      window.location.href = mailtoUrl;
      toast.success("Opening mail app to complete submission...", { id: "inquiry" });
      e.currentTarget.reset();
    }
  };

  const handleCareerSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("careerName") as string;
    const email = formData.get("careerEmail") as string;
    const phone = formData.get("careerPhone") as string;
    const position = formData.get("careerPosition") as string;
    const message = formData.get("careerMessage") as string;

    const emailSubject = `Job Application: ${position} - ${name}`;
    const emailBody = `Hello Parth Fuel Corporation Hiring Team,

I would like to submit my application for the following position.

Full Name: ${name}
Email Address: ${email}
Contact Number: ${phone}
Desired Position: ${position}
Cover Message / Qualifications:
${message}

Regards,
${name}`;

    toast.loading("Sending application...", { id: "career" });

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer re_FMquLAi5_6w1TpczRh4tZjqdhKMzvZayk"
        },
        mode: "cors",
        body: JSON.stringify({
          from: "onboarding@resend.dev",
          to: "parthfuelcorporation23@gmail.com",
          subject: emailSubject,
          html: `<p><strong>Position Applied For:</strong> ${position}</p>
                 <p><strong>Full Name:</strong> ${name}</p>
                 <p><strong>Email Address:</strong> ${email}</p>
                 <p><strong>Contact Number:</strong> ${phone}</p>
                 <p><strong>Message / Qualifications:</strong></p>
                 <p>${message.replace(/\n/g, "<br/>")}</p>`,
          reply_to: email
        })
      });

      if (response.ok) {
        toast.success("Application submitted successfully!", { id: "career" });
        e.currentTarget.reset();
      } else {
        throw new Error("Resend API rejected request");
      }
    } catch (error) {
      const mailtoUrl = `mailto:parthfuelcorporation23@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      window.location.href = mailtoUrl;
      toast.success("Opening mail app to complete submission...", { id: "career" });
      e.currentTarget.reset();
    }
  };

  const faqs = [
    {
      q: "Where is your coal sourced, screened, and dispatched from?",
      a: "All imported Indonesian coal operations — vessel discharge, multi-deck mechanical screening, and bulk dispatch — are centralized at our Mumbai Hub & Port Terminal. From Mumbai, we coordinate heavy trailer fleets and railway rakes across Maharashtra, Gujarat, Central India, and Southern corridors."
    },
    {
      q: "Where are your biomass briquettes and pellets manufactured?",
      a: "Our biomass briquette and pellet manufacturing plants are situated in Khamgaon and Jalgaon, Maharashtra. Sourcing directly from regional soybean and corn farming belts across Khandesh and Vidarbha, we operate heavy piston extrusion presses delivering 90mm and 70mm high-density eco-fuel."
    },
    {
      q: "How do biomass briquettes compare with raw imported coal?",
      a: "Biomass briquettes are a clean, carbon-neutral alternative with a steady GCV of ~3500 kcal/kg. They contain significantly lower sulphur emissions and average only 8-10% ash compared to high-ash coal types, thereby preventing boiler grid fouling and reducing cleaning costs."
    },
    {
      q: "What sizing options are available for industrial boilers?",
      a: "For coal from our Mumbai terminal, we provide Run of Mine (0-50mm), Pulverized Fines (0-10mm), Double-Screened Nut Coal (8-25mm), Uniform Stoker Coal (8-20mm), and Large Lump Coal (20-50mm). For biomass from Khamgaon & Jalgaon, we offer 90mm and 70mm diameter extruded briquettes and 6mm to 25mm pellets."
    },
    {
      q: "How do you ensure transparency in weight and grades?",
      a: "We operate strictly under our 5-Point Operational Principles. Every delivery includes official weigh-bridge receipts, is secured with single-use numbered security locks, and is backed by representative batch lab test reports for calorific value, moisture, and ash content."
    }
  ];

  return (
    <Layout>
      {/* 1. HERO SECTION (Mobile-First Ergonomic Layout) */}
      <section className="relative min-h-[90vh] lg:min-h-screen flex items-center overflow-hidden bg-[#141618] pt-20 pb-16 sm:py-32">
        {/* Dynamic Background Video with Fast Loading Poster */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/media/loader-loading-coal-truck-poster.jpg')" }}
        >
          <video 
            key={heroVideo}
            autoPlay 
            loop 
            muted 
            playsInline 
            preload="auto"
            poster={heroVideo === "/media/loader-loading-coal-truck.mp4" ? "/media/loader-loading-coal-truck-poster.jpg" : "/godown-poster.jpg"}
            className="w-full h-full object-cover filter brightness-[0.38] contrast-[1.08] transition-opacity duration-700"
            src={heroVideo}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141618]/95 via-[#141618]/80 to-[#141618]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141618] via-transparent to-transparent opacity-95" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl space-y-5 sm:space-y-6">
            {/* Dual Location Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1D2024]/90 border border-[#D87033]/60 text-[#ECE5D8] text-[10px] sm:text-xs font-semibold uppercase tracking-wider backdrop-blur-md shadow-lg">
              <span className="w-2 h-2 rounded-full bg-[#D87033] animate-ping" />
              <span>Coal: Mumbai · Briquettes: Khamgaon & Jalgaon</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-[#ECE5D8] leading-[1.12] sm:leading-[1.08] tracking-tight">
              More Than Fuel<br />
              A Cleaner<br />
              <span className="text-[#D87033] italic">Tomorrow</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-[#ECE5D8]/85 max-w-xl font-sans font-light leading-relaxed">
              Supplying high-calorific imported Indonesian coal screened at our <strong>Mumbai Terminal</strong>, and high-density biomass briquettes manufactured at our <strong>Khamgaon & Jalgaon Plants</strong>. 100% verified weights & certified GCV.
            </p>

            {/* Mobile Thumb-Friendly CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <a 
                href="#products" 
                className="bg-[#D87033] text-white px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl sm:rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#C25F24] transition-all shadow-xl flex items-center justify-center gap-3 group active:scale-95"
              >
                <span>Explore Fuel Products</span>
                <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs group-hover:translate-x-1 transition-transform">→</span>
              </a>

              <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
                <a 
                  href="#operations" 
                  className="bg-[#1D2024]/90 border border-[#ECE5D8]/30 text-[#ECE5D8] px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl sm:rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#1D2024] hover:border-[#D87033] transition-all shadow-md flex items-center justify-center gap-2 group backdrop-blur-md text-center"
                >
                  <Play size={13} className="text-[#D87033] fill-[#D87033]" />
                  <span>Live Media (16)</span>
                </a>

                <a 
                  href="#inquiry-form" 
                  className="border border-[#ECE5D8]/30 bg-black/40 text-[#ECE5D8] hover:text-white px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl sm:rounded-full text-xs font-semibold uppercase tracking-wider hover:border-[#D87033] transition-all text-center"
                >
                  Get Quote
                </a>
              </div>
            </div>

            {/* Live Video Feed Switcher */}
            <div className="pt-2 sm:pt-4 flex items-center gap-2 text-[10px] sm:text-[11px] text-[#ECE5D8]/70 font-sans overflow-x-auto no-scrollbar py-1">
              <span className="uppercase tracking-wider font-semibold text-[#D87033] whitespace-nowrap">Live Feed:</span>
              <button 
                onClick={() => setHeroVideo("/media/loader-loading-coal-truck.mp4")}
                className={`px-2.5 py-1 rounded-md border text-[9px] sm:text-[10px] uppercase tracking-wider transition-all whitespace-nowrap ${heroVideo === "/media/loader-loading-coal-truck.mp4" ? "bg-[#D87033] text-white border-[#D87033]" : "bg-[#141618]/70 border-[#2E3338] hover:text-white"}`}
              >
                Mumbai Coal Loader
              </button>
              <button 
                onClick={() => setHeroVideo("/godown-video.mp4")}
                className={`px-2.5 py-1 rounded-md border text-[9px] sm:text-[10px] uppercase tracking-wider transition-all whitespace-nowrap ${heroVideo === "/godown-video.mp4" ? "bg-[#D87033] text-white border-[#D87033]" : "bg-[#141618]/70 border-[#2E3338] hover:text-white"}`}
              >
                Storage Bay
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Right Brand Badge on Desktop */}
        <div className="absolute bottom-6 right-6 lg:right-12 z-10 text-right hidden md:block">
          <span className="block text-[9px] font-bold tracking-[0.25em] uppercase text-[#D87033]">
            MUMBAI · KHAMGAON · JALGAON
          </span>
          <span className="block text-xs font-serif italic text-[#ECE5D8]/60">
            Parth Fuel Corporation
          </span>
        </div>
      </section>

      {/* 2. STATS BAR (Mobile 2x2 Grid with Rounded Cards) */}
      <section className="bg-[#ECE5D8] text-[#1F2226] py-8 sm:py-10 border-y border-[#DDD5C4] relative z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {[
              { value: "900+ MT", label: "Monthly Capacity", sub: "Khamgaon & Mumbai" },
              { value: "5800+", label: "Indo Coal GCV (kcal)", sub: "Mumbai Terminal" },
              { value: "3500+", label: "Briquette GCV (kcal)", sub: "Khamgaon & Jalgaon" },
              { value: "100% Sealed", label: "Security Numbered Locks", sub: "All Dispatches" },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#F7F2E9] p-3.5 sm:p-4 rounded-xl border border-[#DDD5C4] text-center space-y-0.5 shadow-sm">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#1F2226] tracking-tight">{stat.value}</div>
                <div className="text-[10px] sm:text-[11px] font-bold text-[#D87033] uppercase tracking-wider">{stat.label}</div>
                <div className="text-[9px] sm:text-[10px] text-[#6E747B] font-medium">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR STORY / ROOTED IN PURPOSE (Twin Hub Story) */}
      <section id="about" className="py-16 sm:py-24 md:py-32 bg-[#ECE5D8] text-[#1F2226] relative overflow-hidden scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#D87033]"></span>
                <span className="text-[#D87033] text-xs font-bold tracking-[0.25em] uppercase">OUR STORY & HUBS</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#1F2226] leading-tight">
                Two Dedicated Hubs,<br />One Clean Vision
              </h2>

              <p className="text-[#6E747B] text-sm sm:text-base leading-relaxed font-sans">
                Parth Fuel Corporation was founded by Mahesh Mal with a clear mission: to provide Indian industry with uncompromised solid fuel supply chains. To maximize efficiency, we engineered two distinct hubs:
              </p>

              <div className="space-y-3 pt-1">
                <div className="p-3.5 bg-[#F7F2E9] rounded-xl border border-[#DDD5C4] space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D87033]">
                    <span className="w-2 h-2 rounded-full bg-[#D87033]" />
                    <span>Mumbai Terminal · Imported Indonesian Coal</span>
                  </div>
                  <p className="text-xs text-[#1F2226]/80 leading-relaxed font-sans">
                    Handles vessel discharge, multi-deck screening into 0-10, 8-20, 8-25, and 20-50mm calibrated fractions, bulk storage, and pan-India railway rake / trailer dispatch.
                  </p>
                </div>

                <div className="p-3.5 bg-[#F7F2E9] rounded-xl border border-[#DDD5C4] space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-600" />
                    <span>Khamgaon & Jalgaon Plants · Biomass Briquettes & Pellets</span>
                  </div>
                  <p className="text-xs text-[#1F2226]/80 leading-relaxed font-sans">
                    State-of-the-art biomass manufacturing facilities converting 100% natural soybean and corn agro-residues into dense 90mm and 70mm eco-friendly briquettes with zero chemical binders.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a 
                  href="#operations" 
                  className="inline-flex items-center gap-2 bg-[#1F2226] text-[#ECE5D8] px-5 py-3 rounded-xl sm:rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#D87033] transition-all"
                >
                  <span>View On-Ground Media</span>
                  <span>→</span>
                </a>
                <a 
                  href="#presence" 
                  className="inline-flex items-center gap-2 border border-[#1F2226] text-[#1F2226] px-5 py-3 rounded-xl sm:rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#1F2226] hover:text-white transition-all"
                >
                  <span>Supply Network</span>
                </a>
              </div>
            </div>

            {/* Right Photo Frame */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-md bg-[#F7F2E9] p-3 sm:p-4 shadow-xl border border-[#DDD5C4] rounded-2xl">
                {/* Real Briquette Press Machine Photo */}
                <div className="overflow-hidden rounded-xl border border-[#DDD5C4] relative group aspect-[4/3] cursor-pointer" onClick={() => setLightboxImage("/media/briquette-press-machine.jpg")}>
                  <img 
                    src="/media/briquette-press-machine.jpg" 
                    alt="Authentic heavy-duty Briquetting machine at Khamgaon plant" 
                    className="w-full h-full object-cover filter contrast-[1.05] group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-amber-950/10 pointer-events-none" />
                  <div className="absolute bottom-2 left-2 bg-[#141618]/90 text-[#ECE5D8] px-2.5 py-1 rounded text-[10px] font-mono uppercase">
                    Briquette Manufacturing Press · Khamgaon
                  </div>
                </div>

                {/* Hand Stamp & Handwritten Postal Box */}
                <div className="mt-3 pt-2.5 border-t border-dashed border-[#DDD5C4] flex items-center justify-between text-xs">
                  <div className="font-script text-[#D87033] text-lg sm:text-xl font-bold">
                    Mumbai (Coal) · Khamgaon & Jalgaon (Briquettes)
                  </div>
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-[#D87033]/60 flex flex-col items-center justify-center text-[7px] font-bold text-[#D87033] uppercase leading-none">
                    <span>MH</span>
                    <span>2022</span>
                    <span>VERIFIED</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR PRODUCTS / POWERING INDUSTRIES RESPONSIBLY */}
      <section id="products" className="py-16 sm:py-24 md:py-32 bg-[#141618] text-[#ECE5D8] scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="space-y-3 sm:space-y-4 max-w-xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#D87033]"></span>
                <span className="text-[#D87033] text-xs font-bold tracking-[0.25em] uppercase">OUR PRODUCTS</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#ECE5D8] leading-tight">
                Powering Industries<br />Responsibly
              </h2>

              <p className="text-[#ECE5D8]/70 text-xs sm:text-sm font-sans leading-relaxed">
                Calibrated Indonesian coal screened in <strong>Mumbai</strong> and high-density biomass briquettes & pellets produced in <strong>Khamgaon & Jalgaon</strong>.
              </p>
            </div>

            {/* Mobile-Friendly Horizontal Pill Tab Switcher */}
            <div className="flex items-center gap-1.5 bg-[#1D2024] p-1.5 rounded-2xl border border-[#2E3338] overflow-x-auto no-scrollbar w-full sm:w-auto">
              {[
                { id: "briquettes", label: "Briquettes (Khamgaon & Jalgaon)" },
                { id: "indonesian-coal", label: "Coal (Mumbai)" },
                { id: "pellets", label: "Biomass Pellets" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3.5 sm:px-5 py-2 rounded-xl text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${activeTab === tab.id ? "bg-[#D87033] text-white shadow-md" : "text-[#ECE5D8]/70 hover:text-white"}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3 Featured Product Overview Cards with REAL PHOTOS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
            {[
              { 
                img: "/media/coal-godown-stock.jpg", 
                title: "Imported Coal · Mumbai", 
                subtitle: "Vessel-imported, double-screened nut & lump coal with 5800+ kcal GCV at Mumbai yard.", 
                tabId: "indonesian-coal",
                badge: "Mumbai Hub · 5800+ kcal"
              },
              { 
                img: "/media/briquettes-warehouse-stock.jpg", 
                title: "Biomass Briquettes · Khamgaon & Jalgaon", 
                subtitle: "High-density 90mm & 70mm eco fuel manufactured from 100% pure agro residues.", 
                tabId: "briquettes",
                badge: "Khamgaon & Jalgaon · 3500+ kcal"
              },
              { 
                img: "/media/briquette-quality-cut.jpg", 
                title: "Biomass Pellets", 
                subtitle: "Uniform 6mm to 25mm compressed pellets for automated stoker systems and fluidised beds.", 
                tabId: "pellets",
                badge: "Automated Feed · 3800+ kcal"
              }
            ].map((pCard) => (
              <div 
                key={pCard.title}
                onClick={() => setActiveTab(pCard.tabId as any)}
                className={`bg-[#1D2024] rounded-2xl overflow-hidden border border-[#2E3338] hover:border-[#D87033] transition-all cursor-pointer group shadow-xl ${activeTab === pCard.tabId ? 'ring-2 ring-[#D87033]' : ''}`}
              >
                <div className="h-52 sm:h-60 overflow-hidden relative">
                  <img 
                    src={pCard.img} 
                    alt={pCard.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1D2024] via-transparent to-transparent opacity-75" />
                  <div className="absolute top-3 left-3 bg-[#D87033] text-white px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider shadow">
                    {pCard.badge}
                  </div>
                </div>
                <div className="p-5 sm:p-6 space-y-2.5">
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-[#ECE5D8] group-hover:text-[#D87033] transition-colors">{pCard.title}</h3>
                  <p className="text-xs text-[#ECE5D8]/70 font-sans leading-relaxed">{pCard.subtitle}</p>
                  <div className="pt-2 flex items-center justify-between text-xs text-[#D87033] font-semibold uppercase tracking-wider">
                    <span>Inspect Specs</span>
                    <span className="w-5 h-5 rounded-full border border-[#D87033] flex items-center justify-center group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Active Product Technical Details & Lab Values */}
          <div className="bg-[#1D2024] rounded-2xl border border-[#2E3338] p-5 sm:p-8 md:p-12 shadow-2xl">
            {/* Briquettes Tab */}
            {activeTab === "briquettes" && (
              <div className="space-y-8 sm:space-y-10 animate-fade-in">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
                  <div className="rounded-2xl overflow-hidden shadow-2xl bg-black relative aspect-video border border-[#2E3338]">
                    <video 
                      autoPlay loop muted playsInline preload="auto" poster="/media/briquette-high-density-cylinder-poster.jpg"
                      className="w-full h-full object-cover"
                      src="/media/briquette-high-density-cylinder.mp4"
                    />
                    <div className="absolute top-3 left-3 bg-[#D87033] text-white px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider shadow">
                      90mm Density & Quality Test · Khamgaon & Jalgaon
                    </div>
                  </div>

                  <div className="space-y-3 sm:space-y-4">
                    <div className="inline-block text-[10px] font-bold tracking-wider uppercase text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-md border border-emerald-500/30">
                      Manufactured in Khamgaon & Jalgaon
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#ECE5D8]">Biomass Briquettes Specifications</h3>
                    <p className="text-xs sm:text-sm text-[#ECE5D8]/75 leading-relaxed font-sans">
                      Manufactured under extreme mechanical piston pressure at our <strong>Khamgaon and Jalgaon plants</strong> using seasoned agricultural residues (soybean and corn crops). Zero artificial chemical binders are added — the natural lignin binds the cylinders into a rock-hard solid fuel with steady, smoke-free combustion.
                    </p>
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <div className="p-3 bg-[#141618] rounded-xl border border-[#2E3338]">
                        <h4 className="text-xs font-bold text-[#D87033] mb-0.5">Diameters</h4>
                        <p className="text-[11px] text-[#ECE5D8]/70">90mm and 70mm industrial sizes.</p>
                      </div>
                      <div className="p-3 bg-[#141618] rounded-xl border border-[#2E3338]">
                        <h4 className="text-xs font-bold text-[#D87033] mb-0.5">Production Centers</h4>
                        <p className="text-[11px] text-[#ECE5D8]/70">Khamgaon & Jalgaon, Maharashtra.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sample Lightbox Gallery with Real Photos */}
                <div className="space-y-3 pt-4 border-t border-[#2E3338]">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#ECE5D8]">Authentic Briquette Batches (Tap to enlarge)</h4>
                    <span className="text-[10px] text-[#ECE5D8]/50">Khamgaon & Jalgaon Footage</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                    {briquetteImages.map((img, idx) => (
                      <div 
                        key={idx} 
                        onClick={() => setLightboxImage(img.src)} 
                        className="cursor-pointer overflow-hidden rounded-xl border border-[#2E3338] hover:border-[#D87033] aspect-square relative group shadow-md"
                      >
                        <img src={img.src} alt={img.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 flex flex-col justify-end p-2.5 transition-opacity">
                          <span className="text-xs text-white font-bold">{img.label}</span>
                          <span className="text-[9px] text-[#ECE5D8]/80 line-clamp-2">{img.caption}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lab Values Table */}
                <div className="space-y-3 pt-4 border-t border-[#2E3338]">
                  <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#ECE5D8] text-center">Certified Lab Values · Khamgaon & Jalgaon Plants</h4>
                  <div className="overflow-x-auto rounded-xl border border-[#2E3338] bg-[#141618] no-scrollbar">
                    <table className="w-full text-left text-xs min-w-[500px]">
                      <thead>
                        <tr className="bg-[#2E3338]/50 text-[#ECE5D8] border-b border-[#2E3338]">
                          <th className="p-3 font-bold uppercase tracking-wider">Briquette Type</th>
                          <th className="p-3 font-bold uppercase tracking-wider">Raw Material</th>
                          <th className="p-3 font-bold uppercase tracking-wider">GCV (kcal/kg)</th>
                          <th className="p-3 font-bold uppercase tracking-wider">Ash %</th>
                          <th className="p-3 font-bold uppercase tracking-wider">Moisture</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#2E3338]">
                        {[
                          { type: "Soyabean Briquettes", material: "Soyabean Husk", gcv: "3500 (±200)", ash: "Less than 10%", moisture: "< 10%" },
                          { type: "Corn Briquettes", material: "Corn Cob Residue", gcv: "3500 (±200)", ash: "Less than 10%", moisture: "< 10%" },
                          { type: "Mixed Agro Briquettes", material: "Soyabean + Corn Blend", gcv: "3600 (±150)", ash: "8% to 10%", moisture: "< 10%" }
                        ].map((row, idx) => (
                          <tr key={idx} className="hover:bg-[#1D2024] transition-colors">
                            <td className="p-3 font-semibold text-[#D87033]">{row.type}</td>
                            <td className="p-3 text-[#ECE5D8]/80">{row.material}</td>
                            <td className="p-3 font-semibold text-white">{row.gcv}</td>
                            <td className="p-3 text-[#ECE5D8]/70">{row.ash}</td>
                            <td className="p-3 text-[#ECE5D8]/70">{row.moisture}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Pellets Tab */}
            {activeTab === "pellets" && (
              <div className="space-y-8 sm:space-y-10 animate-fade-in">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
                  <div className="space-y-3 sm:space-y-4">
                    <div className="inline-block text-[10px] font-bold tracking-wider uppercase text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-md border border-emerald-500/30">
                      Automated Boiler Fuel
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#ECE5D8]">High-Density Biomass Pellets</h3>
                    <p className="text-xs sm:text-sm text-[#ECE5D8]/75 leading-relaxed font-sans">
                      Manufactured under extreme mechanical compression for uniform density, zero dusting, and effortless automated feeding in stoker boilers, pneumatic feeds, and fluidised combustion chambers. Produced in our Maharashtra facilities.
                    </p>
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <div className="p-3 bg-[#141618] rounded-xl border border-[#2E3338]">
                        <h4 className="text-xs font-bold text-[#D87033] mb-0.5">Diameter Range</h4>
                        <p className="text-[11px] text-[#ECE5D8]/70">6mm, 8mm, 10mm up to 25mm.</p>
                      </div>
                      <div className="p-3 bg-[#141618] rounded-xl border border-[#2E3338]">
                        <h4 className="text-xs font-bold text-[#D87033] mb-0.5">Clean Combustion</h4>
                        <p className="text-[11px] text-[#ECE5D8]/70">Low fly ash with pure sawdust/soya inputs.</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-2xl border border-[#2E3338] h-[240px] sm:h-[280px]">
                    <img src="/media/briquette-density-hands.jpg" alt="High density pellets and biomass fuel inspection" className="w-full h-full object-cover" />
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#2E3338]">
                  <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#ECE5D8] text-center">Pellet Technical Lab Specifications</h4>
                  <div className="overflow-x-auto rounded-xl border border-[#2E3338] bg-[#141618] no-scrollbar">
                    <table className="w-full text-left text-xs min-w-[500px]">
                      <thead>
                        <tr className="bg-[#2E3338]/50 text-[#ECE5D8] border-b border-[#2E3338]">
                          <th className="p-3 font-bold uppercase tracking-wider">Pellet Type</th>
                          <th className="p-3 font-bold uppercase tracking-wider">Raw Material</th>
                          <th className="p-3 font-bold uppercase tracking-wider">GCV (kcal/kg)</th>
                          <th className="p-3 font-bold uppercase tracking-wider">Ash %</th>
                          <th className="p-3 font-bold uppercase tracking-wider">Moisture</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#2E3338]">
                        {[
                          { type: "Sawdust Pellets", material: "Seasoned Sawdust", gcv: "4000 to 4200", ash: "< 5%", moisture: "6%" },
                          { type: "Soya Pellets", material: "Soya Husk", gcv: "Above 3600", ash: "10%", moisture: "10%" },
                          { type: "Wood & Agro Blend", material: "Hardwood + Agro", gcv: "3800 to 4000", ash: "< 7%", moisture: "7%" }
                        ].map((row, idx) => (
                          <tr key={idx} className="hover:bg-[#1D2024] transition-colors">
                            <td className="p-3 font-semibold text-[#D87033]">{row.type}</td>
                            <td className="p-3 text-[#ECE5D8]/80">{row.material}</td>
                            <td className="p-3 font-semibold text-white">{row.gcv}</td>
                            <td className="p-3 text-[#ECE5D8]/70">{row.ash}</td>
                            <td className="p-3 text-[#ECE5D8]/70">{row.moisture}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Indonesian Coal Tab (ALL COAL -> MUMBAI) */}
            {activeTab === "indonesian-coal" && (
              <div className="space-y-8 sm:space-y-10 animate-fade-in">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
                  <div className="space-y-3 sm:space-y-4">
                    <div className="inline-block text-[10px] font-bold tracking-wider uppercase text-[#D87033] bg-[#D87033]/10 px-3 py-1 rounded-md border border-[#D87033]/30">
                      Dispatched from Mumbai Hub & Port Terminal
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#ECE5D8]">Imported Indonesian Coal · Mumbai</h3>
                    <p className="text-xs sm:text-sm text-[#ECE5D8]/75 leading-relaxed font-sans">
                      All imported coal shipments are discharged, graded, and screened directly at our <strong>Mumbai Port and Stockyard Hub</strong>. Characterized by high volatile matter (38-42%), rapid ignition response, low ash (typically 4-8%), and Gross As-Received calorific value exceeding 5800 kcal/kg.
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#ECE5D8]/85">
                      <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#D87033]" /> Sourced from South & East Kalimantan, Indonesia</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#D87033]" /> Double-screened in Mumbai to eliminate fines & dust</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#D87033]" /> Direct railway rake & road trailer dispatch from Mumbai</li>
                    </ul>
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-2xl border border-[#2E3338] h-[240px] sm:h-[280px]">
                    <img src="/media/coal-godown-stock.jpg" alt="Indonesian Coal Stockpile at Mumbai covered terminal" className="w-full h-full object-cover" />
                  </div>
                </div>

                {/* Sizing Selector with Touch-Friendly Horizontal Swipe */}
                <div className="space-y-4 pt-4 border-t border-[#2E3338]">
                  <div className="text-center space-y-1">
                    <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#ECE5D8]">Screened Sizes at Mumbai Hub</h4>
                    <p className="text-[11px] text-[#ECE5D8]/50">Swipe or tap a size to inspect actual live media</p>
                  </div>
                  
                  <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar py-2 px-1">
                    {Object.keys(coalSizesDetails).map((sizeKey) => (
                      <button
                        key={sizeKey}
                        onClick={() => setSelectedCoalSize(sizeKey as any)}
                        className={`px-4 py-2 rounded-xl sm:rounded-full text-xs font-semibold border transition-all whitespace-nowrap shrink-0 active:scale-95 ${selectedCoalSize === sizeKey ? "bg-[#D87033] border-[#D87033] text-white shadow-lg" : "bg-[#141618] border-[#2E3338] text-[#ECE5D8]/70 hover:text-white"}`}
                      >
                        {sizeKey} mm
                      </button>
                    ))}
                  </div>

                  <div className="bg-[#141618] rounded-2xl border border-[#2E3338] p-4 sm:p-6 shadow-xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                      <div className="rounded-xl overflow-hidden bg-black aspect-video relative border border-[#2E3338]">
                        {coalSizesDetails[selectedCoalSize].mediaType === "video" ? (
                          <video 
                            key={selectedCoalSize}
                            autoPlay loop muted playsInline preload="auto" 
                            poster={coalSizesDetails[selectedCoalSize].poster}
                            className="w-full h-full object-cover"
                            src={coalSizesDetails[selectedCoalSize].src}
                          />
                        ) : (
                          <img 
                            key={selectedCoalSize}
                            src={coalSizesDetails[selectedCoalSize].src} 
                            alt={coalSizesDetails[selectedCoalSize].name} 
                            className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
                            onClick={() => setLightboxImage(coalSizesDetails[selectedCoalSize].src)}
                          />
                        )}
                        <div className="absolute top-3 left-3 bg-[#D87033] text-white px-2.5 py-1 rounded text-[9px] sm:text-[10px] font-mono uppercase font-bold shadow">
                          {selectedCoalSize} mm Sample · Mumbai Terminal
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h5 className="text-lg sm:text-xl font-serif font-bold text-[#D87033]">{coalSizesDetails[selectedCoalSize].name}</h5>
                        <p className="text-xs sm:text-sm text-[#ECE5D8]/75 leading-relaxed font-sans">
                          {coalSizesDetails[selectedCoalSize].desc}
                        </p>
                        <div className="pt-2 flex flex-wrap items-center gap-3">
                          <span className="inline-block text-[10px] font-bold tracking-wider uppercase bg-[#D87033]/20 text-[#D87033] px-3 py-1 rounded-full border border-[#D87033]/30">
                            Available in Bulk at Mumbai Port
                          </span>
                          <a href="#inquiry-form" className="text-xs text-[#ECE5D8] hover:text-[#D87033] underline transition-colors">
                            Request Quote for {selectedCoalSize} mm →
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. LIVE PLANT & YARD OPERATIONS SHOWCASE (Mobile Horizontal Scrolling Filter) */}
      <section id="operations" className="py-16 sm:py-24 md:py-32 bg-[#191C20] text-[#ECE5D8] border-t border-[#2E3338] scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3 sm:space-y-4">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#D87033]"></span>
              <span className="text-[#D87033] text-xs font-bold tracking-[0.25em] uppercase">ON-GROUND VERIFICATION</span>
              <span className="h-px w-8 bg-[#D87033]"></span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#ECE5D8] leading-tight">
              Live Plant & Yard Operations
            </h2>

            <p className="text-xs sm:text-sm text-[#ECE5D8]/70 leading-relaxed font-sans max-w-2xl mx-auto">
              Authentic on-site video reels and photography from our <strong>Mumbai Coal Terminal</strong>, and our <strong>Khamgaon & Jalgaon Briquetting Plants</strong>.
            </p>

            {/* Mobile-Ergonomic Horizontal Scroll Filter Bar (NO Vertical Stack!) */}
            <div className="pt-3 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar py-2 px-1">
              {[
                { id: "all", label: "All Footage (16)" },
                { id: "coal", label: "Coal Yard (Mumbai) (7)" },
                { id: "briquette", label: "Briquette Plants (Khamgaon & Jalgaon) (6)" },
                { id: "video", label: "Video Reels & Loading (6)" }
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setGalleryFilter(filter.id as any)}
                  className={`px-4 py-2 rounded-xl sm:rounded-full text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 active:scale-95 ${galleryFilter === filter.id ? "bg-[#D87033] text-white shadow-lg" : "bg-[#141618] text-[#ECE5D8]/70 border border-[#2E3338] hover:text-white"}`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Media Grid (1 col mobile, 2 col tablet, 4 col desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredOperations.map((item) => (
              <div 
                key={item.id}
                onClick={() => setSelectedOperation(item)}
                className="bg-[#141618] rounded-2xl overflow-hidden border border-[#2E3338] hover:border-[#D87033] transition-all cursor-pointer group shadow-xl flex flex-col justify-between active:scale-[0.99]"
              >
                <div className="aspect-[4/3] relative overflow-hidden bg-black">
                  <img 
                    src={item.type === "video" ? (item.poster || item.src) : item.src} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-80" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow ${item.type === 'video' ? 'bg-[#D87033] text-white' : 'bg-emerald-700 text-white'}`}>
                      {item.type === 'video' ? 'Video Reel' : 'HD Photo'}
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-black/70 text-[#ECE5D8] border border-[#2E3338]">
                      {item.category === 'coal' ? 'Mumbai' : 'Khamgaon / Jalgaon'}
                    </span>
                  </div>

                  {/* Play Icon for Videos */}
                  {item.type === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-[#D87033]/90 text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <Play size={20} className="fill-white ml-0.5" />
                      </div>
                    </div>
                  )}

                  {/* Eye Icon for Photos */}
                  {item.type === "image" && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center backdrop-blur-sm">
                        <Eye size={18} />
                      </div>
                    </div>
                  )}

                  <div className="absolute bottom-2.5 left-3 right-3 text-[10px] text-[#ECE5D8]/90 font-mono flex items-center justify-between">
                    <span className="truncate">{item.location}</span>
                  </div>
                </div>

                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#ECE5D8] group-hover:text-[#D87033] transition-colors line-clamp-1">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-[#ECE5D8]/65 font-sans line-clamp-2 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#2E3338]/60 flex items-center justify-between text-[10px] font-semibold text-[#D87033]">
                    <span className="uppercase tracking-wider truncate mr-2">{item.specs}</span>
                    <span className="shrink-0 group-hover:translate-x-1 transition-transform">Inspect →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR PRESENCE & PAN-INDIA REACH (Mumbai & Khamgaon-Jalgaon Dual Hubs) */}
      <section id="presence" className="py-16 sm:py-24 md:py-32 bg-[#ECE5D8] text-[#1F2226] relative overflow-hidden scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#D87033]"></span>
                <span className="text-[#D87033] text-xs font-bold tracking-[0.25em] uppercase">STRATEGIC REACH</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#1F2226] leading-tight">
                Our Presence &<br />Supply Network
              </h2>

              <p className="text-[#6E747B] text-sm sm:text-base leading-relaxed font-sans">
                Parth Fuel Corporation operates two strategic supply centers tailored to client industrial demands across Western, Central, and Southern India:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1">
                <div className="bg-[#F7F2E9] p-4 rounded-xl border border-[#DDD5C4] space-y-1.5 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D87033]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#D87033]">Mumbai Hub · Coal</span>
                  </div>
                  <p className="text-xs text-[#1F2226]/80 leading-relaxed font-sans">
                    Port discharge, multi-deck screening, and direct rail rake / trailer transit to Gujarat, Maharashtra, MP & South India.
                  </p>
                </div>

                <div className="bg-[#F7F2E9] p-4 rounded-xl border border-[#DDD5C4] space-y-1.5 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Khamgaon & Jalgaon · Briquettes</span>
                  </div>
                  <p className="text-xs text-[#1F2226]/80 leading-relaxed font-sans">
                    Manufacturing plants supplying 90mm biomass briquettes to Vidarbha, Khandesh, Marathwada, and Western Maharashtra.
                  </p>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-wider text-[#1F2226]">
                <div className="flex items-center gap-2">
                  <Truck size={16} className="text-[#D87033]" />
                  <span>24-48 Hr Fast Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-[#D87033]" />
                  <span>Numbered Security Seals</span>
                </div>
              </div>
            </div>

            {/* Right Map/Infrastructure Visual */}
            <div className="lg:col-span-6">
              <div className="bg-[#141618] text-[#ECE5D8] rounded-2xl p-5 sm:p-8 border border-[#2E3338] shadow-2xl space-y-5">
                <div className="flex items-center justify-between border-b border-[#2E3338] pb-3 sm:pb-4">
                  <div>
                    <h3 className="font-serif font-bold text-lg sm:text-xl text-[#ECE5D8]">Mumbai & Khamgaon / Jalgaon Hubs</h3>
                    <p className="text-xs text-[#ECE5D8]/60">Maharashtra Industrial & Port Corridors</p>
                  </div>
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#D87033]/20 flex items-center justify-center text-[#D87033]">
                    <MapPin size={20} />
                  </div>
                </div>

                {/* Screening Plant Visual Backdrop */}
                <div className="rounded-xl overflow-hidden border border-[#2E3338] aspect-video relative group cursor-pointer" onClick={() => setLightboxImage("/media/coal-screening-plant.jpg")}>
                  <img src="/media/coal-screening-plant.jpg" alt="Screening plant and distribution siding" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-3 sm:p-4">
                    <span className="text-xs font-semibold text-white">Central Screening Station & Dispatch Yard</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
                  <div className="p-2.5 sm:p-3 bg-[#1D2024] rounded-xl border border-[#2E3338]">
                    <div className="text-lg sm:text-xl font-bold font-serif text-[#D87033]">900+ MT</div>
                    <div className="text-[9px] sm:text-[10px] text-[#ECE5D8]/60 uppercase tracking-wider">Monthly Dispatch</div>
                  </div>
                  <div className="p-2.5 sm:p-3 bg-[#1D2024] rounded-xl border border-[#2E3338]">
                    <div className="text-lg sm:text-xl font-bold font-serif text-[#D87033]">24-48 Hr</div>
                    <div className="text-[9px] sm:text-[10px] text-[#ECE5D8]/60 uppercase tracking-wider">Fast Transit</div>
                  </div>
                  <div className="p-2.5 sm:p-3 bg-[#1D2024] rounded-xl border border-[#2E3338]">
                    <div className="text-lg sm:text-xl font-bold font-serif text-[#D87033]">Rake & Fleet</div>
                    <div className="text-[9px] sm:text-[10px] text-[#ECE5D8]/60 uppercase tracking-wider">Multi-Modal</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE PARTH / A RESPONSIBLE ENERGY PARTNER */}
      <section id="why-us" className="py-16 sm:py-24 md:py-32 bg-[#141618] text-[#ECE5D8] relative overflow-hidden scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#D87033]"></span>
              <span className="text-[#D87033] text-xs font-bold tracking-[0.25em] uppercase">WHY CHOOSE PARTH</span>
              <span className="h-px w-8 bg-[#D87033]"></span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#ECE5D8]">
              A Responsible<br />Energy Partner
            </h2>
          </div>

          {/* 4 Icon Badges Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto mb-12 sm:mb-16">
            {[
              { icon: ShieldCheck, title: "Assured Quality", desc: "Every batch lab-tested for GCV, moisture, and ash parameters." },
              { icon: Truck, title: "Timely Delivery", desc: "Reliable fleet network with live dispatch updates." },
              { icon: MapPin, title: "Mumbai & Vidarbha Hubs", desc: "Strategic rail siding in Mumbai & plants in Khamgaon & Jalgaon." },
              { icon: Leaf, title: "Sustainable Solutions", desc: "High-GCV biomass briquettes lowering plant carbon footprint." }
            ].map((badge) => (
              <div key={badge.title} className="bg-[#1D2024] border border-[#2E3338] hover:border-[#D87033] rounded-2xl p-5 sm:p-6 text-center space-y-2.5 shadow-lg transition-all group">
                <div className="w-12 h-12 rounded-full bg-[#141618] border border-[#2E3338] group-hover:border-[#D87033] text-[#ECE5D8] flex items-center justify-center mx-auto transition-colors">
                  <badge.icon size={22} className="text-[#D87033]" />
                </div>
                <h3 className="font-serif font-bold text-base sm:text-lg text-[#ECE5D8]">{badge.title}</h3>
                <p className="text-xs text-[#ECE5D8]/60 font-sans leading-relaxed">{badge.desc}</p>
              </div>
            ))}
          </div>

          {/* Calligraphic Note */}
          <div className="text-center">
            <span className="font-script text-2xl sm:text-4xl text-[#D87033] font-bold inline-block transform -rotate-1">
              "Energy today, A better tomorrow"
            </span>
          </div>
        </div>
      </section>

      {/* 8. OUR PROCESS */}
      <section id="services" className="py-16 sm:py-24 md:py-32 bg-[#191C20] text-[#ECE5D8] scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#D87033]"></span>
              <span className="text-[#D87033] text-xs font-bold tracking-[0.25em] uppercase">OUR PROCESS</span>
              <span className="h-px w-8 bg-[#D87033]"></span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#ECE5D8]">
              From Source<br />to Your Industry
            </h2>
          </div>

          {/* 4 Step Timeline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative max-w-5xl mx-auto mb-16">
            {[
              { icon: Layers, step: "1. Sourcing", desc: "Indonesian mines (discharged at Mumbai) & regional agro farmers (Khamgaon & Jalgaon)" },
              { icon: Search, step: "2. Precision Screening", desc: "Dual-conveyor sizing in Mumbai into calibrated boiler fractions" },
              { icon: Truck, step: "3. Sealed Transport", desc: "Single-use numbered locks & computerized weigh-slips on all trucks" },
              { icon: Factory, step: "4. Boiler Feed Supply", desc: "Direct to client furnace bays with certified representative lab report" }
            ].map((st) => (
              <div key={st.step} className="text-center space-y-3 bg-[#141618] p-5 sm:p-6 rounded-2xl border border-[#2E3338] hover:border-[#D87033] transition-all">
                <div className="w-14 h-14 rounded-full bg-[#1D2024] border-2 border-[#2E3338] text-[#ECE5D8] flex items-center justify-center mx-auto transition-colors shadow-lg">
                  <st.icon size={22} className="text-[#D87033]" />
                </div>
                <h3 className="font-serif font-bold text-base sm:text-lg text-[#ECE5D8]">{st.step}</h3>
                <p className="text-xs text-[#ECE5D8]/60 font-sans leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>

          {/* 5-Point Operational Transparency Details */}
          <div className="bg-[#141618] rounded-2xl p-6 sm:p-10 border border-[#2E3338] shadow-2xl">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-center mb-8 text-[#ECE5D8]">Our 5-Point Operational Principles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 text-left">
              {[
                { step: "01", title: "Mines Receipts", desc: "Official weigh-bridge receipts for every dispatch lot." },
                { step: "02", title: "Security Seal", desc: "Single-use numbered lock seals on all cargo trucks." },
                { step: "03", title: "Live Dispatch", desc: "SMS/Email notifications with Truck No. and Live ETA." },
                { step: "04", title: "Quality Audit", desc: "Batch test certificates provided for calorific and moisture values." },
                { step: "05", title: "Monthly Review", desc: "Dedicated account manager to streamline monthly requirements." }
              ].map((p) => (
                <div key={p.step} className="space-y-1.5 bg-[#1D2024] p-4 rounded-xl border border-[#2E3338]">
                  <div className="text-xl font-serif font-bold text-[#D87033]">{p.step}</div>
                  <h4 className="font-bold text-xs sm:text-sm text-[#ECE5D8]">{p.title}</h4>
                  <p className="text-xs text-[#ECE5D8]/60 font-sans leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. TRUSTED BY DIVERSE INDUSTRIES */}
      <section id="clients" className="py-16 sm:py-24 md:py-32 bg-[#ECE5D8] text-[#1F2226] scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 space-y-2">
            <span className="text-[#D87033] text-xs font-bold tracking-[0.25em] uppercase">TRUSTED BY</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#1F2226]">
              DIVERSE INDUSTRIES
            </h2>
          </div>

          {/* Industry Icons Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4 max-w-6xl mx-auto mb-10 text-center">
            {[
              { icon: Factory, label: "Power Plants" },
              { icon: Factory, label: "Cement" },
              { icon: Layers, label: "Steel & Mills" },
              { icon: Shirt, label: "Textile & Dye" },
              { icon: FlaskConical, label: "Chemical" },
              { icon: Droplets, label: "Food Agro" },
              { icon: FileText, label: "Paper & Pulp" },
              { icon: Flame, label: "Distilleries" }
            ].map((ind) => (
              <div key={ind.label} className="bg-[#F7F2E9] border border-[#DDD5C4] rounded-xl p-3 sm:p-4 flex flex-col items-center justify-center gap-1.5 hover:border-[#D87033] transition-colors shadow-sm">
                <ind.icon size={20} className="text-[#D87033]" />
                <span className="text-[10px] sm:text-[11px] font-semibold text-[#1F2226] font-sans">{ind.label}</span>
              </div>
            ))}
          </div>

          <div className="text-center sm:text-right max-w-5xl mx-auto">
            <span className="font-script text-2xl sm:text-3xl text-[#D87033] font-bold inline-block transform rotate-1">
              "Industries Grow, Nations Grow"
            </span>
          </div>
        </div>
      </section>

      {/* 10. FOUNDER & LEADERSHIP PROFILE (Mahesh Mal) */}
      <section className="py-16 sm:py-20 bg-[#141618] text-[#ECE5D8] border-t border-[#2E3338]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="bg-[#1D2024] rounded-2xl border border-[#2E3338] p-6 sm:p-8 md:p-12 max-w-5xl mx-auto shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
              <div className="md:col-span-4 flex justify-center">
                <img 
                  src="/owner-mahesh-mal.jpeg" 
                  alt="Mahesh Mal - Founder & Managing Director" 
                  className="w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 rounded-full object-cover border-4 border-[#D87033] shadow-2xl"
                />
              </div>
              <div className="md:col-span-8 space-y-2.5 text-center md:text-left">
                <span className="text-xs uppercase tracking-[0.2em] text-[#D87033] font-bold">Leadership & Vision</span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#ECE5D8]">Mahesh Mal</h3>
                <p className="text-xs font-semibold text-[#ECE5D8]/60 uppercase tracking-wider">Founder & Managing Director</p>
                <p className="text-xs sm:text-sm text-[#ECE5D8]/80 italic leading-relaxed font-sans pt-1">
                  "At Parth Fuel Corporation, our mission is to eliminate unreliability from industrial solid fuel procurement. With our dedicated coal screening hub at Mumbai and our biomass briquetting plants in Khamgaon and Jalgaon, we ensure uncompromised GCV, verified weigh-bridge slips, and dependable delivery continuity."
                </p>
                <div className="pt-2 flex justify-center md:justify-start gap-4 text-xs">
                  <a href="tel:+919881125511" className="text-[#D87033] hover:underline flex items-center gap-1.5 font-semibold">
                    <Phone size={14} /> +91 9881125511
                  </a>
                  <a href="mailto:parthfuelcorporation23@gmail.com" className="text-[#ECE5D8]/70 hover:text-white flex items-center gap-1.5">
                    <Mail size={14} /> Email Office
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. INQUIRY FORM & CAREERS SECTION */}
      <section id="inquiry-form" className="py-16 sm:py-20 bg-[#141618] text-[#ECE5D8] border-t border-[#2E3338] scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
            {/* Direct Fuel Quote Form */}
            <div className="bg-[#1D2024] p-5 sm:p-8 md:p-10 rounded-2xl border border-[#2E3338] shadow-2xl">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#ECE5D8] mb-1">Request Fuel Quote</h3>
              <p className="text-xs text-[#ECE5D8]/60 mb-5">Specify requirements from Mumbai (Coal) or Khamgaon & Jalgaon (Briquettes).</p>

              <form onSubmit={handleInquirySubmit} className="space-y-3.5">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#ECE5D8]/80 mb-1">Full Name / Company Name</label>
                  <input type="text" name="userName" required className="w-full bg-[#141618] border border-[#2E3338] rounded-xl px-4 py-3 text-sm text-[#ECE5D8] focus:border-[#D87033] focus:outline-none" placeholder="e.g. Rahul Sharma (Jai Hind Industries)" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#ECE5D8]/80 mb-1">Email Address</label>
                    <input type="email" name="userEmail" required className="w-full bg-[#141618] border border-[#2E3338] rounded-xl px-4 py-3 text-sm text-[#ECE5D8] focus:border-[#D87033] focus:outline-none" placeholder="name@company.com" />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#ECE5D8]/80 mb-1">Phone / WhatsApp</label>
                    <input type="tel" name="userPhone" required className="w-full bg-[#141618] border border-[#2E3338] rounded-xl px-4 py-3 text-sm text-[#ECE5D8] focus:border-[#D87033] focus:outline-none" placeholder="+91 9876543210" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#ECE5D8]/80 mb-1">Fuel Grade & Source Hub</label>
                  <select name="fuelType" required className="w-full bg-[#141618] border border-[#2E3338] rounded-xl px-4 py-3 text-sm text-[#ECE5D8] focus:border-[#D87033] focus:outline-none">
                    <option value="Biomass Briquettes (Khamgaon & Jalgaon Plants)">Biomass Briquettes 90mm/70mm (Khamgaon & Jalgaon Plants)</option>
                    <option value="Biomass Pellets 6-25mm (Khamgaon & Jalgaon)">Biomass Pellets 6mm - 25mm (Khamgaon & Jalgaon)</option>
                    <option value="Indonesian Coal 8-25mm Nut (Mumbai Hub)">Indonesian Coal 8-25mm Nut Coal (Mumbai Hub)</option>
                    <option value="Indonesian Coal 8-20mm Boiler (Mumbai Hub)">Indonesian Coal 8-20mm Uniform (Mumbai Hub)</option>
                    <option value="Indonesian Coal 20-50mm Lump (Mumbai Hub)">Indonesian Coal 20-50mm Large Lump (Mumbai Hub)</option>
                    <option value="Indonesian Coal 0-50mm ROM (Mumbai Hub)">Indonesian Coal 0-50mm Run of Mine (Mumbai Hub)</option>
                    <option value="Indonesian Coal 0-10mm Fines (Mumbai Hub)">Indonesian Coal 0-10mm Fines (Mumbai Hub)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#ECE5D8]/80 mb-1">Monthly Quantity (MT) & Delivery Destination</label>
                  <textarea name="userMsg" rows={3} required className="w-full bg-[#141618] border border-[#2E3338] rounded-xl px-4 py-3 text-sm text-[#ECE5D8] focus:border-[#D87033] focus:outline-none" placeholder="e.g. 200 MT monthly required at MIDC Butibori / Surat / Pune"></textarea>
                </div>
                <button type="submit" className="w-full bg-[#D87033] text-white py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-[#C25F24] transition-all shadow-lg flex items-center justify-center gap-2 active:scale-95">
                  <span>Submit Fuel Enquiry</span>
                  <span>→</span>
                </button>
              </form>
            </div>

            {/* Careers Application Form */}
            <div id="careers" className="bg-[#1D2024] p-5 sm:p-8 md:p-10 rounded-2xl border border-[#2E3338] scroll-mt-20 shadow-2xl flex flex-col justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#ECE5D8] mb-1">Join Our Team</h3>
                <p className="text-xs text-[#ECE5D8]/60 mb-5">Openings at Mumbai terminal and Khamgaon/Jalgaon plants.</p>

                <form onSubmit={handleCareerSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#ECE5D8]/80 mb-1">Full Name</label>
                    <input type="text" name="careerName" required className="w-full bg-[#141618] border border-[#2E3338] rounded-xl px-4 py-3 text-sm text-[#ECE5D8] focus:border-[#D87033] focus:outline-none" placeholder="Your Full Name" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#ECE5D8]/80 mb-1">Email</label>
                      <input type="email" name="careerEmail" required className="w-full bg-[#141618] border border-[#2E3338] rounded-xl px-4 py-3 text-sm text-[#ECE5D8] focus:border-[#D87033] focus:outline-none" placeholder="name@email.com" />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#ECE5D8]/80 mb-1">Contact Phone</label>
                      <input type="tel" name="careerPhone" required className="w-full bg-[#141618] border border-[#2E3338] rounded-xl px-4 py-3 text-sm text-[#ECE5D8] focus:border-[#D87033] focus:outline-none" placeholder="+91 Phone Number" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#ECE5D8]/80 mb-1">Desired Role & Location</label>
                    <input type="text" name="careerPosition" required className="w-full bg-[#141618] border border-[#2E3338] rounded-xl px-4 py-3 text-sm text-[#ECE5D8] focus:border-[#D87033] focus:outline-none" placeholder="e.g. Yard Supervisor (Mumbai) / Plant Operator (Khamgaon)" />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#ECE5D8]/80 mb-1">Brief Background</label>
                    <textarea name="careerMessage" rows={2} required className="w-full bg-[#141618] border border-[#2E3338] rounded-xl px-4 py-3 text-sm text-[#ECE5D8] focus:border-[#D87033] focus:outline-none" placeholder="Experience in fuels, logistics, or plant machinery"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-[#141618] border border-[#D87033] text-[#D87033] py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-[#D87033] hover:text-white transition-all active:scale-95">
                    Submit Career Application
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* FAQs Section */}
          <div className="mt-14 sm:mt-20 max-w-4xl mx-auto space-y-4 sm:space-y-6">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-center text-[#ECE5D8]">Frequently Asked Questions</h3>
            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-[#1D2024] border border-[#2E3338] rounded-xl sm:rounded-2xl overflow-hidden shadow-md">
                  <button 
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4 text-left font-serif font-bold text-sm sm:text-base text-[#ECE5D8] flex items-center justify-between hover:text-[#D87033] transition-colors"
                  >
                    <span className="pr-3">{faq.q}</span>
                    <span className="text-xl text-[#D87033] shrink-0">{openFaqIndex === idx ? "−" : "+"}</span>
                  </button>
                  {openFaqIndex === idx && (
                    <div className="px-5 sm:px-6 pb-4 text-xs sm:text-sm text-[#ECE5D8]/75 font-sans leading-relaxed border-t border-[#2E3338]/50 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RICH INTERACTIVE OPERATIONS MODAL */}
      {selectedOperation && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6" 
          onClick={() => setSelectedOperation(null)}
        >
          <div 
            className="relative max-w-4xl w-full bg-[#1D2024] border border-[#2E3338] rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]" 
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-3.5 sm:px-6 border-b border-[#2E3338] bg-[#141618]">
              <div className="flex items-center gap-2 sm:gap-3 truncate pr-2">
                <span className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0 ${selectedOperation.type === 'video' ? 'bg-[#D87033] text-white' : 'bg-emerald-600 text-white'}`}>
                  {selectedOperation.type === 'video' ? 'Video Player' : 'HD Photo'}
                </span>
                <h3 className="font-serif font-bold text-sm sm:text-lg text-[#ECE5D8] truncate">
                  {selectedOperation.title}
                </h3>
              </div>
              <button 
                onClick={() => setSelectedOperation(null)}
                className="w-8 h-8 rounded-full bg-[#2E3338] text-white flex items-center justify-center hover:bg-[#D87033] transition-colors shrink-0"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            {/* Media Body */}
            <div className="relative bg-black flex-1 flex items-center justify-center overflow-hidden min-h-[240px] max-h-[50vh]">
              {selectedOperation.type === "video" ? (
                <video 
                  ref={modalVideoRef}
                  controls 
                  autoPlay 
                  loop 
                  playsInline 
                  poster={selectedOperation.poster}
                  src={selectedOperation.src}
                  className="w-full h-full max-h-[50vh] object-contain"
                />
              ) : (
                <img 
                  src={selectedOperation.src} 
                  alt={selectedOperation.title} 
                  className="w-full h-full max-h-[50vh] object-contain"
                />
              )}
            </div>

            {/* Modal Footer Info */}
            <div className="p-4 sm:p-6 bg-[#141618] border-t border-[#2E3338] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs text-[#D87033] font-semibold uppercase tracking-wider">
                  <MapPin size={13} />
                  <span>{selectedOperation.location}</span>
                </div>
                <span className="text-[10px] sm:text-[11px] font-mono text-[#ECE5D8]/70 bg-[#1D2024] px-2.5 py-0.5 rounded-full border border-[#2E3338]">
                  {selectedOperation.specs}
                </span>
              </div>

              <p className="text-xs text-[#ECE5D8]/80 leading-relaxed font-sans line-clamp-3 sm:line-clamp-none">
                {selectedOperation.description}
              </p>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-[10px] sm:text-[11px] text-[#ECE5D8]/50 hidden sm:inline">
                  Parth Fuel Corporation · Verified On-Ground Asset
                </span>
                <a 
                  href="#inquiry-form" 
                  onClick={() => setSelectedOperation(null)}
                  className="w-full sm:w-auto text-center bg-[#D87033] text-white px-5 py-2.5 rounded-xl sm:rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#C25F24] transition-colors"
                >
                  Inquire for this Grade →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal (For simple image enlargement) */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-3 sm:p-4 backdrop-blur-sm" onClick={() => setLightboxImage(null)}>
          <div className="relative max-w-4xl w-full">
            <img src={lightboxImage} alt="Sample inspection" className="w-full max-h-[85vh] object-contain rounded-xl shadow-2xl" />
            <button 
              onClick={() => setLightboxImage(null)}
              className="absolute top-3 right-3 text-white bg-black/70 p-2.5 rounded-full hover:bg-[#D87033] transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {/* FIXED MOBILE BOTTOM DOCKED ACTION BAR (Thumb-First UI - Only on Mobile < 768px) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#141618]/95 backdrop-blur-xl border-t border-[#2E3338] px-3 py-2.5 shadow-2xl flex items-center justify-between gap-2">
        <a 
          href="tel:+919881125511" 
          className="flex-1 bg-[#1D2024] border border-[#2E3338] text-emerald-400 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
        >
          <Phone size={14} />
          <span>Call Now</span>
        </a>

        <a 
          href="https://wa.me/919881125511?text=Hello%20Parth%20Fuel%20Corporation,%20I%20am%20interested%20in%20coal%20(Mumbai)%20or%20biomass%20briquettes%20(Khamgaon%20&%20Jalgaon)." 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex-1 bg-green-600/20 border border-green-500/40 text-green-400 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
        >
          <MessageSquare size={14} />
          <span>WhatsApp</span>
        </a>

        <a 
          href="#inquiry-form" 
          className="flex-1 bg-[#D87033] text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 shadow-md active:scale-95 transition-transform"
        >
          <span>Get Quote</span>
          <span>→</span>
        </a>
      </div>

      {/* Floating Action Button (FAB) on Desktop (Hidden on Mobile) */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-50 flex-col items-end gap-3">
        {fabOpen && (
          <div className="bg-[#1D2024] border border-[#2E3338] rounded-2xl p-4 shadow-2xl space-y-3 min-w-[240px] animate-fade-in text-xs text-[#ECE5D8]">
            <div className="font-serif font-bold text-sm text-[#D87033] border-b border-[#2E3338] pb-2">
              Parth Fuel Corporation
            </div>
            
            <a 
              href="tel:+919881125511" 
              className="flex items-center gap-3 p-2.5 rounded-xl bg-[#141618] hover:bg-[#2E3338] transition-colors text-[#ECE5D8] group"
            >
              <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform">
                <Phone size={15} />
              </div>
              <div>
                <span className="block font-bold text-emerald-400">Call Supply Desk</span>
                <span className="text-[11px] text-[#ECE5D8]/70">+91 9881125511</span>
              </div>
            </a>

            <a 
              href="https://wa.me/919881125511?text=Hello%20Parth%20Fuel%20Corporation,%20I%20am%20interested%20in%20your%20coal%20and%20biomass%20briquettes." 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2.5 rounded-xl bg-[#141618] hover:bg-[#2E3338] transition-colors text-[#ECE5D8] group"
            >
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform">
                <MessageSquare size={15} />
              </div>
              <div>
                <span className="block font-bold text-green-400">WhatsApp Chat</span>
                <span className="text-[11px] text-[#ECE5D8]/70">+91 9881125511</span>
              </div>
            </a>

            <a 
              href="mailto:parthfuelcorporation23@gmail.com" 
              className="flex items-center gap-3 p-2.5 rounded-xl bg-[#141618] hover:bg-[#2E3338] transition-colors text-[#ECE5D8] group"
            >
              <div className="w-8 h-8 rounded-full bg-[#D87033] flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform">
                <Mail size={15} />
              </div>
              <div>
                <span className="block font-bold text-[#D87033]">Send Email</span>
                <span className="text-[10px] text-[#ECE5D8]/70 break-all">parthfuelcorporation23@gmail.com</span>
              </div>
            </a>
          </div>
        )}

        <button
          onClick={() => setFabOpen(!fabOpen)}
          className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl flex items-center justify-center transition-all transform hover:scale-105 border-2 border-emerald-400/40"
          aria-label="Quick Call & WhatsApp"
        >
          {fabOpen ? <X size={24} /> : <Phone size={24} className="animate-pulse" />}
        </button>
      </div>
    </Layout>
  );
};

export default Index;
