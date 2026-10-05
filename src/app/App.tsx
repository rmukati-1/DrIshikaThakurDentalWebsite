import { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { Routes, Route, Link, useParams, useLocation, useNavigationType } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Star, ChevronDown, ChevronRight, ChevronLeft, ArrowRight, Phone, MapPin, Clock, Mail,
  CheckCircle, Sparkles, Award, Calendar, Shield,
  Instagram, Twitter, Facebook, Menu, X, MessageCircle,
  ArrowUpRight, Check, Info, Play,
} from "lucide-react";
import logoImg from "../assets/logo.png";
import heroClinicImg from "../assets/hero-clinic-treatment.jpg";
import heroScalingImg from "../assets/hero-scaling.png";
import heroRctImg from "../assets/hero-rct.png";
import heroSmileImg from "../assets/hero-smile.png";
import doctorImg from "../assets/doctor.jpg";
import clinic1 from "../assets/clinic/clinic-1.jpg";
import clinic2 from "../assets/clinic/clinic-2.jpg";
import clinic3 from "../assets/clinic/clinic-3.jpg";
import clinic4 from "../assets/clinic/clinic-4.jpg";
import clinic5 from "../assets/clinic/clinic-5.jpg";
import clinic6 from "../assets/clinic/clinic-6.jpg";
import { trackEvent } from "../lib/analytics";
import { bookingSchema, submitBooking, type BookingFormValues } from "../lib/booking";
import { fetchGoogleReviews, REVIEW_FALLBACK, type GoogleReviewData } from "../lib/googleReviews";
import {
  CLINIC,
  WHATSAPP,
  TREATMENTS,
  PROCESS_STEP_IMAGES,
  BEFORE_AFTER_CASES,
  STATS,
  FAQ_ITEMS,
} from "./clinicData";

const PHONE = CLINIC.phone;
const PHONE_DISPLAY = CLINIC.phoneDisplay;
/** Offer ends at midnight IST on 31 December 2026 */
const OFFER_END_MS = new Date("2026-12-31T23:59:59+05:30").getTime();
const OFFER_END_LABEL = "31st December 2026";

const GALLERY = [clinic1, clinic4, clinic2, clinic3, clinic5, clinic6];

const HERO_SLIDES = [
  { src: heroScalingImg, treatment: "Scaling and polishing", alt: "Dr. Ishika Thakur performing scaling and polishing" },
  { src: heroClinicImg, treatment: "Extraction", alt: "Dr. Ishika Thakur performing a tooth extraction" },
  { src: heroSmileImg, treatment: "RCT and Smile Designing", alt: "Dr. Ishika Thakur performing RCT and smile designing" },
  { src: heroRctImg, treatment: "Filling", alt: "Dr. Ishika Thakur performing a dental filling" },
];

/* ── Keep scroll position when going back from treatment / smile gallery ── */
function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef<Record<string, number>>({});

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  // Remember scroll for the current page, and save it when leaving
  useEffect(() => {
    const key = location.key;
    const onScroll = () => {
      positions.current[key] = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      positions.current[key] = window.scrollY;
      window.removeEventListener("scroll", onScroll);
    };
  }, [location.key]);

  useLayoutEffect(() => {
    const key = location.key;

    if (navigationType === "POP") {
      const y = positions.current[key] ?? 0;
      const restore = () => window.scrollTo({ top: y, left: 0, behavior: "auto" });
      restore();
      // Re-apply after layout/images settle so it doesn't land mid-page randomly
      const t1 = window.setTimeout(restore, 50);
      const t2 = window.setTimeout(restore, 200);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }

    if (location.hash) {
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "auto", block: "start" });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.key, location.hash, navigationType]);

  return null;
}

/* ════════════════════════════════════════════
   HOOKS
════════════════════════════════════════════ */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function useCounter(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let t0: number | null = null;
    const step = (ts: number) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function useCountdown(targetMs: number) {
  const [rem, setRem] = useState(targetMs - Date.now());
  useEffect(() => {
    const id = setInterval(() => setRem(targetMs - Date.now()), 1000);
    return () => clearInterval(id);
  }, [targetMs]);
  const t = Math.max(0, rem);
  return {
    d: Math.floor(t / 86400000),
    h: Math.floor((t % 86400000) / 3600000),
    m: Math.floor((t % 3600000) / 60000),
    s: Math.floor((t % 60000) / 1000),
  };
}

/* ════════════════════════════════════════════
   SMALL COMPONENTS
════════════════════════════════════════════ */
function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView(0.1);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function StatCard({ label, value, suffix }: { label: string; value: number; suffix: string }) {
  const { ref, inView } = useInView(0.3);
  const count = useCounter(value, 2200, inView);
  return (
    <div ref={ref} className="text-center" style={{ opacity: inView ? 1 : 0, transform: inView ? "scale(1)" : "scale(0.9)", transition: "all 0.6s ease" }}>
      <div className="text-5xl font-bold text-[#1f3c68] tabular-nums tracking-tight">{count.toLocaleString()}{suffix}</div>
      <div className="mt-2 text-xs text-[#6e6a5e] font-semibold uppercase tracking-widest">{label}</div>
    </div>
  );
}

function CountUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center text-2xl font-bold text-white tabular-nums border border-white/20">
        {String(value).padStart(2, "0")}
      </div>
      <div className="mt-1.5 text-[10px] uppercase tracking-widest text-white/60 font-medium">{label}</div>
    </div>
  );
}

