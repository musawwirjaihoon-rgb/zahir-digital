"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  CircleDot,
  ClipboardCheck,
  FileSearch,
  Gauge,
  MapPin,
  MessageCircle,
  MousePointerClick,
  PhoneCall,
  Quote,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Wrench,
  X
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const WHATSAPP_URL = "https://wa.me/971502217005";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" }
];

const stats = [
  {
    value: 75,
    suffix: "%",
    label: "Drivers check Google first"
  },
  {
    value: 3,
    prefix: "",
    suffix: "X",
    label: "More calls from optimized profiles"
  },
  {
    value: 90,
    suffix: "%",
    label: "Searches happen on mobile"
  },
  {
    value: 24,
    suffix: "/7",
    label: "Visibility even when closed"
  }
];

const problemCards = [
  {
    icon: Search,
    title: "Someone searches",
    text: "A nearby driver needs help and opens Google before calling anyone."
  },
  {
    icon: TrendingUp,
    title: "Google recommends competitors",
    text: "Profiles with stronger signals appear first and earn the first tap."
  },
  {
    icon: PhoneCall,
    title: "Customer books elsewhere",
    text: "Your garage never gets the chance to quote, help, or win the job."
  }
];

const serviceCards = [
  {
    icon: Gauge,
    title: "Google Business Optimization",
    text: "Sharper categories, keywords, services, photos, hours, and profile structure."
  },
  {
    icon: Star,
    title: "Review Growth Strategy",
    text: "Simple review systems that help happy customers raise your local trust signals."
  },
  {
    icon: CircleDot,
    title: "Citation Building",
    text: "Consistent business details across trusted directories and local platforms."
  },
  {
    icon: BarChart3,
    title: "Monthly Visibility Reports",
    text: "Clear reporting on calls, searches, direction requests, and ranking movement."
  }
];

const steps = [
  {
    label: "Step One",
    title: "Free Google Audit",
    text: "We check how easily customers can find you.",
    icon: FileSearch,
    points: ["Search visibility", "Profile quality", "Competitor gaps"]
  },
  {
    label: "Step Two",
    title: "Optimization",
    text: "Profile setup, keywords, photos, citations, and reviews.",
    icon: ClipboardCheck,
    points: ["Profile setup", "Keywords", "Photos", "Citations", "Reviews"]
  },
  {
    label: "Step Three",
    title: "Visibility",
    text: "Appear higher, receive more calls, and attract new customers.",
    icon: Users,
    points: ["Appear higher", "Receive more calls", "Attract new customers"]
  }
];

const pricingPlans = [
  {
    name: "Visibility",
    price: "AED 1,500",
    description: "For garages starting to improve local search presence.",
    features: ["Google Profile Optimization", "Monthly Posts", "Reports"]
  },
  {
    name: "Lead",
    price: "AED 2,000",
    description: "For garages that want consistent calls and review growth.",
    highlighted: true,
    features: [
      "Google Profile Optimization",
      "Monthly Posts",
      "Review Management",
      "Reports",
      "Local Citations"
    ]
  },
  {
    name: "Dominance",
    price: "AED 4,500",
    description: "For competitive areas where top visibility matters most.",
    features: [
      "Google Profile Optimization",
      "Monthly Posts",
      "Review Management",
      "Reports",
      "Local Citations"
    ]
  }
];

const testimonials = [
  {
    name: "Garage Owner",
    location: "Sharjah",
    quote: "We started appearing for searches we never showed up in before."
  },
  {
    name: "Garage Owner",
    location: "Industrial Area",
    quote: "Customers began mentioning Google when calling us."
  }
];

const faqs = [
  {
    question: "How long does it take?",
    answer:
      "Most garages begin seeing cleaner profile signals within the first month. Search movement depends on competition, reviews, and how complete the profile is today."
  },
  {
    question: "Do I need a website?",
    answer:
      "No. A website helps, but Google Business Profile work can still improve visibility, calls, direction requests, and customer trust."
  },
  {
    question: "Can I stop anytime?",
    answer:
      "Yes. Plans are monthly, so you can stop without long contracts or complicated exit terms."
  },
  {
    question: "What if I already have customers?",
    answer:
      "Then visibility protects your future pipeline. Strong Google presence helps new drivers find you and gives referrals more confidence before they call."
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0 }
};

