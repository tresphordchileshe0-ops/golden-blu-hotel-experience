import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  BedDouble,
  Wifi,
  Car,
  UtensilsCrossed,
  ConciergeBell,
  ShieldCheck,
  Sparkles,
  Star,
  MapPin,
  Phone,
  Clock,
  Navigation,
  Trees,
  Landmark,
  Facebook,
  Instagram,
  Twitter,
  Menu,
  X,
} from "lucide-react";

// Placeholder imagery — swap these files for real hotel photos later.
import hero from "@/assets/hero.jpg";
import suite from "@/assets/suite.jpg";
import deluxe from "@/assets/deluxe.jpg";
import standard from "@/assets/standard.jpg";
import dining from "@/assets/dining.jpg";
import lobby from "@/assets/lobby.jpg";

const TITLE = "Golden Blu Hotel | Broadway, Ndola, Zambia";
const DESC =
  "Warm hospitality in Ndola's Kanini neighborhood. Rated 4.1 stars from 100+ reviews. Rooms, suites, dining and secure parking on Broadway.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHONE = "077 0921071";
const PHONE_HREF = "tel:+260770921071";

const nav = [
  ["About", "#about"],
  ["Rooms", "#rooms"],
  ["Amenities", "#amenities"],
  ["Gallery", "#gallery"],
  ["Location", "#location"],
  ["Contact", "#contact"],
] as const;

const rooms = [
  {
    name: "Executive Suite",
    img: suite,
    text: "Our most generous space — a king bed, separate lounge corner and refined finishes for longer stays or special occasions.",
    features: ["King bed", "Lounge area", "Work desk"],
  },
  {
    name: "Deluxe Room",
    img: deluxe,
    text: "Calm, light-filled comfort with a queen bed and thoughtful touches for business and leisure travellers alike.",
    features: ["Queen bed", "City view", "En-suite"],
  },
  {
    name: "Standard Comfort",
    img: standard,
    text: "Everything you need for a restful night — crisp linens, quiet surroundings and easy access to Broadway.",
    features: ["Twin or double", "Wi-Fi", "En-suite"],
  },
];

const amenities = [
  { icon: BedDouble, title: "Comfortable Rooms", text: "Rooms and suites prepared for rest." },
  { icon: Wifi, title: "Wi-Fi", text: "Stay connected throughout your stay." },
  { icon: Car, title: "Secure Parking", text: "On-site parking for guests." },
  { icon: UtensilsCrossed, title: "Dining & Room Service", text: "Meals served with care." },
  { icon: ConciergeBell, title: "24/7 Front Desk", text: "Our team is here around the clock." },
  { icon: Sparkles, title: "Housekeeping", text: "Fresh, tidy rooms every day." },
  { icon: ShieldCheck, title: "Security", text: "A safe, peaceful environment." },
];

