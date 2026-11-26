import { useState } from "react";
import Layout from "@/components/Layout";
import { Phone, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const requirement = formData.get("message") as string;

    const emailSubject = `Contact Inquiry from ${name} - Parth Fuel Corporation`;
    const emailBody = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nRequirement: ${requirement}`;

    setSubmitting(true);
    toast.loading("Sending message...", { id: "contact-page" });

    try {
      const res = await fetch("https://api.resend.com/emails", {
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
                 <p><strong>Requirement:</strong> ${requirement}</p>`,
          reply_to: email
        })
      });

      if (res.ok) {
        toast.success("Thank you! Your inquiry has been sent to our supply desk.", { id: "contact-page" });
        e.currentTarget.reset();
      } else {
        throw new Error("API rejection");
      }
    } catch {
      window.location.href = `mailto:parthfuelcorporation23@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      toast.success("Opening mail app to complete submission...", { id: "contact-page" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="pt-32 pb-16 bg-[#141618] text-[#ECE5D8] border-b border-[#2E3338]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold tracking-[0.25em] text-[#D87033] uppercase">GET IN TOUCH</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-[#ECE5D8]">
              Contact Parth Fuel<br />
              <span className="text-[#D87033] italic">Corporation</span>
            </h1>
            <p className="text-sm md:text-base text-[#ECE5D8]/80 leading-relaxed font-sans max-w-2xl">
              Connect with our fuel logistics team for instant pricing, test certificates, and bulk delivery schedules.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#ECE5D8] text-[#1F2226]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1F2226]">
                  Central Supply Desk
                </h2>
                <p className="text-xs text-[#6E747B] font-sans leading-relaxed">
                  Our representatives are available Monday through Saturday from 9:00 AM to 8:00 PM IST to assist with orders and deliveries.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-[#F7F2E9] rounded-xl border border-[#DDD5C4]">
                  <Phone className="text-[#D87033] shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-[#1F2226]">Direct Hotline</h4>
                    <a href="tel:+919881125511" className="text-sm font-semibold text-[#D87033] hover:underline">
                      +91 9881125511
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-[#F7F2E9] rounded-xl border border-[#DDD5C4]">
                  <Mail className="text-[#D87033] shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-[#1F2226]">Official Emails</h4>
                    <p className="text-xs text-[#6E747B] leading-relaxed break-all">
                      info@parthfuelcorporation.in<br />
                      parthfuelcorporation23@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-[#F7F2E9] rounded-xl border border-[#DDD5C4]">
                  <MapPin className="text-[#D87033] shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-[#1F2226]">Hub & Plant Location</h4>
                    <p className="text-xs text-[#6E747B] leading-relaxed">
                      Shegaon & Khamgaon, Buldhana District, Maharashtra, 444303, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7 bg-[#141618] text-[#ECE5D8] p-8 md:p-10 rounded-2xl border border-[#2E3338] shadow-2xl">
              <h3 className="font-serif font-bold text-2xl text-[#ECE5D8] mb-2">Send an Instant Message</h3>
              <p className="text-xs text-[#ECE5D8]/60 mb-6">Receive a custom quote or lab analysis document.</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#ECE5D8]/80 mb-1">Your Full Name</label>
                  <input type="text" name="name" required className="w-full bg-[#1D2024] border border-[#2E3338] rounded-lg px-4 py-2.5 text-xs text-[#ECE5D8] focus:border-[#D87033] focus:outline-none" placeholder="e.g. Anand Joshi" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#ECE5D8]/80 mb-1">Email Address</label>
                    <input type="email" name="email" required className="w-full bg-[#1D2024] border border-[#2E3338] rounded-lg px-4 py-2.5 text-xs text-[#ECE5D8] focus:border-[#D87033] focus:outline-none" placeholder="name@company.com" />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#ECE5D8]/80 mb-1">Phone Number</label>
                    <input type="tel" name="phone" required className="w-full bg-[#1D2024] border border-[#2E3338] rounded-lg px-4 py-2.5 text-xs text-[#ECE5D8] focus:border-[#D87033] focus:outline-none" placeholder="+91 9876543210" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#ECE5D8]/80 mb-1">Message / Fuel Requirement</label>
                  <textarea name="message" rows={4} required className="w-full bg-[#1D2024] border border-[#2E3338] rounded-lg px-4 py-2.5 text-xs text-[#ECE5D8] focus:border-[#D87033] focus:outline-none" placeholder="Specify grade, monthly metric tonnes, and location..."></textarea>
                </div>
                <button type="submit" disabled={submitting} className="w-full bg-[#D87033] text-white py-3.5 rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-[#C25F24] transition-colors shadow-lg">
                  {submitting ? "Sending..." : "Submit Inquiry"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