function MotionSection({
  children,
  className = "",
  id
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-120px" }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: 0.08 }
        }
      }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  text
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <motion.div variants={fadeUp} className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#dc143c]">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text ? (
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-[#a1a1aa] sm:text-lg">
          {text}
        </p>
      ) : null}
    </motion.div>
  );
}

function PrimaryButton({
  children,
  href,
  variant = "primary"
}: {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary";
}) {
  return (
    <a
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition duration-300 focus:outline-none focus:ring-2 focus:ring-[#dc143c]/70 focus:ring-offset-2 focus:ring-offset-[#09090b] ${
        variant === "primary"
          ? "bg-[#dc143c] text-white shadow-[0_16px_45px_rgba(220,20,60,0.28)] hover:-translate-y-0.5 hover:bg-[#ef244d]"
          : "border border-white/10 bg-white/[0.04] text-white hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08]"
      }`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
    </a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4">
      <nav className="glass mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 sm:px-5">
        <a href="#top" className="flex items-center gap-3" aria-label="Zahir Digital home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#dc143c] shadow-[0_0_32px_rgba(220,20,60,0.35)]">
            <Wrench className="h-5 w-5 text-white" />
          </span>
          <span className="text-sm font-extrabold tracking-[0.18em] text-white sm:text-base">
            ZAHIR DIGITAL
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#a1a1aa] transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <PrimaryButton href="#audit">Free Audit</PrimaryButton>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="glass mx-auto mt-2 max-w-7xl rounded-2xl p-3 md:hidden">
          <div className="grid gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-[#a1a1aa] hover:bg-white/[0.05] hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#audit"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-xl bg-[#dc143c] px-4 py-3 text-center text-sm font-bold text-white"
            >
              Free Audit
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function SearchCard() {
  const results = ["Competitor Garage", "Competitor Garage", "Competitor Garage"];

  return (
    <motion.div
      variants={fadeUp}
      className="red-focus relative mx-auto w-full max-w-[520px] overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#111114]/90 p-4 shadow-2xl sm:p-5"
    >
      <div className="absolute inset-x-10 top-0 h-20 bg-[#dc143c]/20 blur-3xl" />
      <div className="relative rounded-2xl border border-white/[0.06] bg-black/20 p-3">
        <div className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.05] px-4 py-3">
          <Search className="h-5 w-5 text-[#dc143c]" />
          <span className="min-w-0 flex-1 truncate text-sm font-semibold text-white sm:text-base">
            car workshop sharjah
          </span>
          <MousePointerClick className="h-4 w-4 text-[#a1a1aa]" />
        </div>

        <div className="mt-5 space-y-3">
          {results.map((result, index) => (
            <motion.div
              key={`${result}-${index}`}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45 + index * 0.14, duration: 0.45 }}
              className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.045] p-3"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-amber-400/10">
                <Star className="h-4 w-4 fill-amber-300 text-amber-300" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white">{result}</p>
                <p className="mt-1 text-xs text-[#a1a1aa]">Open now · 4.8 rating · Sharjah</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="mt-4 rounded-2xl border border-white/[0.06] bg-zinc-500/10 p-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-zinc-300">Your Garage</p>
              <p className="mt-1 text-sm text-[#a1a1aa]">Not showing in top results</p>
            </div>
            <span className="relative mt-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#dc143c] opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-[#dc143c]" />
            </span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function Counter({
  value,
  prefix = "",
  suffix = ""
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!isInView || !ref.current) return;

    const controls = animate(0, value, {
      duration: 1.25,
      ease: "easeOut",
      onUpdate(latest) {
        if (ref.current) {
          ref.current.textContent = `${prefix}${Math.round(latest)}${suffix}`;
        }
      }
    });

    return () => controls.stop();
  }, [isInView, prefix, suffix, value]);

  return <span ref={ref}>{`${prefix}0${suffix}`}</span>;
}

function StatCard({ stat }: { stat: (typeof stats)[number] }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -6 }}
      className="rounded-2xl border border-white/[0.06] bg-[#111114] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.26)]"
    >
      <p className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
      </p>
      <p className="mt-3 text-sm leading-6 text-[#a1a1aa]">{stat.label}</p>
    </motion.div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  text
}: {
  icon: React.ElementType;
  title: string;
  text: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -8 }}
      className="group rounded-2xl border border-white/[0.06] bg-[#111114] p-6 transition duration-300 hover:border-[#dc143c]/35 hover:shadow-[0_24px_80px_rgba(220,20,60,0.12)]"
    >
      <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/[0.06] bg-white/[0.04] text-[#dc143c] transition group-hover:bg-[#dc143c] group-hover:text-white">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-5 text-xl font-bold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-[#a1a1aa]">{text}</p>
    </motion.div>
  );
}

function PricingCard({ plan }: { plan: (typeof pricingPlans)[number] }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -8 }}
      className={`relative flex h-full flex-col rounded-2xl border p-6 transition duration-300 ${
        plan.highlighted
          ? "border-[#dc143c]/55 bg-[#171116] shadow-[0_32px_100px_rgba(220,20,60,0.18)]"
          : "border-white/[0.06] bg-[#111114] hover:border-white/15"
      }`}
    >
      {plan.highlighted ? (
        <div className="absolute right-5 top-5 rounded-full bg-[#dc143c] px-3 py-1 text-xs font-bold text-white">
          Most Popular
        </div>
      ) : null}
      <h3 className="text-xl font-extrabold text-white">{plan.name}</h3>
      <p className="mt-3 text-sm leading-6 text-[#a1a1aa]">{plan.description}</p>
      <div className="mt-6">
        <span className="text-4xl font-extrabold tracking-tight text-white">{plan.price}</span>
        <span className="text-sm font-medium text-[#a1a1aa]">/month</span>
      </div>
      <ul className="mt-7 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3 text-sm text-zinc-200">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#dc143c]/15 text-[#dc143c]">
              <Check className="h-3.5 w-3.5" />
            </span>
            {feature}
          </li>
        ))}
      </ul>
      <a
        href="#audit"
        className={`mt-8 inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-bold transition ${
          plan.highlighted
            ? "bg-[#dc143c] text-white hover:bg-[#ef244d]"
            : "border border-white/10 bg-white/[0.04] text-white hover:border-white/20 hover:bg-white/[0.08]"
        }`}
      >
        Start Today
      </a>
    </motion.div>
  );
}

function FAQItem({
  item,
  open,
  onToggle
}: {
  item: (typeof faqs)[number];
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div variants={fadeUp} className="rounded-2xl border border-white/[0.06] bg-[#111114]">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-base font-bold text-white">{item.question}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-[#dc143c] transition ${open ? "rotate-180" : ""}`}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        className="overflow-hidden"
      >
        <p className="px-5 pb-5 text-sm leading-6 text-[#a1a1aa]">{item.answer}</p>
      </motion.div>
    </motion.div>
  );
}

