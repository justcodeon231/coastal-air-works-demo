import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  suburb: string;
  spec: string;
  avatar: string;
  quote: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Claire van der Merwe",
    role: "Homeowner",
    suburb: "Nahoon",
    spec: "18,000 BTU Lounge Install",
    avatar: "/images/testimonial-1.jpg",
    quote:
      "Used the 60-second dial on a 34°C Tuesday morning. Had a confirmed WhatsApp slot in twenty minutes and the neatest trunking work we've ever seen on a coastal home.",
  },
  {
    name: "Wandile Mkhize",
    role: "Principal Architect",
    suburb: "Vincent",
    spec: "3x Split Studio Fit-Out",
    avatar: "/images/testimonial-2.jpg",
    quote:
      "Most aircon crews treat architectural plaster like an afterthought. Coastal Air Works laser-aligned every indoor head and hid the condensate drains cleanly inside the cavity.",
  },
  {
    name: "Johan Oosthuizen",
    role: "Property Owner",
    suburb: "Beacon Bay",
    spec: "24,000 BTU Open-Plan",
    avatar: "/images/testimonial-3.jpg",
    quote:
      "The ballpark ZAR calculator was spot-on within R400 of the final invoice. Stainless outdoor brackets and proper vacuum testing—zero shortcuts.",
  },
  {
    name: "Dr. Priya Naidoo",
    role: "Practice Founder",
    suburb: "Stirling",
    spec: "Emergency Repair + 6m Plan",
    avatar: "/images/testimonial-4.jpg",
    quote:
      "Our reception AC failed mid-January. Sent a photo through the job card tool, their technician arrived with the right capacitor on the van, and we opted into 6-month reminders.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-[#141413] pt-24 pb-16 sm:pt-32 sm:pb-24 text-[#F6F4EF]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B87333]">
              Verified Local Proof
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F6F4EF] sm:text-4xl">
              Trusted across East London&apos;s coastal suburbs.
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F6F4EF]/12 bg-[#1D1D1B] px-4 py-2 font-mono text-xs">
            <Star className="h-3.5 w-3.5 fill-[#B87333] text-[#B87333]" />
            <span>4.9 / 5.0 AVERAGE • 310+ GOOGLE REVIEWS</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="group flex flex-col justify-between rounded-3xl border border-[#F6F4EF]/12 bg-[#1D1D1B] p-6 sm:p-8 transition-all duration-250 hover:border-[#B87333]/65 hover:bg-[#22221F]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#4A7C9B]/35 bg-[#4A7C9B]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#8CC0DF]">
                    {item.spec}
                  </span>
                  <span className="font-mono text-xs text-[#B87333]">
                    {item.suburb}, EL
                  </span>
                </div>

                <p className="mt-5 text-base leading-relaxed text-[#F6F4EF]/90">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-7 flex items-center gap-3.5 border-t border-[#F6F4EF]/10 pt-5">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="h-12 w-12 rounded-full object-cover border border-[#F6F4EF]/20"
                />
                <div>
                  <div className="text-sm font-semibold capitalize text-[#F6F4EF]">
                    {item.name}
                  </div>
                  <div className="font-mono text-xs text-[#F6F4EF]/55">
                    {item.role} • Verified Job Card
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
