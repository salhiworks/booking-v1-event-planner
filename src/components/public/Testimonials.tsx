import { Sparkles } from "lucide-react";

// "What to expect": honest process notes, not client quotes. The section keeps
// the id "testimonials" because the navbar and footer link to that anchor.
const expectations = [
  {
    title: "Start with a consultation",
    detail: "Weddings · Celebrations · Events",
    body: "Book a consultation online and tell us about the date, the guest count and the feeling you want the day to have.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    alt: "Wedding reception table setting",
  },
  {
    title: "A clear plan",
    detail: "Scope · Timeline · Budget",
    body: "After we talk, we outline what we would plan, coordinate and hand off, so you can decide with everything in view.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
    alt: "Evening event room prepared for guests",
  },
  {
    title: "Planning together",
    detail: "Mood boards · Vendors · Day of",
    body: "You review each step as it takes shape, so the final plan reflects your taste and your priorities.",
    image:
      "https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=900&q=80",
    alt: "Celebration details being prepared",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative scroll-mt-28 bg-ivory py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">What to expect</p>
            <h2 className="section-title mt-3">
              How planning with us begins
            </h2>
          </div>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {expectations.map((t) => (
            <figure
              key={t.title}
              className="card-elegant flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-glow transition"
            >
              <div className="relative aspect-[5/3] overflow-hidden">
                <img
                  src={t.image}
                  alt={t.alt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite/40 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center gap-1 text-gold-500">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
                <p className="mt-4 flex-1 font-display text-lg italic leading-snug text-graphite">
                  {t.body}
                </p>
                <figcaption className="mt-6 border-t border-graphite/10 pt-4">
                  <p className="text-sm font-medium text-graphite">{t.title}</p>
                  <p className="mt-1 text-[11px] tracking-[0.25em] uppercase text-graphite/55">
                    {t.detail}
                  </p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