export function LandingPage() {
  const [openFAQ, setOpenFAQ] = useState(0);

  const backgroundStyles = useMemo(
    () => ({
      background:
        "radial-gradient(circle at 50% 0%, rgba(220,20,60,0.2), transparent 34%), radial-gradient(circle at 18% 28%, rgba(127,29,29,0.22), transparent 24%), radial-gradient(circle at 88% 44%, rgba(220,20,60,0.11), transparent 28%), #09090B"
    }),
    []
  );

  return (
    <main id="top" className="relative min-h-screen overflow-hidden" style={backgroundStyles}>
      <div className="noise" />
      <Navbar />

      <div className="relative z-10">
        <section className="mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-4 pb-20 pt-36 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:pt-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-sm font-semibold text-zinc-200">
              <MapPin className="h-4 w-4 text-[#dc143c]" />
              Helping Garages Across Sharjah Get Found
            </div>
            <h1 className="mt-7 text-balance text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
              When Drivers Search Google...
              <span className="mt-2 block text-[#dc143c]">Will They Find Your Garage?</span>
            </h1>
            <p className="mt-7 max-w-2xl text-pretty text-lg leading-8 text-[#a1a1aa] sm:text-xl">
              Every day, people search for workshops in Sharjah. Most call the businesses
              appearing first. If your garage isn't there, you're losing customers before they
              even know your name.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton href="#audit">Get Free Audit</PrimaryButton>
              <PrimaryButton href={WHATSAPP_URL} variant="secondary">
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </PrimaryButton>
            </div>
          </div>

          <SearchCard />
        </section>

        <MotionSection className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.label} stat={stat} />
            ))}
          </div>
        </MotionSection>

        <MotionSection className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Problem"
            title="You're Probably Losing Customers Right Now"
            text="Local search decides who gets the first call. If competitors look stronger on Google, the customer journey ends before your phone rings."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {problemCards.map((card) => (
              <FeatureCard key={card.title} {...card} />
            ))}
          </div>
        </MotionSection>

        <MotionSection id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Why Zahir Digital"
            title="Local Visibility Systems Built For Garages"
            text="We focus on the signals that help workshop owners become easier to discover, trust, and call."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {serviceCards.map((card) => (
              <FeatureCard key={card.title} {...card} />
            ))}
          </div>
        </MotionSection>

        <MotionSection id="process" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="How It Works"
            title="From Invisible To Easy To Find"
            text="A simple monthly process that improves how your garage appears when local drivers search."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {steps.map((step) => (
              <motion.div
                key={step.title}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="rounded-2xl border border-white/[0.06] bg-[#111114] p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full border border-[#dc143c]/25 bg-[#dc143c]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#dc143c]">
                    {step.label}
                  </span>
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/[0.04] text-[#dc143c]">
                    <step.icon className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-extrabold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#a1a1aa]">{step.text}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {step.points.map((point) => (
                    <span
                      key={point}
                      className="rounded-full border border-white/[0.06] bg-white/[0.035] px-3 py-1.5 text-xs font-semibold text-zinc-300"
                    >
                      {point}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </MotionSection>

        <MotionSection id="pricing" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Pricing"
            title="Choose Your Visibility Level"
            text="Every plan is designed to make your garage easier to find when drivers are ready to call."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.name} plan={plan} />
            ))}
          </div>
        </MotionSection>

        <MotionSection className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Testimonials"
            title="What Garage Owners Notice First"
            text="Real visibility work turns Google from a passive listing into a source of stronger inbound calls."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <motion.figure
                key={testimonial.location}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-white/[0.06] bg-[#111114] p-6"
              >
                <Quote className="h-9 w-9 text-[#dc143c]" />
                <blockquote className="mt-5 text-xl font-semibold leading-8 text-white">
                  "{testimonial.quote}"
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[#dc143c]/14 text-[#dc143c]">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-white">{testimonial.name}</span>
                    <span className="block text-sm text-[#a1a1aa]">{testimonial.location}</span>
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </MotionSection>

        <MotionSection id="faq" className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="FAQ"
            title="Common Questions"
            text="Clear answers before we look at your Google visibility."
          />
          <div className="mt-12 space-y-3">
            {faqs.map((item, index) => (
              <FAQItem
                key={item.question}
                item={item}
                open={openFAQ === index}
                onToggle={() => setOpenFAQ(openFAQ === index ? -1 : index)}
              />
            ))}
          </div>
        </MotionSection>

        <MotionSection id="audit" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#111114] px-6 py-14 text-center shadow-[0_35px_120px_rgba(220,20,60,0.16)] sm:px-10 lg:px-16"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(220,20,60,0.32),transparent_38%),linear-gradient(135deg,rgba(220,20,60,0.18),rgba(127,29,29,0.05)_48%,transparent)]" />
            <div className="relative mx-auto max-w-3xl">
              <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Ready To Stop Sending Customers To Competitors?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-7 text-[#d4d4d8] sm:text-lg">
                Free Google Audit. No commitment. No technical knowledge required.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <PrimaryButton href={WHATSAPP_URL}>
                  <Send className="h-4 w-4" />
                  Book Audit
                </PrimaryButton>
                <PrimaryButton href={WHATSAPP_URL} variant="secondary">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </PrimaryButton>
              </div>
            </div>
          </motion.div>
        </MotionSection>

        <footer className="border-t border-white/[0.06] px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm text-[#a1a1aa] md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-extrabold tracking-[0.18em] text-white">ZAHIR DIGITAL</p>
              <p className="mt-2">Helping garages become easier to find on Google.</p>
            </div>
            <div className="flex flex-col gap-2 md:items-end">
              <p>Sharjah UAE</p>
              <a href="tel:+971502217005" className="font-semibold text-white hover:text-[#dc143c]">
                +971 50 221 7005
              </a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