const gallery = [
  { src: hero, alt: "Hotel exterior at dusk", cls: "md:col-span-2 md:row-span-2" },
  { src: lobby, alt: "Reception and lounge", cls: "" },
  { src: dining, alt: "Dining room", cls: "" },
  { src: suite, alt: "Executive suite", cls: "" },
  { src: standard, alt: "Standard room", cls: "" },
];

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-primary">{children}</p>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <div className="bg-background text-foreground">
      {/* Header — no contact details here */}
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 sm:py-6">
          <a href="#top" className="font-display text-2xl tracking-wide text-secondary-foreground">
            Golden <span className="text-primary">Blu</span>
          </a>
          <nav className="hidden gap-8 md:flex">
            {nav.map(([l, h]) => (
              <a
                key={h}
                href={h}
                className="text-sm tracking-wide text-secondary-foreground/80 transition-colors hover:text-primary"
              >
                {l}
              </a>
            ))}
          </nav>
          <button
            aria-label="Toggle menu"
            className="text-secondary-foreground md:hidden"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav className="mx-4 flex flex-col gap-4 rounded bg-secondary p-6 md:hidden">
            {nav.map(([l, h]) => (
              <a key={h} href={h} onClick={() => setOpen(false)} className="text-secondary-foreground">
                {l}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative flex min-h-[92svh] items-center overflow-hidden">
        <img
          src={hero}
          alt="Golden Blu Hotel at dusk"
          width={1920}
          height={1088}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-overlay/85 via-overlay/55 to-overlay/20" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pt-24">
          <div className="max-w-2xl">
            <p className="mb-6 text-xs uppercase tracking-[0.35em] text-primary">Ndola · Zambia</p>
            <h1 className="text-4xl leading-[1.05] text-secondary-foreground sm:text-6xl lg:text-7xl">
              Golden Blu Hotel
            </h1>
            <p className="mt-6 max-w-lg font-display text-xl italic text-secondary-foreground/85 sm:text-2xl">
              Where warm hospitality meets quiet comfort — your restful home in the heart of Ndola.
            </p>
            <a
              href="#contact"
              className="mt-10 inline-block w-full rounded-full bg-primary px-8 py-4 text-center text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground shadow-lg transition-all hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
            >
              Check Availability
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:grid-cols-2">
          <div>
            <Eyebrow>Welcome</Eyebrow>
            <h2 className="text-4xl leading-tight md:text-5xl">
              A gracious stay in Ndola's Kanini neighborhood
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Set on Broadway, Golden Blu Hotel welcomes travellers with genuine Zambian warmth.
              Whether you're in town for business, visiting family or exploring the Copperbelt, our
              team takes care of the details so you can simply settle in.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Kanini is known for sightseeing, recreation and easy accessibility — an ideal base
              for everything Ndola has to offer.
            </p>
            <div className="mt-10 inline-flex items-center gap-5 rounded-sm border border-border bg-card px-6 py-5">
              <span className="font-display text-5xl text-secondary">4.1</span>
              <div>
                <div className="flex gap-0.5 text-primary">
                  {[0, 1, 2, 3].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                  <Star className="h-4 w-4" />
                </div>
                <p className="mt-1 text-sm text-muted-foreground">From 100+ guest reviews</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src={lobby}
              alt="Hotel reception lounge"
              loading="lazy"
              width={1200}
              height={912}
              className="aspect-[4/5] w-full rounded-sm object-cover"
            />
            <div className="absolute -bottom-6 -left-6 -z-10 hidden h-full w-full rounded-sm border border-primary md:block" />
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section id="rooms" className="bg-muted py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Rooms & Suites</Eyebrow>
            <h2 className="text-4xl md:text-5xl">Rest, beautifully</h2>
            <p className="mt-4 text-muted-foreground">
              Contact us for current rates and availability.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {rooms.map((r) => (
              <article
                key={r.name}
                className="group flex flex-col overflow-hidden rounded-sm bg-card shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={r.img}
                    alt={r.name}
                    loading="lazy"
                    width={1200}
                    height={912}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-8">
                  <h3 className="text-2xl">{r.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {r.features.map((f) => (
                      <li key={f} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="mt-8 inline-block border-b border-primary pb-1 text-sm font-medium uppercase tracking-[0.18em] text-secondary transition-colors hover:text-primary self-start"
                  >
                    Inquire about rates
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities — icons + text only */}
      <section id="amenities" className="bg-secondary py-24 text-secondary-foreground md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Amenities</Eyebrow>
            <h2 className="text-4xl md:text-5xl">Thoughtfully provided</h2>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-14 sm:grid-cols-3 lg:grid-cols-4">
            {amenities.map(({ icon: Icon, title, text }) => (
              <div key={title} className="group text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-primary/50 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-7 w-7" strokeWidth={1.25} />
                </div>
                <h3 className="mt-5 text-xl">{title}</h3>
                <p className="mt-2 text-sm text-secondary-foreground/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Gallery</Eyebrow>
            <h2 className="text-4xl md:text-5xl">A glimpse of Golden Blu</h2>
          </div>
          <div className="mt-16 grid auto-rows-[170px] grid-cols-1 gap-4 sm:auto-rows-[220px] sm:grid-cols-2 md:grid-cols-4">
            {gallery.map((g) => (
              <figure key={g.alt} className={`group overflow-hidden rounded-sm ${g.cls}`}>
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className="bg-muted py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2">
          <div>
            <Eyebrow>Location & Neighborhood</Eyebrow>
            <h2 className="text-4xl leading-tight md:text-5xl">At home in Kanini</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Our Broadway address places you in Ndola's Kanini neighborhood — an accessible,
              well-connected part of the city with sightseeing and recreation close by.
            </p>
            <ul className="mt-10 space-y-6">
              {[
                { icon: Landmark, t: "Sightseeing", d: "Explore Ndola's landmarks and city sights." },
                { icon: Trees, t: "Recreation", d: "Leisure and outdoor spaces nearby." },
                { icon: Navigation, t: "Accessibility", d: "Easy road access across Ndola and the Copperbelt." },
              ].map(({ icon: Icon, t, d }) => (
                <li key={t} className="flex gap-4">
                  <Icon className="mt-1 h-6 w-6 shrink-0 text-primary" strokeWidth={1.25} />
                  <div>
                    <h3 className="text-xl">{t}</h3>
                    <p className="text-sm text-muted-foreground">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-h-[380px] overflow-hidden rounded-sm border border-border">
            <iframe
              title="Map of Golden Blu Hotel, Ndola"
              src="https://www.google.com/maps?q=Golden+Blu+Hotel+Broadway+Ndola+Zambia&output=embed"
              className="h-full min-h-[380px] w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Visitor info & contact */}
      <section id="contact" className="py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-5">
          <div className="md:col-span-2">
            <Eyebrow>Visitor Info</Eyebrow>
            <h2 className="text-4xl leading-tight md:text-5xl">Plan your stay</h2>
            <p className="mt-6 text-muted-foreground">
              Call us directly or send an inquiry and our front desk will be in touch.
            </p>
            <div className="mt-10 space-y-6">
              <a href={PHONE_HREF} className="flex items-start gap-4 transition-colors hover:text-primary">
                <Phone className="mt-1 h-5 w-5 text-primary" strokeWidth={1.5} />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Phone</p>
                  <p className="font-display text-2xl">{PHONE}</p>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 text-primary" strokeWidth={1.5} />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Address</p>
                  <p className="font-display text-2xl">Broadway, Ndola, Zambia</p>
                  <p className="text-sm text-muted-foreground">Kanini neighborhood</p>
                </div>
              </div>
            </div>
            <a
              href={PHONE_HREF}
              className="mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondary px-7 py-4 text-sm uppercase tracking-[0.2em] text-secondary-foreground transition-all hover:-translate-y-0.5 sm:w-auto"
            >
              <Phone className="h-4 w-4" /> Call now
            </a>
          </div>
          <form onSubmit={onSubmit} className="rounded-sm border border-border bg-card p-6 sm:p-8 md:col-span-3 md:p-10">
            <h3 className="text-2xl">Booking inquiry</h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {[
                ["name", "Full name", "text"],
                ["phone", "Phone number", "tel"],
                ["checkin", "Check-in", "date"],
                ["checkout", "Check-out", "date"],
              ].map(([n, l, t]) => (
                <label key={n} className="text-sm">
                  <span className="text-muted-foreground">{l}</span>
                  <input
                    required
                    name={n}
                    type={t}
                    className="mt-2 w-full rounded-sm border border-input bg-background px-4 py-3 outline-none focus:border-primary"
                  />
                </label>
              ))}
              <label className="text-sm sm:col-span-2">
                <span className="text-muted-foreground">Room type</span>
                <select
                  name="room"
                  className="mt-2 w-full rounded-sm border border-input bg-background px-4 py-3 outline-none focus:border-primary"
                >
                  {rooms.map((r) => (
                    <option key={r.name}>{r.name}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm sm:col-span-2">
                <span className="text-muted-foreground">Message</span>
                <textarea
                  name="message"
                  rows={4}
                  className="mt-2 w-full rounded-sm border border-input bg-background px-4 py-3 outline-none focus:border-primary"
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-primary px-8 py-4 text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground transition-all hover:brightness-110"
            >
              Send inquiry
            </button>
            {sent && (
              <p className="mt-4 text-center text-sm text-muted-foreground">
                Thank you — for the fastest reply, please also call us on {PHONE}.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary py-16 text-secondary-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="font-display text-3xl">
              Golden <span className="text-primary">Blu</span>
            </p>
            <p className="mt-3 text-sm text-secondary-foreground/70">Hotel · Ndola, Zambia</p>
          </div>
          <div className="text-sm">
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-primary">Address</p>
            <p>Broadway, Ndola, Zambia</p>
            <p className="text-secondary-foreground/70">Kanini neighborhood</p>
          </div>
          <div className="text-sm">
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-primary">Contact & Hours</p>
            <a href={PHONE_HREF} className="hover:text-primary">{PHONE}</a>
            <p className="mt-2 flex items-center gap-2 text-secondary-foreground/70">
              <Clock className="h-4 w-4" /> Front desk open 24 hours
            </p>
          </div>
          <div className="text-sm">
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-primary">Follow</p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter].map((I, i) => (
                <a key={i} href="#" aria-label="Social media (coming soon)" className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary-foreground/30 transition-colors hover:border-primary hover:text-primary">
                  <I className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-7xl border-t border-secondary-foreground/15 px-6 pt-6 text-xs text-secondary-foreground/60">
          © {new Date().getFullYear()} Golden Blu Hotel. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