/* ── Before/After Split — stacked top / bottom ── */
function BeforeAfterSplit({
  before,
  after,
  alt,
}: {
  before: string;
  after: string;
  alt: string;
}) {
  return (
    <div className="absolute inset-0 grid grid-cols-2 select-none overflow-hidden bg-[#111d33]">
      {/* Before — left */}
      <div className="relative flex min-w-0 items-center justify-center overflow-hidden bg-[#111d33] p-1 sm:p-1.5">
        <img
          src={before}
          alt={`${alt} — before`}
          loading="lazy"
          className="block max-h-full max-w-full h-full w-full object-contain object-center"
        />
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-white/90 backdrop-blur-sm text-[10px] sm:text-[11px] font-bold tracking-wider text-[#6e6a5e] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full shadow">BEFORE</div>
      </div>

      {/* After — right */}
      <div className="relative flex min-w-0 items-center justify-center overflow-hidden bg-[#111d33] p-1 sm:p-1.5 -ml-px">
        <img
          src={after}
          alt={`${alt} — after`}
          loading="lazy"
          className="block max-h-full max-w-full h-full w-full object-contain object-center"
        />
        <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-white/90 backdrop-blur-sm text-[10px] sm:text-[11px] font-bold tracking-wider text-[#1f3c68] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full shadow">AFTER</div>
      </div>

      {/* Center divider */}
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/80 shadow-xl pointer-events-none" />

      {/* Watermark — Dr. Ishika Thakur */}
      <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 pointer-events-none flex items-center gap-2 max-w-[calc(100%-1.5rem)]">
        <img src={logoImg} alt="" className="w-7 h-7 sm:w-10 sm:h-10 rounded-full object-cover ring-2 ring-white/70 shadow-lg opacity-90 shrink-0" />
        <div className="bg-[#0a1428]/45 backdrop-blur-sm rounded-full px-2.5 sm:px-3.5 py-0.5 sm:py-1 shadow-lg">
          <p className="text-[9px] sm:text-[11px] font-semibold tracking-[0.14em] text-white/90 whitespace-nowrap font-['Playfair_Display',serif]">Dr. Ishika Thakur</p>
        </div>
      </div>
    </div>
  );
}

/* ── Testimonial Video Modal ── */
function VideoModal({ videoId, videoSrc, title, onClose }: { videoId: string; videoSrc?: string; title: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);

    // Lock scroll without jumping to top
    const scrollY = window.scrollY;
    const { body } = document;
    const prev = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      paddingRight: body.style.paddingRight,
    };
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    body.classList.add("video-modal-open");

    return () => {
      window.removeEventListener("keydown", onKey);
      body.style.overflow = prev.overflow;
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.width = prev.width;
      body.style.paddingRight = prev.paddingRight;
      body.classList.remove("video-modal-open");
      window.scrollTo(0, scrollY);
    };
  }, [onClose]);

  const modal = (
    <div
      className="fixed inset-0 z-[99999] flex min-h-[100dvh] w-full flex-col items-center justify-center bg-[#0a1428] p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm"
        onClick={(e) => e.stopPropagation()}
      >
        {videoSrc ? (
          <div className="relative overflow-hidden rounded-2xl bg-black shadow-2xl ring-2 ring-white/20">
            <video
              src={videoSrc}
              title=""
              controls
              autoPlay
              playsInline
              controlsList="nodownload nofullscreen"
              disablePictureInPicture
              className="block max-h-[60vh] w-full object-contain"
            />
          </div>
        ) : (
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl ring-2 ring-white/20">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              className="absolute inset-0 h-full w-full"
            />
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full rounded-full bg-[#c6a15b] py-3.5 text-base font-bold text-[#111d33] shadow-lg active:scale-[0.98]"
        >
          Close Video
        </button>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}

/* ── Before/After Carousel ── */
function BeforeAfterCarousel() {
  const [index, setIndex] = useState(0);
  const [video, setVideo] = useState<{ id: string; src?: string; title: string } | null>(null);
  const cases = BEFORE_AFTER_CASES.filter(c => !c.galleryOnly);
  const count = cases.length;
  const go = (dir: number) => setIndex(i => (i + dir + count) % count);
  const closeVideo = useCallback(() => {
    setVideo(null);
  }, []);

  return (
    <div className="relative">
      {/* Track */}
      <div className="overflow-hidden rounded-[28px]">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {cases.map((c, i) => (
            <div key={c.id} className="w-full shrink-0" aria-hidden={i !== index}>
              <div className={`bg-white rounded-[28px] border border-[rgba(31,60,104,0.1)] shadow-2xl shadow-[#1f3c68]/10 overflow-hidden transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                <div className="grid lg:grid-cols-[1.55fr_1fr]">
                  {/* Before/After column */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[3/2] lg:aspect-auto lg:min-h-[400px]">
                    <BeforeAfterSplit before={c.before} after={c.after} alt={c.treatment} />
                  </div>

                  {/* Details + video column */}
                  <div className="flex flex-col p-6 sm:p-8 bg-gradient-to-b from-white to-[#faf7f0]">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#b8933f]">Case {String(i + 1).padStart(2, "0")} — {c.patient}</p>
                      <h3 className="mt-2 text-2xl font-bold text-[#111d33] tracking-tight">{c.treatment}</h3>
                      {c.story && <p className="mt-3 text-sm leading-relaxed text-[#6e6a5e]">{c.story}</p>}
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      {[{ label: "Duration", value: c.duration }, { label: "Longevity", value: c.longevity }].map(item => (
                        <div key={item.label} className="bg-white rounded-2xl border border-[rgba(31,60,104,0.08)] p-3.5">
                          <p className="text-[10px] text-[#6e6a5e] font-semibold uppercase tracking-wider">{item.label}</p>
                          <p className="mt-1 text-sm font-bold text-[#111d33]">{item.value}</p>
                        </div>
                      ))}
                    </div>

                    {/* Testimonial video */}
                    <button
                      onClick={() => { setVideo({ id: c.videoId, src: c.videoSrc, title: `${c.treatment} — Patient Testimonial` }); trackEvent("testimonial_video_open", { case: c.id }); }}
                      className="group mt-5 relative rounded-2xl overflow-hidden text-left ring-1 ring-[rgba(31,60,104,0.12)] hover:ring-[#b8933f]/60 transition-all duration-300 hover:shadow-xl hover:shadow-[#1f3c68]/10"
                    >
                      <div className="relative aspect-[16/7]">
                        <img src={c.videoThumb ?? (c.videoSrc ? c.after : `https://i.ytimg.com/vi/${c.videoId}/hqdefault.jpg`)} alt={c.videoLabel}
                          loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1428]/85 via-[#0a1428]/30 to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="w-12 h-12 rounded-full bg-white/95 shadow-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                            <Play size={18} className="text-[#1f3c68] ml-0.5" fill="#1f3c68" />
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-4 right-4">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-[#d4af5f]">Patient Testimonial</p>
                          <p className="text-sm font-semibold text-white mt-0.5">{c.videoLabel}</p>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-7 flex items-center justify-between">
        <p className="text-sm font-semibold text-[#6e6a5e] tabular-nums">
          <span className="text-[#111d33] text-lg font-bold">{String(index + 1).padStart(2, "0")}</span>
          <span className="mx-1.5 text-[#b8933f]">/</span>{String(count).padStart(2, "0")}
        </p>
        <div className="flex items-center gap-2.5">
          {cases.map((c, i) => (
            <button key={c.id} onClick={() => setIndex(i)} aria-label={`Go to case ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-[#1f3c68]" : "w-2 bg-[#1f3c68]/20 hover:bg-[#1f3c68]/40"}`} />
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => go(-1)} aria-label="Previous case"
            className="w-11 h-11 rounded-full border border-[rgba(31,60,104,0.2)] bg-white text-[#1f3c68] flex items-center justify-center hover:bg-[#1f3c68] hover:text-white hover:border-[#1f3c68] transition-all duration-300 shadow-sm active:scale-95">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => go(1)} aria-label="Next case"
            className="w-11 h-11 rounded-full bg-[#1f3c68] text-white flex items-center justify-center hover:bg-[#16294a] transition-all duration-300 shadow-lg shadow-[#1f3c68]/25 active:scale-95">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {video && <VideoModal videoId={video.id} videoSrc={video.src} title={video.title} onClose={closeVideo} />}
    </div>
  );
}

/* ── Smile Gallery Page ── */
function SmileGalleryPage() {
  useEffect(() => {
    document.title = "Smile Gallery — Dr Jain Dental Studio, Indore";
  }, []);

  return (
    <div className="min-h-screen bg-[#faf7f0] text-[#111d33]" style={{ fontFamily: "'Manrope', sans-serif" }}>
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-[rgba(31,60,104,0.08)]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <img src={logoImg} alt="Yashvantè Sorriso logo" className="w-9 h-9 rounded-full object-cover ring-1 ring-[rgba(31,60,104,0.15)]" />
            <span className="font-bold tracking-tight font-['Playfair_Display',serif]">Yashvantè <span className="text-[#b8933f]">Sorriso</span></span>
          </Link>
          <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 bg-[#1f3c68] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#152c50] transition-colors">
            <Phone size={14} /> Call
          </a>
        </div>
      </header>

      {/* Page header */}
      <section className="pt-16 pb-12 text-center px-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[#1f3c68] mb-3">Real Patients · Real Results</p>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight font-['Playfair_Display',serif]">Smile Gallery</h1>
        <p className="mt-4 text-[#6e6a5e] max-w-xl mx-auto">
          Each case here reflects real treatment outcomes by Dr. Ishika Thakur, with a focus on natural-looking, confident smiles.
        </p>
      </section>

      {/* Cases grid */}
      <section className="pb-24 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7">
          {BEFORE_AFTER_CASES.map((c, i) => (
            <FadeUp key={c.id} delay={i * 80}>
              <div className="group h-full bg-white rounded-[24px] border border-[rgba(31,60,104,0.1)] shadow-lg shadow-[#1f3c68]/5 overflow-hidden hover:shadow-2xl hover:shadow-[#1f3c68]/10 hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[3/2]">
                  <BeforeAfterSplit before={c.before} after={c.after} alt={c.treatment} />
                </div>
                <div className="p-6 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#b8933f]">Case {String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1.5 text-xl font-bold tracking-tight">{c.treatment}</h3>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Bottom CTA */}
        <FadeUp>
          <div className="mt-16 text-center bg-[#111d33] rounded-[28px] px-8 py-14">
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-['Playfair_Display',serif]">Your smile could be next.</h2>
            <p className="mt-3 text-white/60 max-w-lg mx-auto">Book a consultation with Dr. Ishika Thakur and discover the most suitable treatment for your smile, comfort, and confidence.</p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
              <a href={`tel:${PHONE}`} className="inline-flex items-center justify-center gap-2 bg-[#c6a15b] text-[#111d33] font-semibold px-7 py-3.5 rounded-full hover:bg-[#d4af5f] transition-all hover:-translate-y-0.5">
                <Phone size={16} /> Call Now
              </a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-full hover:bg-white/15 transition-all hover:-translate-y-0.5">
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </FadeUp>
      </section>
    </div>
  );
}

/* ── FAQ Accordion ── */
function FAQAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-[rgba(31,60,104,0.1)]">
      {items.map((item, i) => (
        <div key={i}>
          <button className="w-full flex items-center justify-between py-5 text-left group" onClick={() => setOpen(open === i ? null : i)}>
            <span className="text-base font-semibold text-[#111d33] group-hover:text-[#1f3c68] transition-colors pr-4">{item.q}</span>
            <ChevronDown size={18} className={`shrink-0 text-[#1f3c68] transition-transform duration-300 ${open === i ? "rotate-180" : ""}`} />
          </button>
          <div className="overflow-hidden transition-all duration-400" style={{ maxHeight: open === i ? "200px" : "0", opacity: open === i ? 1 : 0 }}>
            <p className="pb-5 text-sm text-[#6e6a5e] leading-relaxed">{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ════════════════════════════════════════════
   TREATMENT DETAIL PAGE
════════════════════════════════════════════ */
function TreatmentPage() {
  const { slug } = useParams<{ slug: string }>();
  const [tab, setTab] = useState<"overview" | "process" | "faq">("overview");
  const t = TREATMENTS.find(item => item.id === slug);

  useEffect(() => {
    if (t) {
      document.title = `${t.title} — Dr Jain Dental Studio, Indore`;
      trackEvent("treatment_view", { treatment_id: t.id });
    } else {
      document.title = "Treatment — Dr Jain Dental Studio, Indore";
    }
  }, [t]);

  useEffect(() => {
    setTab("overview");
  }, [slug]);

  if (!t) {
    return (
      <div className="min-h-screen bg-[#faf7f0] flex flex-col items-center justify-center px-6 text-center" style={{ fontFamily: "'Manrope', sans-serif" }}>
        <h1 className="text-3xl font-bold text-[#111d33] tracking-tight">Treatment not found</h1>
        <p className="mt-3 text-[#6e6a5e]">This treatment page does not exist or may have moved.</p>
        <Link to="/" className="mt-8 inline-flex items-center gap-2 bg-[#1f3c68] text-white font-semibold px-7 py-3.5 rounded-full hover:bg-[#152c50] transition-colors">
          Back to Home
        </Link>
      </div>
    );
  }

  const Icon = t.icon;

  return (
    <div className="min-h-screen bg-[#faf7f0] text-[#111d33]" style={{ fontFamily: "'Manrope', sans-serif" }}>
      {/* Top bar — same pattern as Smile Gallery */}
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-[rgba(31,60,104,0.08)]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <img src={logoImg} alt="Yashvantè Sorriso logo" className="w-9 h-9 rounded-full object-cover ring-1 ring-[rgba(31,60,104,0.15)]" />
            <span className="font-bold tracking-tight font-['Playfair_Display',serif]">Yashvantè <span className="text-[#b8933f]">Sorriso</span></span>
          </Link>
          <div className="flex items-center gap-3">
            <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 bg-[#1f3c68] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#152c50] transition-colors">
              <Phone size={14} /> Call
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className={`relative h-64 md:h-80 bg-gradient-to-br ${t.color}`}>
        <img
          src={t.heroImage}
          alt={t.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1428]/75 via-[#0a1428]/25 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-white/95 shadow">
                <Icon size={16} style={{ color: t.accent }} />
              </div>
              <span className="text-xs font-bold text-white/80 uppercase tracking-widest">Treatment</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight font-['Playfair_Display',serif]">{t.title}</h1>
            <p className="text-white/85 text-sm md:text-base mt-2 max-w-2xl">{t.tagline}</p>
          </div>
        </div>
      </section>

      {/* Meta strip */}
      <div className="bg-white border-b border-[rgba(31,60,104,0.08)]">
        <div className="max-w-4xl mx-auto grid grid-cols-3 divide-x divide-[rgba(31,60,104,0.1)]">
          {[{ label: "Duration", val: t.duration }, { label: "Sessions", val: t.sessions }, { label: "Recovery", val: t.recovery }].map(m => (
            <div key={m.label} className="px-4 py-4 text-center">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#6e6a5e]">{m.label}</p>
              <p className="text-sm font-bold text-[#111d33] mt-0.5">{m.val}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs + content */}
      <section className="max-w-4xl mx-auto px-6 py-10">
        <div className="flex gap-1 border-b border-[rgba(31,60,104,0.08)] mb-8">
          {(["overview", "process", "faq"] as const).map(tb => (
            <button key={tb} type="button" onClick={() => setTab(tb)}
              className={`px-4 py-2.5 text-sm font-semibold rounded-t-xl capitalize transition-all ${tab === tb ? "text-[#1f3c68] border-b-2 border-[#1f3c68]" : "text-[#6e6a5e] hover:text-[#111d33]"}`}>
              {tb === "faq" ? "FAQ" : tb.charAt(0).toUpperCase() + tb.slice(1)}
            </button>
          ))}
        </div>

        {tab === "overview" && (
          <div className="space-y-6">
            <p className="text-[#6e6a5e] leading-relaxed">{t.longDesc}</p>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-[rgba(31,60,104,0.08)] p-6">
                <h2 className="text-xs font-bold uppercase tracking-widest text-[#111d33] mb-3">Benefits</h2>
                <ul className="space-y-2">
                  {t.benefits.map(b => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-[#6e6a5e]">
                      <Check size={14} className="shrink-0 mt-0.5" style={{ color: t.accent }} />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-2xl border border-[rgba(31,60,104,0.08)] p-6">
                <h2 className="text-xs font-bold uppercase tracking-widest text-[#111d33] mb-3">Ideal For</h2>
                <ul className="space-y-2">
                  {t.ideal.map(id => (
                    <li key={id} className="flex items-start gap-2.5 text-sm text-[#6e6a5e]">
                      <div className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5" style={{ backgroundColor: t.accent }} />
                      {id}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {tab === "process" && (
          <div className="space-y-4">
            <p className="text-sm text-[#6e6a5e] mb-2">Here's exactly what to expect, step by step — explained with pictures so nothing feels unknown.</p>
            {t.steps.map((step, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl border border-[rgba(31,60,104,0.08)] bg-white hover:bg-[#faf7f0] transition-colors overflow-hidden">
                <div className="relative shrink-0 w-full sm:w-44 aspect-[3/2] sm:aspect-auto sm:h-28 rounded-xl overflow-hidden bg-[#f4efe3]">
                  <img
                    src={step.image ?? PROCESS_STEP_IMAGES[i % PROCESS_STEP_IMAGES.length]}
                    alt={`${step.title} — ${t.title}`}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                  <div className="absolute top-2 left-2 w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold text-white shadow-md"
                    style={{ backgroundColor: t.accent }}>
                    {i + 1}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[#111d33] text-sm">{step.title}</p>
                  <p className="text-sm text-[#6e6a5e] mt-1 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}

            <div className="mt-6 rounded-2xl p-5 border border-[rgba(31,60,104,0.1)] bg-white" style={{ backgroundColor: t.accent + "0d" }}>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#111d33] mb-3">Aftercare & Recovery</h2>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                {t.aftercare.map(item => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#6e6a5e]">
                    <Check size={14} className="shrink-0 mt-0.5" style={{ color: t.accent }} />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#6e6a5e] mt-4">
                Any doubt after treatment? Message us on WhatsApp — we guide you at every step.
              </p>
            </div>
          </div>
        )}

        {tab === "faq" && (
          <div className="bg-white rounded-2xl border border-[rgba(31,60,104,0.08)] px-6">
            <FAQAccordion items={t.faq} />
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-14 text-center bg-[#111d33] rounded-[28px] px-8 py-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-['Playfair_Display',serif]">Ready to get started?</h2>
          <p className="mt-3 text-white/60 max-w-lg mx-auto">Book a consultation with Dr. Ishika Thakur and we will guide you on whether {t.title.toLowerCase()} is right for you.</p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${PHONE}`} className="inline-flex items-center justify-center gap-2 bg-[#c6a15b] text-[#111d33] font-semibold px-7 py-3.5 rounded-full hover:bg-[#d4af5f] transition-all hover:-translate-y-0.5">
              <Phone size={16} /> Call Now
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-full hover:bg-white/15 transition-all hover:-translate-y-0.5">
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
            <Link to="/#book" className="inline-flex items-center justify-center gap-2 bg-white text-[#111d33] font-semibold px-7 py-3.5 rounded-full hover:bg-white/90 transition-all hover:-translate-y-0.5">
              Request Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ════════════════════════════════════════════
   MAIN APP
════════════════════════════════════════════ */
function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showAllTreatments, setShowAllTreatments] = useState(false);
  const treatmentsToggleRef = useRef<HTMLDivElement>(null);
  const scrollToTreatmentsToggleRef = useRef(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [activeReview, setActiveReview] = useState(0);
  const [heroSlide, setHeroSlide] = useState(0);
  const [google, setGoogle] = useState<GoogleReviewData>(REVIEW_FALLBACK);
  const countdown = useCountdown(OFFER_END_MS);
  const offerActive = countdown.d + countdown.h + countdown.m + countdown.s > 0;

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: { name: "", email: "", phone: "", service: "", date: "" },
  });

  useEffect(() => {
    document.title = "Dr Jain Dental Studio | Dr. Ishika Thakur Dentist in Indore";
    // Clear any leftover scroll lock from a previous stuck video modal
    document.body.style.removeProperty("overflow");
    document.body.style.removeProperty("position");
    document.body.style.removeProperty("top");
    document.body.style.removeProperty("width");
    document.body.style.removeProperty("padding-right");
    document.documentElement.style.removeProperty("overflow");
    document.body.classList.remove("video-modal-open");
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setActiveReview(r => (r + 1) % google.reviews.length), 4000);
    return () => clearInterval(id);
  }, [google.reviews.length]);

  useEffect(() => {
    const id = setInterval(() => setHeroSlide(i => (i + 1) % HERO_SLIDES.length), 2500);
    return () => clearInterval(id);
  }, []);

  // Pull the live rating, review count and latest reviews from Google
  useEffect(() => {
    fetchGoogleReviews().then(data => {
      if (data) setGoogle(data);
    });
  }, []);

  useEffect(() => {
    if (!showAllTreatments && scrollToTreatmentsToggleRef.current) {
      scrollToTreatmentsToggleRef.current = false;
      requestAnimationFrame(() => {
        treatmentsToggleRef.current?.scrollIntoView({ block: "center", behavior: "auto" });
      });
    }
  }, [showAllTreatments]);

  const toggleAllTreatments = () => {
    setShowAllTreatments(prev => {
      if (prev) scrollToTreatmentsToggleRef.current = true;
      return !prev;
    });
  };

  const onBookingSubmit = async (values: BookingFormValues) => {
    setSubmitError(null);
    trackEvent("booking_submit_attempt");
    try {
      await submitBooking(values);
      setSubmitted(true);
      reset();
      trackEvent("booking_submit_success", { service: values.service || "unspecified" });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setSubmitError(message);
      trackEvent("booking_submit_error");
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7f0] font-['Inter',sans-serif] overflow-x-hidden">
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes modalIn {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .scroll-hide::-webkit-scrollbar { display: none; }
        .scroll-hide { -ms-overflow-style: none; scrollbar-width: none; }
        body.video-modal-open a[aria-label="WhatsApp us"],
        body.video-modal-open a[aria-label="Call us"],
        body.video-modal-open a[aria-label="Follow us on Instagram"] { display: none !important; }
        h1, h2 { font-family: 'Playfair Display', Georgia, serif; }
      `}</style>

      {/* ── Floating action buttons ── */}
      {/* Instagram — bottom of stack */}
      <a
        href={CLINIC.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on Instagram"
        onClick={() => trackEvent("instagram_click", { source: "floating" })}
        className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] shadow-xl flex items-center justify-center hover:scale-110 transition-transform"
      >
        <Instagram size={24} className="text-white" />
      </a>

      {/* WhatsApp — above Instagram */}
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us"
        className="fixed bottom-[5.75rem] right-5 z-50 w-14 h-14 rounded-full bg-[#25D366] shadow-xl flex items-center justify-center hover:scale-110 transition-transform">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.132.558 4.133 1.528 5.871L0 24l6.302-1.503A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.886 0-3.645-.52-5.148-1.424l-.368-.22-3.745.893.938-3.644-.24-.375A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
        </svg>
      </a>

      {/* Call — stacked above WhatsApp */}
      <a href={`tel:${PHONE}`} aria-label="Call us"
        className="fixed bottom-[10.5rem] right-5 z-50 w-14 h-14 rounded-full bg-[#1f3c68] shadow-xl flex items-center justify-center hover:bg-[#16294a] hover:scale-110 transition-all">
        <Phone size={22} className="text-white" />
      </a>

      {/* ════ NAV ════ */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled ? "bg-white/80 backdrop-blur-xl shadow-sm border-b border-[rgba(31,60,104,0.08)]" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src={logoImg} alt="Yashvantè Sorriso logo"
              className="w-10 h-10 rounded-full object-cover ring-1 ring-[#c6a15b]/50 shadow-sm" />
            <span className="font-bold text-[#111d33] tracking-tight text-lg font-['Playfair_Display',serif]">
              Yashvantè <span className="text-[#c6a15b]">Sorriso</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {[
              { label: "Services", href: "#services" },
              { label: "About", href: "#about" },
              { label: "Results", href: "#results" },
              { label: "Our Clinic", href: "#gallery" },
              { label: "Smile Gallery", href: "/smile-gallery" },
              { label: "Reviews", href: "#reviews" },
              { label: "FAQ", href: "#faq" },
            ].map(l => (
              l.href.startsWith("/") ? (
                <Link key={l.label} to={l.href} className="text-sm text-[#6e6a5e] hover:text-[#111d33] transition-colors font-medium whitespace-nowrap">{l.label}</Link>
              ) : (
                <a key={l.label} href={l.href} className="text-sm text-[#6e6a5e] hover:text-[#111d33] transition-colors font-medium whitespace-nowrap">{l.label}</a>
              )
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <a href={`tel:${PHONE}`} className="flex items-center gap-1.5 text-sm text-[#1f3c68] font-medium">
              <Phone size={14} /> {PHONE_DISPLAY}
            </a>
            <a href="#book" className="bg-[#1f3c68] text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-[#152c50] transition-all hover:shadow-lg hover:shadow-[#1f3c68]/20">
              Book Now
            </a>
          </div>
          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} className="text-[#111d33]" /> : <Menu size={22} className="text-[#111d33]" />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-[rgba(31,60,104,0.08)] px-6 py-4">
            {[
              { label: "Services", href: "#services" },
              { label: "About", href: "#about" },
              { label: "Results", href: "#results" },
              { label: "Our Clinic", href: "#gallery" },
              { label: "Smile Gallery", href: "/smile-gallery" },
              { label: "Reviews", href: "#reviews" },
              { label: "FAQ", href: "#faq" },
            ].map(l => (
              l.href.startsWith("/") ? (
                <Link
                  key={l.label}
                  to={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-sm font-medium text-[#6e6a5e] border-b border-[rgba(31,60,104,0.08)]"
                >
                  {l.label}
                </Link>
              ) : (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-sm font-medium text-[#6e6a5e] border-b border-[rgba(31,60,104,0.08)]"
                >
                  {l.label}
                </a>
              )
            ))}
            <a href="#book" onClick={() => setMenuOpen(false)}
              className="mt-4 block text-center bg-[#1f3c68] text-white text-sm font-semibold py-3 rounded-full">
              Book Appointment
            </a>
          </div>
        )}
      </nav>

      {/* ── Offer banner — in page flow, scrolls with the page ── */}
      {offerActive && (
        <div className="pt-[4.75rem] -mb-28 px-3 flex justify-center relative z-30" style={{ animation: "slideUp 0.5s ease both" }}>
          <div
            role="link"
            tabIndex={0}
            aria-label="View limited-time dental offer"
            onClick={() => document.getElementById("special-offer")?.scrollIntoView({ behavior: "smooth" })}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                document.getElementById("special-offer")?.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="w-full max-w-lg cursor-pointer"
          >
            <div className="flex items-center gap-3 bg-[#111d33] text-white rounded-2xl px-4 py-3 shadow-xl shadow-[#111d33]/20 border border-[#c6a15b]/35 hover:border-[#c6a15b]/60 transition-colors">
              <div className="w-9 h-9 rounded-full bg-[#c6a15b]/20 border border-[#c6a15b]/40 flex items-center justify-center shrink-0">
                <Sparkles size={15} className="text-[#c6a15b]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold leading-tight">Up to 20% Off — All Treatments</p>
                <p className="text-[11px] text-white/65 mt-0.5 tabular-nums">
                  Ends in {String(countdown.d).padStart(2, "0")}d : {String(countdown.h).padStart(2, "0")}h : {String(countdown.m).padStart(2, "0")}m
                </p>
              </div>
              <a
                href={`tel:${PHONE}`}
                onClick={(event) => {
                  event.stopPropagation();
                  trackEvent("offer_banner_call");
                }}
                className="shrink-0 inline-flex items-center gap-1.5 bg-[#c6a15b] text-[#111d33] text-xs font-bold px-3.5 py-2 rounded-full hover:bg-[#d4af5f] transition-colors"
              >
                <Phone size={12} /> Call
              </a>
              <ChevronDown size={16} className="shrink-0 text-white/60" />
            </div>
          </div>
        </div>
      )}

      {/* ════ HERO ════ */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-0 w-[700px] h-[700px] bg-gradient-to-br from-[#1f3c68]/10 to-[#c6a15b]/10 rounded-full blur-3xl translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#c6a15b]/12 to-transparent rounded-full blur-3xl -translate-x-1/3" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center py-24">
          <div>
            <FadeUp delay={0}>
              <div className="inline-flex items-center gap-2 bg-[#f4efe3] border border-[rgba(31,60,104,0.2)] rounded-full px-4 py-1.5 mb-8">
                <Star size={12} className="fill-amber-400 text-amber-400" />
                <span className="text-xs font-semibold text-[#1f3c68] tracking-wide uppercase">Trusted Dental Care in Indore</span>
              </div>
            </FadeUp>
            <FadeUp delay={80}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#111d33] leading-[1.05] tracking-tight mb-6">
                Smile With Confidence.
                <span className="block bg-gradient-to-r from-[#1f3c68] to-[#c6a15b] bg-clip-text text-transparent">Gentle Dental Care</span>
                You Can Trust.
              </h1>
            </FadeUp>
            <FadeUp delay={160}>
              <p className="text-lg text-[#6e6a5e] leading-relaxed mb-4 max-w-md">
                Looking for a dentist you can trust with your smile?
              </p>
              <p className="text-base text-[#6e6a5e] leading-relaxed mb-6 max-w-md">
                At Dr Jain Dental Studio, Dr. Ishika Thakur focuses on honest advice, gentle care, and clear communication before any treatment begins. Whether you have tooth pain, need a routine checkup, want a brighter smile, or need to replace missing teeth, every option is explained in simple language so you can choose with confidence.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 mb-8 max-w-md">
                {[
                  "Honest Treatment Recommendations",
                  "Gentle & Comfortable Care",
                  "Modern Sterilization & Equipment",
                  "Transparent Pricing, No Hidden Costs",
                ].map(point => (
                  <li key={point} className="flex items-start gap-2 text-sm text-[#111d33] font-medium">
                    <Check size={15} className="shrink-0 mt-0.5 text-[#1f3c68]" /> {point}
                  </li>
                ))}
              </ul>
            </FadeUp>
            <FadeUp delay={240}>
              <div className="flex flex-col gap-3 max-w-xl">
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href={`tel:${PHONE}`} className="group inline-flex items-center justify-center gap-2 bg-[#1f3c68] text-white font-semibold px-7 py-3.5 rounded-full hover:bg-[#152c50] transition-all hover:shadow-xl hover:shadow-[#1f3c68]/30 hover:-translate-y-0.5">
                    <Phone size={16} /> Call
                  </a>
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold px-7 py-3.5 rounded-full hover:bg-[#1ea855] transition-all hover:shadow-xl hover:shadow-[#25D366]/30 hover:-translate-y-0.5">
                    <MessageCircle size={16} /> Chat on WhatsApp
                  </a>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="#book" className="group inline-flex items-center justify-center gap-2 bg-white text-[#111d33] font-semibold px-7 py-3.5 rounded-full border border-[rgba(31,60,104,0.15)] hover:border-[#1f3c68]/40 hover:-translate-y-0.5 transition-all">
                    <Calendar size={16} className="text-[#1f3c68]" /> Request an Appointment
                  </a>
                  <Link
                    to="/smile-gallery"
                    onClick={() => trackEvent("smile_gallery_open", { from: "hero" })}
                    className="group inline-flex items-center justify-center gap-2 bg-[#f4efe3] text-[#111d33] font-semibold px-7 py-3.5 rounded-full border border-[#c6a15b]/45 hover:bg-[#c6a15b] hover:border-[#c6a15b] hover:shadow-xl hover:shadow-[#c6a15b]/25 hover:-translate-y-0.5 transition-all"
                  >
                    <Sparkles size={16} className="text-[#b8933f] group-hover:text-[#111d33] transition-colors" />
                    Smile Gallery
                    <ArrowRight size={16} className="text-[#b8933f] group-hover:text-[#111d33] group-hover:translate-x-1 transition-all" />
                  </Link>
                </div>
              </div>
            </FadeUp>
            <FadeUp delay={320}>
              <div className="mt-10 flex items-center gap-4 flex-wrap">
                <div className="flex -space-x-2">
                  {["https://images.unsplash.com/photo-1548382131-e0ebb1f0cdea?w=40&h=40&fit=crop&auto=format",
                    "https://images.unsplash.com/photo-1562337404-3044c84ac061?w=40&h=40&fit=crop&auto=format",
                    "https://images.unsplash.com/photo-1489278353717-f64c6ee8a4d2?w=40&h=40&fit=crop&auto=format"].map((s, i) => (
                    <img key={i} src={s} alt="Patient" className="w-9 h-9 rounded-full border-2 border-white object-cover" />
                  ))}
                </div>
                <div>
                  <div className="flex gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} size={13} className="fill-amber-400 text-amber-400" />)}</div>
                  <p className="text-xs text-[#6e6a5e] mt-0.5">Rated <span className="font-semibold text-[#111d33]">{google.rating.toFixed(1)}</span> by Happy Patients</p>
                </div>
              </div>
            </FadeUp>
          </div>

          <FadeUp delay={100} className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#1f3c68]/15 bg-[#f4efe3]">
              {HERO_SLIDES.map((slide, i) => (
                <img
                  key={slide.treatment}
                  src={slide.src}
                  alt={slide.alt}
                  className={`w-full object-cover object-[center_35%] h-[520px] md:h-[600px] transition-opacity duration-700 ${
                    i === 0 ? "" : "absolute inset-0"
                  } ${i === heroSlide ? "opacity-100" : "opacity-0"}`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111d33]/20 to-transparent pointer-events-none" />
            </div>
            {/* floating cards */}
            <div className="absolute -left-6 top-1/4 bg-white/90 backdrop-blur-xl rounded-2xl px-4 py-3 shadow-xl border border-[rgba(31,60,104,0.1)]" style={{ animation: "fadeIn 0.8s ease 0.6s both" }}>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle size={14} className="text-green-500" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#111d33]">Treatment</p>
                  <p className="text-[10px] text-[#6e6a5e] transition-opacity duration-500" key={HERO_SLIDES[heroSlide].treatment}>
                    {HERO_SLIDES[heroSlide].treatment}
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -right-4 bottom-1/3 bg-white/90 backdrop-blur-xl rounded-2xl px-4 py-3 shadow-xl border border-[rgba(31,60,104,0.1)]" style={{ animation: "fadeIn 0.8s ease 0.8s both" }}>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#f4efe3] flex items-center justify-center">
                  <Calendar size={14} className="text-[#1f3c68]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#111d33]">Open Today</p>
                  <p className="text-[10px] text-[#6e6a5e]">4:00 pm – 9:30 pm</p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ════ STATS ════ */}
      <section className="py-20 bg-white border-y border-[rgba(31,60,104,0.08)]">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
          {STATS.map(s => {
            // Keep the Google-sourced stats in sync with the live profile data
            if (s.label === "Google Rating") return <StatCard key={s.label} {...s} value={Math.floor(google.rating)} suffix={`.${Math.round((google.rating % 1) * 10)}`} />;
            if (s.label === "5-Star Reviews") return <StatCard key={s.label} {...s} value={google.reviewCount} />;
            return <StatCard key={s.label} {...s} />;
          })}
        </div>
      </section>

      {/* ════ SERVICES ════ */}
      <section id="services" className="py-28 max-w-7xl mx-auto px-6">
        <FadeUp>
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1f3c68] mb-3">Our Treatments</p>
            <h2 className="text-4xl md:text-5xl font-bold text-[#111d33] tracking-tight">
              Clear care,<br /><span className="text-[#6e6a5e] font-normal">explained simply.</span>
            </h2>
            <p className="mt-4 text-[#6e6a5e] max-w-md mx-auto">Explore treatments designed to restore comfort, function, and confidence. Tap any card to see how it works, how many visits it may need, and who it suits best.</p>
          </div>
        </FadeUp>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(() => {
            const mainIds = ["rct", "implants", "aligners", "whitening", "extraction"];
            const main = mainIds.map(id => TREATMENTS.find(t => t.id === id)!).filter(Boolean);
            const rest = TREATMENTS.filter(t => !mainIds.includes(t.id));
            return showAllTreatments ? [...main, ...rest] : main;
          })().map((t, i) => {
            const Icon = t.icon;
            return (
              <FadeUp key={t.id} delay={i * 60} className="h-full">
                <Link
                  to={`/treatments/${t.id}`}
                  onClick={() => trackEvent("treatment_open", { treatment_id: t.id })}
                  className={`group w-full h-full flex flex-col text-left bg-gradient-to-br ${t.color} border border-[rgba(0,0,0,0.05)] rounded-3xl hover:shadow-2xl transition-all duration-400 hover:-translate-y-2 hover:scale-[1.01] cursor-pointer relative overflow-hidden`}
                >
                  {/* card image */}
                  <div className="relative h-44 shrink-0 overflow-hidden">
                    <img src={t.heroImage} alt={t.title} loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    {/* treatment icon badge */}
                    <div className="absolute bottom-3 left-5 w-11 h-11 rounded-2xl flex items-center justify-center bg-white shadow-lg transition-transform group-hover:scale-110 duration-300">
                      <Icon size={20} style={{ color: t.accent }} />
                    </div>
                  </div>

                  <div className="p-7 pt-5 relative flex flex-col flex-1">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />
                    <h3 className="font-bold text-[#111d33] mb-1 text-lg">{t.title}</h3>
                    <p className="text-xs font-semibold mb-3" style={{ color: t.accent }}>{t.tagline}</p>
                    <p className="text-sm text-[#6e6a5e] leading-relaxed mb-5">{t.desc}</p>
                    <div className="mt-auto flex items-center gap-1 text-xs font-semibold" style={{ color: t.accent }}>
                      <Info size={12} /> Learn more
                    </div>
                  </div>
                </Link>
              </FadeUp>
            );
          })}
        </div>

        <FadeUp>
          <div ref={treatmentsToggleRef} className="mt-12 text-center scroll-mt-24">
            <button
              onClick={toggleAllTreatments}
              className="group inline-flex items-center justify-center gap-2 bg-white text-[#111d33] font-semibold px-8 py-3.5 rounded-full border border-[rgba(31,60,104,0.2)] hover:border-[#1f3c68]/50 hover:shadow-xl hover:shadow-[#1f3c68]/10 hover:-translate-y-0.5 transition-all"
            >
              {showAllTreatments ? "Show Less" : `Read More — View All ${TREATMENTS.length} Treatments`}
              <ChevronDown size={16} className={`text-[#1f3c68] transition-transform duration-300 ${showAllTreatments ? "rotate-180" : ""}`} />
            </button>
          </div>
        </FadeUp>
      </section>

      {/* ════ BEFORE/AFTER ════ */}
      <section id="results" className="scroll-mt-20 py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp>
            <div className="text-center mb-12">
              <p className="text-xs font-bold uppercase tracking-widest text-[#1f3c68] mb-3">Real Results</p>
              <h2 className="text-4xl md:text-5xl font-bold text-[#111d33] tracking-tight">Before and after — see the difference.</h2>
            </div>
          </FadeUp>
          <FadeUp delay={100}><BeforeAfterCarousel /></FadeUp>
          <FadeUp delay={150}>
            <div className="mt-12 text-center">
              <Link
                to="/smile-gallery"
                onClick={() => trackEvent("smile_gallery_open", { from: "before_after_section" })}
                className="group inline-flex items-center justify-center gap-2 bg-[#1f3c68] text-white font-semibold px-8 py-3.5 rounded-full hover:bg-[#152c50] hover:shadow-xl hover:shadow-[#1f3c68]/25 hover:-translate-y-0.5 transition-all"
              >
                View Full Smile Gallery <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <p className="mt-3 text-xs text-[#6e6a5e]">See more real smile transformations in one place.</p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ════ DOCTOR ════ */}
      <section id="about" className="py-28 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeUp className="relative mb-10">
            <div className="rounded-3xl overflow-hidden bg-white shadow-2xl shadow-[#1f3c68]/10">
              <img src={doctorImg}
                alt="Dr. Ishika Thakur" className="w-full h-[520px] sm:h-[540px] md:h-[580px] object-cover object-top" />
            </div>
            <div className="absolute -bottom-6 right-3 sm:right-4 md:-right-6 bg-white rounded-2xl p-3 sm:p-4 shadow-xl border border-[rgba(31,60,104,0.1)] max-w-[160px] sm:max-w-[220px]">
              <div className="flex items-center gap-2 mb-2">
                <Award size={14} className="text-[#1f3c68]" />
                <span className="text-xs font-bold text-[#111d33]">Quick Facts</span>
              </div>
              <ul className="text-[10px] text-[#6e6a5e] space-y-0.5">
                <li>✓ Experienced General Dentist</li>
                <li>✓ Gentle & Comfortable Treatment</li>
                <li>✓ Honest Treatment Planning</li>
                <li>✓ Modern Sterilization Standards</li>
                <li>✓ Convenient Annapurna Road Location</li>
                <li>✓ Evening Appointments Available</li>
              </ul>
            </div>
          </FadeUp>
          <FadeUp delay={120}>
            <p className="text-xs font-bold uppercase tracking-widest text-[#1f3c68] mb-3">Meet Your Dentist</p>
            <h2 className="text-4xl md:text-5xl font-bold text-[#111d33] tracking-tight leading-tight mb-5">{CLINIC.doctor}</h2>
            <p className="text-sm font-semibold text-[#c6a15b] mb-4">{CLINIC.doctorTitle}</p>
            <p className="text-lg text-[#6e6a5e] leading-relaxed mb-4">
              Choosing a dentist is not just about treatment. It is about feeling heard, informed, and comfortable at every step.
            </p>
            <p className="text-[#6e6a5e] leading-relaxed mb-4">
              Dr. Ishika Thakur is known for her gentle approach, patient-first mindset, and commitment to ethical dental care. Every consultation begins with careful listening, a clear diagnosis, and practical guidance that helps you understand exactly what is needed and why.
            </p>
            <p className="text-[#6e6a5e] leading-relaxed mb-4">
              From routine cleanings and fillings to root canal treatment, crowns, implants, braces, aligners, dentures, and smile makeovers, every plan is tailored to your needs. Nothing rushed, nothing unnecessary, and nothing hidden.
            </p>
            <p className="text-[#6e6a5e] leading-relaxed mb-8">
              Located on Annapurna Road in Indore, Dr Jain Dental Studio combines modern dental technology with a calm, welcoming environment so you can feel relaxed from your first visit to your final result.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {[
                "Dental Checkup", "Teeth Cleaning", "Tooth Fillings", "Root Canal Treatment",
                "Dental Crowns", "Dental Bridges", "Dental Implants", "Invisible Aligners",
                "Braces", "Teeth Whitening", "Dentures", "Smile Makeover",
                "Laser Gum Care", "Emergency Dental Care",
              ].map(tag => (
                <span key={tag} className="text-xs font-semibold text-[#1f3c68] bg-[#f4efe3] border border-[rgba(31,60,104,0.2)] px-3 py-1.5 rounded-full">{tag}</span>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ════ WHY CHOOSE US ════ */}
      <section className="py-28 bg-[#111d33] relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#1f3c68]/40 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#c6a15b]/10 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <FadeUp>
            <div className="text-center mb-14">
              <p className="text-xs font-bold uppercase tracking-widest text-[#c6a15b] mb-3">Why Patients Choose Us</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                Why Patients Trust<br />Their Smile With Us.
              </h2>
              <p className="mt-4 text-white/60 max-w-lg mx-auto">Every visit is designed to feel reassuring, transparent, and genuinely helpful, with a focus on long-term dental health rather than quick fixes.</p>
            </div>
          </FadeUp>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Star,
                title: "Trusted by Hundreds of Happy Patients",
                desc: "Patients trust us for honest advice, gentle treatment, and results that feel natural. Every smile we restore is built on comfort, clarity, and care that is tailored to the individual.",
              },
              {
                icon: CheckCircle,
                title: "We Explain Everything Before Treatment",
                desc: "Before any procedure begins, we explain the problem in simple language, discuss the available options, share a clear estimate, and answer your questions so you know exactly what to expect.",
              },
              {
                icon: Clock,
                title: "Convenient Evening & Weekend Appointments",
                desc: "Busy with work or college? Our evening timings make it easier to get quality dental care without disrupting your day.",
              },
              {
                icon: Sparkles,
                title: "Comfortable & Gentle Dentistry",
                desc: "Many patients feel nervous before treatment. We take extra time to help you feel calm, respected, and comfortable, so the experience feels easier from start to finish.",
              },
              {
                icon: Shield,
                title: "Modern Technology & Safe Sterilization",
                desc: "We use modern equipment, digital diagnosis, and strict sterilization standards to deliver accurate treatment in a clean, safe, and hygienic environment.",
              },
              {
                icon: Award,
                title: "Complete Dental Care Under One Roof",
                desc: "From routine checkups and teeth cleaning to root canal treatment, crowns, bridges, implants, aligners, braces, dentures, smile makeovers, and emergency care, we provide complete dental solutions under one roof.",
              },
            ].map((item, i) => {
              const ItemIcon = item.icon;
              return (
                <FadeUp key={item.title} delay={i * 60}>
                  <div className="group h-full bg-white/[0.06] border border-white/10 rounded-3xl p-7 backdrop-blur-sm hover:bg-white/[0.1] hover:border-[#c6a15b]/40 transition-all duration-300 hover:-translate-y-1">
                    <div className="w-11 h-11 rounded-2xl bg-[#c6a15b]/15 border border-[#c6a15b]/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                      <ItemIcon size={20} className="text-[#c6a15b]" />
                    </div>
                    <h3 className="font-bold text-white mb-2 text-lg">{item.title}</h3>
                    <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
                  </div>
                </FadeUp>
              );
            })}
          </div>

          <FadeUp>
            <div className="mt-16 text-center max-w-2xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-['Playfair_Display',serif]">Your Smile Deserves Trusted Care.</h3>
              <p className="mt-3 text-white/60 leading-relaxed">
                Whether you are dealing with tooth pain, planning preventive care, or hoping for a more confident smile, we are here to guide you with clarity, honesty, and gentle treatment.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
                <a href="#book" className="inline-flex items-center justify-center gap-2 bg-[#c6a15b] text-[#111d33] font-semibold px-7 py-3.5 rounded-full hover:bg-[#d4af5f] transition-all hover:shadow-xl hover:shadow-[#c6a15b]/25 hover:-translate-y-0.5">
                  <Calendar size={16} /> Request an Appointment
                </a>
                <a href={`tel:${PHONE}`} className="inline-flex items-center justify-center gap-2 bg-white text-[#111d33] font-semibold px-7 py-3.5 rounded-full hover:bg-white/90 transition-all hover:shadow-xl hover:shadow-white/10 hover:-translate-y-0.5">
                  <Phone size={16} /> Call Now
                </a>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-full hover:bg-white/15 hover:border-white/40 transition-all hover:-translate-y-0.5">
                  <MessageCircle size={16} /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ════ GALLERY ════ */}
      <section id="gallery" className="scroll-mt-20 py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp>
            <div className="text-center mb-12">
              <p className="text-xs font-bold uppercase tracking-widest text-[#1f3c68] mb-3">Our Clinic</p>
              <h2 className="text-4xl md:text-5xl font-bold text-[#111d33] tracking-tight">Clean, calm, and welcoming.</h2>
            </div>
          </FadeUp>
          <div className="grid grid-cols-2 md:grid-cols-3 md:grid-rows-2 gap-4">
            {GALLERY.map((src, i) => (
              <FadeUp key={i} delay={i * 60} className={i === 0 ? "md:col-span-2 md:row-span-2 min-h-0" : "min-h-0"}>
                <div className={`relative w-full overflow-hidden rounded-2xl ${i === 0 ? "aspect-[4/3] md:aspect-auto md:h-[420px]" : "aspect-[4/3] md:aspect-auto md:h-[204px]"}`}>
                  <img src={src} alt={`Clinic space ${i + 1}`} loading="lazy"
                    className="absolute inset-0 block h-full w-full min-h-full min-w-full object-cover object-center scale-[1.02]" />
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ════ REVIEWS ════ */}
      <section id="reviews" className="py-28 max-w-7xl mx-auto px-6">
        <FadeUp>
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1f3c68] mb-3">Google Reviews</p>
            <h2 className="text-4xl md:text-5xl font-bold text-[#111d33] tracking-tight">{google.rating.toFixed(1)}★ — what patients say.</h2>
            <div className="mt-4 flex items-center justify-center gap-1.5">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} className="fill-amber-400 text-amber-400" />)}
              <span className="ml-1.5 text-sm font-bold text-[#111d33]">{google.rating.toFixed(1)}</span>
              <span className="text-sm text-[#6e6a5e]">· {google.reviewCount} reviews on Google</span>
            </div>
          </div>
        </FadeUp>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {google.reviews.map((r, i) => (
            <FadeUp key={r.name} delay={i * 80}>
              <div className={`bg-white border rounded-2xl p-6 transition-all duration-300 h-full flex flex-col ${activeReview === i ? "border-[#1f3c68]/30 shadow-lg shadow-[#1f3c68]/10 -translate-y-1" : "border-[rgba(31,60,104,0.08)]"}`}>
                <div className="flex gap-0.5 mb-4">{[...Array(r.rating)].map((_, j) => <Star key={j} size={13} className="fill-amber-400 text-amber-400" />)}</div>
                <p className="text-sm text-[#111d33] leading-relaxed mb-5 italic flex-1">&ldquo;{r.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <img src={r.avatar} alt={r.name} className="w-9 h-9 rounded-full object-cover bg-[#f4efe3]" />
                  <div>
                    <p className="text-sm font-bold text-[#111d33]">{r.name}</p>
                    <p className="text-xs text-[#6e6a5e]">{r.date}</p>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
        <FadeUp delay={200}>
          <div className="text-center mt-10">
            <a
              href={CLINIC.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("google_reviews_click", { source: "reviews_section" })}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1f3c68] hover:text-[#152c50] transition-colors"
            >
              View all {google.reviewCount} reviews on Google
              <ArrowUpRight size={14} />
            </a>
          </div>
        </FadeUp>
      </section>

      {/* ════ SPECIAL OFFER ════ */}
      <section id="special-offer" className="scroll-mt-20 py-24 bg-gradient-to-br from-[#1f3c68] via-[#16294a] to-[#0e1c36] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-2xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <FadeUp>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <Sparkles size={13} className="text-white" />
              <span className="text-xs font-bold text-white tracking-widest uppercase">Limited-time offer</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-3">
              Up to 20% Off<br />on All Dental Treatments.
            </h2>
            <p className="text-white/70 mb-6 text-lg">Offer valid until {OFFER_END_LABEL}. Call or WhatsApp to claim the offer and book your appointment before it ends.</p>
            {offerActive ? (
              <>
                <p className="text-xs font-bold uppercase tracking-widest text-[#c6a15b] mb-4">Offer ends in</p>
                <div className="flex items-center justify-center gap-4 mb-3">
                  <CountUnit value={countdown.d} label="Days" />
                  <span className="text-white/40 text-2xl font-thin pb-5">:</span>
                  <CountUnit value={countdown.h} label="Hours" />
                  <span className="text-white/40 text-2xl font-thin pb-5">:</span>
                  <CountUnit value={countdown.m} label="Min" />
                </div>
                <p className="text-sm text-white/50 mb-10">Deadline: {OFFER_END_LABEL}</p>
              </>
            ) : (
              <p className="text-[#c6a15b] font-semibold mb-10">This offer has ended.</p>
            )}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 bg-white text-[#1f3c68] font-bold px-8 py-4 rounded-full hover:shadow-xl hover:shadow-black/20 transition-all hover:-translate-y-0.5">
                <Phone size={16} /> Call Now
              </a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white/10 border border-white/25 text-white font-bold px-8 py-4 rounded-full hover:bg-white/15 hover:border-white/50 transition-all hover:-translate-y-0.5">
                Book on WhatsApp <MessageCircle size={16} />
              </a>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ════ FAQ ════ */}
      <section id="faq" className="py-28 max-w-3xl mx-auto px-6">
        <FadeUp>
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1f3c68] mb-3">Frequently Asked Questions</p>
            <h2 className="text-4xl md:text-5xl font-bold text-[#111d33] tracking-tight">Common questions, answered clearly.</h2>
          </div>
        </FadeUp>
        <FadeUp delay={100}>
          <FAQAccordion items={FAQ_ITEMS} />
        </FadeUp>
      </section>

      {/* ════ CONTACT + BOOKING ════ */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp>
            <div className="text-center mb-14">
              <p className="text-xs font-bold uppercase tracking-widest text-[#1f3c68] mb-3">Indore Clinic</p>
              <h2 className="text-4xl md:text-5xl font-bold text-[#111d33] tracking-tight">Visit us on Annapurna Road.</h2>
              <a href={CLINIC.mapsUrl} target="_blank" rel="noopener noreferrer"
                onClick={() => trackEvent("directions_click", { source: "contact_heading" })}
                className="mt-3 block text-[#6e6a5e] max-w-2xl mx-auto hover:text-[#1f3c68] hover:underline underline-offset-4 transition-colors">
                {CLINIC.addressFull}
              </a>
            </div>
          </FadeUp>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <FadeUp>
              <div className="grid grid-cols-2 gap-3">
                <a href={`tel:${PHONE}`}
                  className="flex items-center gap-3 bg-[#f4efe3] border border-[rgba(31,60,104,0.15)] rounded-2xl p-4 hover:bg-[#1f3c68] hover:text-white transition-all group">
                  <div className="w-9 h-9 rounded-xl bg-white group-hover:bg-white/20 flex items-center justify-center shrink-0">
                    <Phone size={16} className="text-[#1f3c68] group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#6e6a5e] group-hover:text-white/70">Call Us</p>
                    <p className="text-sm font-bold text-[#111d33] group-hover:text-white">{PHONE_DISPLAY}</p>
                  </div>
                </a>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-[#f0fdf4] border border-[rgba(37,211,102,0.2)] rounded-2xl p-4 hover:bg-[#25D366] hover:text-white transition-all group">
                  <div className="w-9 h-9 rounded-xl bg-white group-hover:bg-white/20 flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" className="fill-[#25D366] group-hover:fill-white">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.132.558 4.133 1.528 5.871L0 24l6.302-1.503A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.886 0-3.645-.52-5.148-1.424l-.368-.22-3.745.893.938-3.644-.24-.375A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#6e6a5e] group-hover:text-white/70">WhatsApp</p>
                    <p className="text-sm font-bold text-[#111d33] group-hover:text-white">Chat with us</p>
                  </div>
                </a>
                <div className="flex items-center gap-3 bg-[#faf7f0] border border-[rgba(31,60,104,0.08)] rounded-2xl p-4">
                  <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shrink-0">
                    <Clock size={16} className="text-[#1f3c68]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#6e6a5e]">Hours</p>
                    <p className="text-xs font-semibold text-[#111d33]">{CLINIC.hoursDetail}</p>
                  </div>
                </div>
                <a href={CLINIC.mapsUrl} target="_blank" rel="noopener noreferrer"
                  onClick={() => trackEvent("directions_click", { source: "contact_card" })}
                  className="flex items-center gap-3 bg-[#faf7f0] border border-[rgba(31,60,104,0.08)] rounded-2xl p-4 hover:border-[#1f3c68]/30 hover:shadow-md transition-all group">
                  <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shrink-0">
                    <MapPin size={16} className="text-[#1f3c68]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#6e6a5e]">Address</p>
                    <p className="text-xs font-semibold text-[#111d33]">{CLINIC.addressLine1}<br />{CLINIC.addressLine2}<br />{CLINIC.addressLine3}<br />{CLINIC.city}</p>
                    <p className="text-[10px] font-semibold text-[#1f3c68] mt-1 flex items-center gap-1 opacity-70 group-hover:opacity-100 transition-opacity">
                      Get Directions <ArrowUpRight size={10} />
                    </p>
                  </div>
                </a>
              </div>
            </FadeUp>

            {/* Booking form */}
            <FadeUp delay={120}>
              <div id="book" className="scroll-mt-24 bg-[#faf7f0] border border-[rgba(31,60,104,0.1)] rounded-3xl p-8">
                <h3 className="text-xl font-bold text-[#111d33] mb-1">Send an appointment request</h3>
                <p className="text-sm text-[#6e6a5e] mb-6">Send your details and we will contact you soon by call or WhatsApp. If you prefer, you can also call or message us directly.</p>
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle size={28} className="text-green-500" />
                    </div>
                    <h4 className="text-lg font-bold text-[#111d33] mb-2">Request received!</h4>
                    <p className="text-sm text-[#6e6a5e]">We will get in touch with you shortly by call or WhatsApp.</p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit(onBookingSubmit, () => {
                      setSubmitError("Please fill in the required fields highlighted above.");
                    })}
                    className="space-y-4"
                    noValidate
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label htmlFor="booking-name" className="text-[10px] font-bold uppercase tracking-wider text-[#6e6a5e] block mb-1.5">
                          Full Name<span className="text-red-500 ml-0.5" aria-hidden>*</span>
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          placeholder="Priya Sharma"
                          autoComplete="name"
                          aria-invalid={Boolean(errors.name)}
                          aria-required
                          aria-describedby={errors.name ? "booking-name-error" : undefined}
                          {...register("name")}
                          className={`w-full bg-white rounded-xl px-4 py-3 text-sm text-[#111d33] placeholder:text-[#6e6a5e]/50 focus:outline-none focus:ring-2 transition ${
                            errors.name
                              ? "border border-red-400 focus:border-red-500 focus:ring-red-500/15"
                              : "border border-[rgba(31,60,104,0.15)] focus:border-[#1f3c68] focus:ring-[#1f3c68]/10"
                          }`}
                        />
                        {errors.name && (
                          <p id="booking-name-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="booking-phone" className="text-[10px] font-bold uppercase tracking-wider text-[#6e6a5e] block mb-1.5">
                          Mobile Number<span className="text-red-500 ml-0.5" aria-hidden>*</span>
                        </label>
                        <div className="flex">
                          <span className="inline-flex items-center rounded-l-xl border border-r-0 border-[rgba(31,60,104,0.15)] bg-[#f4efe3] px-3 text-sm font-semibold text-[#1f3c68]">
                            +91
                          </span>
                          <input
                            id="booking-phone"
                            type="tel"
                            inputMode="numeric"
                            pattern="[6-9][0-9]{9}"
                            autoComplete="tel-national"
                            placeholder="9876543210"
                            maxLength={10}
                            aria-invalid={Boolean(errors.phone)}
                            aria-required
                            aria-describedby={errors.phone ? "booking-phone-error" : undefined}
                            {...register("phone")}
                            onChange={(e) => {
                              const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
                              setValue("phone", digits, { shouldValidate: digits.length === 10 || digits.length === 0, shouldDirty: true });
                            }}
                            className={`w-full rounded-r-xl bg-white px-4 py-3 text-sm text-[#111d33] placeholder:text-[#6e6a5e]/50 focus:outline-none focus:ring-2 transition ${
                              errors.phone
                                ? "border border-red-400 focus:border-red-500 focus:ring-red-500/15"
                                : "border border-[rgba(31,60,104,0.15)] focus:border-[#1f3c68] focus:ring-[#1f3c68]/10"
                            }`}
                          />
                        </div>
                        {errors.phone ? (
                          <p id="booking-phone-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                            {errors.phone.message}
                          </p>
                        ) : null}
                      </div>

                      {([
                        { label: "Email", key: "email" as const, type: "email", placeholder: "priya@gmail.com (optional)", required: false },
                        { label: "Preferred Date", key: "date" as const, type: "date", placeholder: "", required: false },
                      ]).map(f => {
                        const hasError = Boolean(errors[f.key]);
                        return (
                          <div key={f.key}>
                            <label htmlFor={`booking-${f.key}`} className="text-[10px] font-bold uppercase tracking-wider text-[#6e6a5e] block mb-1.5">
                              {f.label}
                            </label>
                            <input
                              id={`booking-${f.key}`}
                              type={f.type}
                              placeholder={f.placeholder}
                              autoComplete={f.key === "email" ? "email" : undefined}
                              aria-invalid={hasError}
                              aria-describedby={hasError ? `booking-${f.key}-error` : undefined}
                              {...register(f.key)}
                              className={`w-full bg-white rounded-xl px-4 py-3 text-sm text-[#111d33] placeholder:text-[#6e6a5e]/50 focus:outline-none focus:ring-2 transition ${
                                hasError
                                  ? "border border-red-400 focus:border-red-500 focus:ring-red-500/15"
                                  : "border border-[rgba(31,60,104,0.15)] focus:border-[#1f3c68] focus:ring-[#1f3c68]/10"
                              }`}
                            />
                            {hasError && (
                              <p id={`booking-${f.key}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                                {errors[f.key]?.message}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    <div>
                      <label htmlFor="booking-service" className="text-[10px] font-bold uppercase tracking-wider text-[#6e6a5e] block mb-1.5">Treatment Interest</label>
                      <select id="booking-service" {...register("service")}
                        className="w-full bg-white border border-[rgba(31,60,104,0.15)] rounded-xl px-4 py-3 text-sm text-[#111d33] focus:outline-none focus:border-[#1f3c68] focus:ring-2 focus:ring-[#1f3c68]/10 transition">
                        <option value="">Select a service...</option>
                        {TREATMENTS.map(t => <option key={t.id} value={t.title}>{t.title}</option>)}
                        <option value="General Checkup">General Checkup</option>
                        <option value="Other">Not sure yet</option>
                      </select>
                    </div>
                    {submitError && (
                      <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                        {submitError}
                      </p>
                    )}
                    <button type="submit" disabled={isSubmitting}
                      className="w-full bg-[#1f3c68] text-white font-bold py-4 rounded-xl hover:bg-[#152c50] transition-all hover:shadow-lg hover:shadow-[#1f3c68]/30 hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-60 disabled:pointer-events-none">
                      <Calendar size={16} /> {isSubmitting ? "Sending…" : "Send Appointment Request"}
                    </button>
                    <p className="text-center text-xs text-[#6e6a5e]">Or Call / WhatsApp directly — {PHONE_DISPLAY}</p>
                  </form>
                )}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ════ FOOTER ════ */}
      <footer className="bg-[#111d33] text-white">
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <img src={logoImg} alt="Yashvantè Sorriso logo"
                  className="w-10 h-10 rounded-full object-cover ring-1 ring-[#c6a15b]/50" />
                <span className="font-bold text-lg font-['Playfair_Display',serif]">Yashvantè <span className="text-[#c6a15b]">Sorriso</span></span>
              </div>
              <p className="text-sm text-white/50 leading-relaxed mb-5">
                Dr. Ishika Thakur · Annapurna Road, Indore. Gentle care, clear advice, and convenient evening appointments.
              </p>
              <div className="flex gap-3">
                <a href={CLINIC.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                  className="w-9 h-9 rounded-xl bg-white/8 hover:bg-white/15 flex items-center justify-center transition-colors">
                  <Instagram size={15} className="text-white/60" />
                </a>
                {[Twitter, Facebook].map((Icon, i) => (
                  <button key={i} aria-label="Social media" className="w-9 h-9 rounded-xl bg-white/8 hover:bg-white/15 flex items-center justify-center transition-colors">
                    <Icon size={15} className="text-white/60" />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Treatments</p>
              <ul className="space-y-2">
                {TREATMENTS.map(t => (
                  <li key={t.id}>
                    <Link to={`/treatments/${t.id}`} onClick={() => trackEvent("treatment_open", { treatment_id: t.id })} className="text-sm text-white/60 hover:text-white transition-colors text-left">{t.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Clinic</p>
              <ul className="space-y-2">
                {["About Dr. Ishika", "Clinic Photos", "Before & After", "Google Reviews", "Special Offer", "FAQ"].map(l => (
                  <li key={l}><a href="#" className="text-sm text-white/60 hover:text-white transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Contact</p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3"><MapPin size={14} className="text-[#1f3c68] mt-0.5 shrink-0" /><a href={CLINIC.mapsUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("directions_click", { source: "footer" })} className="text-sm text-white/60 hover:text-white">{CLINIC.addressLine1}<br />{CLINIC.addressLine2}<br />{CLINIC.addressLine3}<br />{CLINIC.city}</a></li>
                <li className="flex items-center gap-3"><Phone size={14} className="text-[#1f3c68] shrink-0" /><a href={`tel:${PHONE}`} className="text-sm text-white/60 hover:text-white">{PHONE_DISPLAY}</a></li>
                <li className="flex items-center gap-3"><Mail size={14} className="text-[#1f3c68] shrink-0" /><a href={`mailto:${CLINIC.email}`} className="text-sm text-white/60 hover:text-white">{CLINIC.email}</a></li>
                <li className="flex items-center gap-3"><Clock size={14} className="text-[#1f3c68] shrink-0" /><span className="text-sm text-white/60">{CLINIC.hoursShort}</span></li>
              </ul>
              <div className="mt-6 flex gap-2">
                <a href={`tel:${PHONE}`}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-[#1f3c68] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#152c50] transition-colors">
                  <Phone size={12} /> Call
                </a>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 bg-[#25D366] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#1ea855] transition-colors">
                  <MessageCircle size={12} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/30">© 2026 Yashvantè Sorriso Dental Studio. All rights reserved.</p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service", "Accessibility"].map(l => (
                <a key={l} href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/treatments/:slug" element={<TreatmentPage />} />
        <Route path="/smile-gallery" element={<SmileGalleryPage />} />
      </Routes>
    </>
  );
}
