import React, { useEffect, useRef, useState, useCallback } from "react";
import { Phone, Mail, MapPin, ArrowRight, Sparkles, Scissors, Gift, ImageOff } from "lucide-react";
import logo from "../assets/logo.jpg";
import heroStorefront from "../assets/hero-storefront.jpg";
import raymondHeroVideo from "../assets/raymond-hero.mp4";
import suitingbefore from "../assets/suiting-before.jpg";
import suitingafter from "../assets/suiting-after.png";
import shirtingbefore from "../assets/shirting-before.jpg";
import shirtingafter from "../assets/shirting-after.jpg";
import tailoringwide from "../assets/tailoring-wide.jpg";
import tailoringclose from "../assets/tailoring-close.jpg";
import combobefore from "../assets/combo-before.jpg";
import comboafter from "../assets/combo-after.jpg";

/* -------------------------------------------------------------------------
   ASSET MAP
------------------------------------------------------------------------- */
const ASSETS = {
  heroVideo: raymondHeroVideo,
  heroImage: heroStorefront,
  suitingBefore: suitingbefore,
  suitingAfter: suitingafter,
  shirtingBefore: shirtingbefore,
  shirtingAfter: shirtingafter,
  tailoringWide: tailoringwide,
  tailoringClose: tailoringclose,
  comboBefore: combobefore,
  comboAfter: comboafter,
};

const WHATSAPP_NUMBER = "919640503335";
const WHATSAPP_PREFILL = "Hi Raymond Narayanguda, I'd like to know more.";

/* -------------------------------------------------------------------------
   useScrollProgress — 0→1 float across a tall section's scroll range.
------------------------------------------------------------------------- */
function useScrollProgress(ref) {
  const [progress, setProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const total = rect.height - vh;
    const traveled = -rect.top;
    const p = total > 0 ? traveled / total : 0;
    setProgress(Math.min(1, Math.max(0, p)));
  }, [ref]);

  useEffect(() => {
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        handleScroll();
        raf = null;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [handleScroll]);

  return progress;
}

const clamp01 = (n) => Math.min(1, Math.max(0, n));
const beat = (p, a, b) => clamp01((p - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;

/* -------------------------------------------------------------------------
   PhotoLayer — a single image with graceful placeholder fallback.
------------------------------------------------------------------------- */
function PhotoLayer({ src, alt, style, label }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-dashed border-[#C6A15B]/30 rounded-2xl bg-[#241E18] text-center px-6"
        style={style}
      >
        <ImageOff size={22} className="text-[#6B6558]" />
        <span className="text-xs text-[#9B9284]" style={{ fontFamily: "Manrope, sans-serif" }}>
          Add <code className="text-[#C6A15B]">{src}</code>
          <br />
          {label}
        </span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="absolute inset-0 w-full h-full object-cover rounded-2xl"
      style={style}
    />
  );
}

/* Crossfades between two photos as a TRIGGERED, HELD swap. Once scroll
   progress crosses `threshold`, a `holdMs` timer starts; only if you stay
   past it for the full duration does it commit to the "after" photo — via
   a diagonal clip-path reveal (not a flat opacity blend) plus a gold light
   sweep, so the swap reads as a deliberate reveal rather than a fade. */
function PhotoCrossfade({
  before,
  beforeAlt,
  after,
  afterAlt,
  progress,
  threshold = 0,
  holdMs = 10,
  transitionMs = 90,
  beforeLabel,
  afterLabel,
}) {
  const [showAfter, setShowAfter] = useState(false);
  const desired = progress > threshold;

  useEffect(() => {
    const timer = setTimeout(() => setShowAfter(desired), holdMs);
    return () => clearTimeout(timer);
  }, [desired, holdMs]);

  return (
    <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-[#241E18] shadow-2xl shadow-black/40">
      {/* static base underneath */}
      <PhotoLayer src={before} alt={beforeAlt} label={beforeLabel} style={{ opacity: 1 }} />

      {/* after-photo grows in diagonally from the corner, over the base */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: showAfter
            ? "polygon(-10% -10%, 110% -10%, 110% 110%, -10% 110%)"
            : "polygon(-10% -10%, -8% -10%, -8% -8%, -10% -8%)",
          transition: `clip-path ${transitionMs}ms cubic-bezier(0.65,0,0.35,1)`,
        }}
      >
        <PhotoLayer
          src={after}
          alt={afterAlt}
          label={afterLabel}
          style={{
            opacity: 1,
            transform: `scale(${showAfter ? 1 : 1.08})`,
            transition: `transform ${transitionMs}ms cubic-bezier(0.65,0,0.35,1)`,
          }}
        />
      </div>

      {/* gold sweep — replays each time it flips, via the key */}
      <div
        key={showAfter ? "sweep-on" : "sweep-off"}
        className="absolute inset-y-0 w-1/3 pointer-events-none animate-sweep"
        style={{ background: "linear-gradient(90deg, transparent, rgba(198,161,91,0.55), transparent)" }}
      />

      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 pointer-events-none" />
      <div className="absolute bottom-4 left-4 right-4 h-[2px] bg-white/15 rounded-full overflow-hidden">
        <div
          className="h-full bg-[#C6A15B]"
          style={{ width: showAfter ? "100%" : "0%", transition: `width ${transitionMs}ms ease` }}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------
   Section shell: sticky photo column + scrolling copy column.
------------------------------------------------------------------------- */
function Section({ id, eyebrow, title, body, points, side = "left", renderPhoto }) {
  const ref = useRef(null);
  const progress = useScrollProgress(ref);

  const photoCol = (
    <div className="lg:sticky lg:top-20 flex items-center justify-center py-16 lg:py-0">
      <div className="w-full max-w-md">{renderPhoto(progress)}</div>
    </div>
  );

  const copyCol = (
    <div className="flex flex-col justify-center gap-6 py-24 lg:py-0 min-h-[60vh] lg:min-h-screen">
      <span className="text-xs tracking-wide uppercase text-[#C6A15B] font-medium" style={{ fontFamily: "Manrope, sans-serif" }}>
        {eyebrow}
      </span>
      <h2 className="text-4xl sm:text-5xl leading-[1.05] text-[#F3ECDE]" style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }}>
        {title}
      </h2>
      <p className="text-[#C9C2B4] text-lg leading-relaxed max-w-md" style={{ fontFamily: "Manrope, sans-serif" }}>
        {body}
      </p>
      <ul className="flex flex-col gap-3 mt-2">
        {points.map((pt, i) => (
          <li key={i} className="flex items-center gap-3 text-[#E7E1D3]" style={{ fontFamily: "Manrope, sans-serif" }}>
            <span className="h-1.5 w-1.5 rounded-full bg-[#C6A15B] flex-shrink-0" />
            <span>{pt}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <section id={id} ref={ref} className="relative min-h-[160vh]">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10 lg:gap-20">
        {side === "left" ? (
          <>
            {photoCol}
            {copyCol}
          </>
        ) : (
          <>
            {copyCol}
            {photoCol}
          </>
        )}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------
   Hero — video background (falls back to image) with scroll-linked
   Ken-Burns zoom and a fade-out as the visitor scrolls past.
------------------------------------------------------------------------- */
function Hero() {
  const ref = useRef(null);
  const progress = useScrollProgress(ref);
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <section ref={ref} className="relative h-[130vh]">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0" style={{ transform: `scale(${lerp(1, 1.15, progress)})` }}>
          {!videoFailed ? (
            <video
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              onError={() => setVideoFailed(true)}
              poster={ASSETS.heroImage}
            >
              <source src={ASSETS.heroVideo} type="video/mp4" />
            </video>
          ) : (
            <PhotoLayer src={ASSETS.heroImage} alt="Raymond Narayanguda storefront" label="Hero storefront / model shot, 16:9 or taller" style={{}} />
          )}
        </div>
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(90deg, rgba(28,24,21,0.92) 0%, rgba(28,24,21,0.55) 45%, rgba(28,24,21,0.25) 100%)",
          }}
        />
        <div
          className="relative max-w-6xl mx-auto px-6 w-full"
          style={{ opacity: lerp(1, 0, beat(progress, 0.5, 1)), transform: `translateY(${lerp(0, -40, beat(progress, 0.5, 1))}px)` }}
        >
          <div className="max-w-xl">
            <span className="text-xs tracking-wide uppercase text-[#C6A15B]" style={{ fontFamily: "Manrope, sans-serif" }}>
              Raymond &middot; Narayanguda, Hyderabad-29
            </span>
            <h1 className="mt-5 text-6xl sm:text-7xl leading-[0.98] text-[#F3ECDE]" style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }}>
              The Complete Man
              <br />
              <span className="text-[#C6A15B]">is made, not bought.</span>
            </h1>
            <p className="mt-6 text-lg text-[#C9C2B4] max-w-md" style={{ fontFamily: "Manrope, sans-serif" }}>
              Fine suiting, fabric by the metre, and a tailor who remembers your shoulders. Walk in for a fitting, walk out complete.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#contact" className="inline-flex items-center gap-2 bg-[#C6A15B] text-[#1C1815] px-6 py-3 rounded-full font-medium hover:bg-[#d4b26e] transition-colors" style={{ fontFamily: "Manrope, sans-serif" }}>
                Book a fitting <ArrowRight size={16} />
              </a>
              <a href="#tailoring" className="text-[#E7E1D3] underline underline-offset-4 decoration-[#6B1220]" style={{ fontFamily: "Manrope, sans-serif" }}>
                See the craft
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------
   WhatsAppButton — fixed floating action button, bottom-right.
------------------------------------------------------------------------- */
function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_PREFILL)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] shadow-lg shadow-black/40 hover:scale-105 transition-transform"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40" />
      <svg viewBox="0 0 32 32" className="relative w-7 h-7 fill-white">
        <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.386.703 4.605 1.912 6.472L4 29l7.73-1.877A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3zm.001 21.818a9.78 9.78 0 0 1-4.98-1.362l-.357-.212-4.585 1.113 1.223-4.47-.232-.366A9.78 9.78 0 0 1 6.182 15c0-5.421 4.401-9.818 9.823-9.818 5.421 0 9.818 4.397 9.818 9.818 0 5.421-4.397 9.818-9.818 9.818zm5.396-7.353c-.295-.148-1.746-.862-2.017-.96-.271-.099-.469-.148-.666.148-.197.295-.764.96-.937 1.157-.173.197-.345.222-.64.074-.295-.148-1.246-.46-2.373-1.465-.877-.782-1.47-1.749-1.642-2.044-.173-.295-.018-.454.13-.601.134-.133.295-.345.443-.517.148-.173.197-.296.296-.493.099-.198.05-.37-.025-.518-.074-.148-.666-1.605-.913-2.198-.24-.578-.484-.5-.666-.51l-.567-.01c-.198 0-.518.074-.79.37-.271.295-1.037 1.014-1.037 2.472 0 1.458 1.062 2.867 1.21 3.064.148.198 2.09 3.192 5.065 4.475.708.306 1.26.489 1.69.626.71.226 1.355.194 1.866.118.569-.085 1.746-.714 1.993-1.404.247-.69.247-1.281.173-1.404-.074-.123-.271-.198-.567-.345z" />
      </svg>
    </a>
  );
}

/* -------------------------------------------------------------------------
   Root component
------------------------------------------------------------------------- */
export default function LandingPage() {
  return (
    <div className="bg-[#1C1815] min-h-screen overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Manrope:wght@400;500;600&display=swap');

        @keyframes sweep {
          0% { transform: translateX(-120%) skewX(-12deg); opacity: 0; }
          15% { opacity: 1; }
          100% { transform: translateX(320%) skewX(-12deg); opacity: 0; }
        }
        .animate-sweep { animation: sweep 900ms ease-out; }
      `}</style>

      <header className="fixed top-0 inset-x-0 z-30 backdrop-blur-md bg-[#1C1815]/80 border-b border-white/5">
        <div
          className="hidden sm:flex items-center justify-between max-w-6xl mx-auto px-6 h-8 text-xs text-[#C9C2B4] border-b border-white/5"
          style={{ fontFamily: "Manrope, sans-serif" }}
        >
          <div className="flex items-center gap-5">
            <a href="mailto:deccanfabrics@gmail.com" className="flex items-center gap-1.5 hover:text-[#C6A15B] transition-colors">
              <Mail size={12} /> deccanfabrics@gmail.com
            </a>
            <a href="tel:+919640503335" className="flex items-center gap-1.5 hover:text-[#C6A15B] transition-colors">
              <Phone size={12} /> +91 96405 03335
            </a>
          </div>
          <span>Open all days · 10:30am – 9pm</span>
        </div>
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Raymond Narayanguda Logo" className="h-10 w-auto" />
          </div>
          <div className="hidden sm:flex items-center gap-8 text-sm text-[#C9C2B4]" style={{ fontFamily: "Manrope, sans-serif" }}>
            <a href="#suiting" className="hover:text-[#C6A15B] transition-colors">Suiting</a>
            <a href="#shirting" className="hover:text-[#C6A15B] transition-colors">Shirting</a>
            <a href="#tailoring" className="hover:text-[#C6A15B] transition-colors">Tailoring</a>
            <a href="#combo" className="hover:text-[#C6A15B] transition-colors">Gifting</a>
          </div>
          <a href="#contact" className="text-sm bg-[#6B1220] text-[#F3ECDE] px-4 py-2 rounded-full hover:bg-[#7d1526] transition-colors" style={{ fontFamily: "Manrope, sans-serif" }}>
            Visit store
          </a>
        </nav>
      </header>

      <Hero />

      <Section
        id="suiting"
        side="left"
        eyebrow="01 — Suiting"
        title="Watch the jacket settle into place"
        body="Super 100s to Super 150s wool, hand-canvassed chest pieces, cut for Hyderabad's heat as much as its boardrooms. Scroll to watch it go on."
        points={["120+ suiting fabrics in-store", "Hand-padded lapels, no fusing", "3-fitting bespoke process"]}
        renderPhoto={(progress) => (
          <PhotoCrossfade
            progress={progress}
            before={ASSETS.suitingBefore}
            beforeAlt="Model before jacket"
            beforeLabel="Model in shirt, no jacket — 4:5 portrait"
            after={ASSETS.suitingAfter}
            afterAlt="Model wearing suit jacket"
            afterLabel="Same model, jacket on — matched pose"
          />
        )}
      />

      <Section
        id="shirting"
        side="right"
        eyebrow="02 — Shirting"
        title="Every cuff, rolled with intent"
        body="Egyptian and Giza cottons, cut slim through the body and generous at the shoulder. The kind of shirt that still looks pressed at 6pm."
        points={["Single-needle stitching", "Mother-of-pearl buttons", "Monogramming available"]}
        renderPhoto={(progress) => (
          <PhotoCrossfade
            progress={progress}
            before={ASSETS.shirtingBefore}
            beforeAlt="Folded shirt, sleeves down"
            beforeLabel="Shirt detail, sleeves down — 4:5"
            after={ASSETS.shirtingAfter}
            afterAlt="Model with sleeves rolled"
            afterLabel="Same shirt, sleeves rolled — matched pose"
          />
        )}
      />

      <Section
        id="tailoring"
        side="left"
        eyebrow="03 — Tailoring"
        title="Measured by hand, cut by memory"
        body="Our master tailors take 28 points of measurement — not a size chart. Your pattern is kept on file, so the next visit starts where this one ends."
        points={["28-point measurement", "In-house alteration unit", "48-hour express tailoring"]}
        renderPhoto={(progress) => (
          <PhotoCrossfade
            progress={progress}
            before={ASSETS.tailoringWide}
            beforeAlt="Tailor and client, wide shot"
            beforeLabel="Wide shot: tailor + client — 4:5"
            after={ASSETS.tailoringClose}
            afterAlt="Close-up of measuring tape"
            afterLabel="Close-up: tape on shoulder/chest — 4:5"
          />
        )}
      />

      <Section
        id="combo"
        side="right"
        eyebrow="04 — Combo packs & gifting"
        title="Wrapped for someone who dresses well"
        body="Suit-shirt-tie combos, boxed and ribboned in-store. A festival gift, a wedding favour, or simply an excuse to spoil someone."
        points={["Complimentary gift wrapping", "Corporate bulk gifting", "Festive combo pricing"]}
        renderPhoto={(progress) => (
          <PhotoCrossfade
            progress={progress}
            before={ASSETS.comboBefore}
            beforeAlt="Person holding wrapped gift box"
            beforeLabel="Person holding wrapped box alone — 4:5"
            after={ASSETS.comboAfter}
            afterAlt="Person gifting box to another"
            afterLabel="Handing box to someone — matched setting"
          />
        )}
      />

      <section className="py-28 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 grid sm:grid-cols-3 gap-10">
          {[
            { icon: Scissors, label: "Since 1925", desc: "A century of Indian tailoring, one showroom in Narayanguda." },
            { icon: Sparkles, label: "500+ fabrics", desc: "Suiting, shirting and blazer fabric, stocked and ready to cut." },
            { icon: Gift, label: "Same-week gifting", desc: "Combo boxes wrapped and ready within the week you order." },
          ].map(({ icon: Icon, label, desc }, i) => (
            <div key={i} className="flex flex-col gap-3">
              <Icon size={22} className="text-[#C6A15B]" />
              <div className="text-[#F3ECDE] text-lg" style={{ fontFamily: "'Fraunces', serif" }}>{label}</div>
              <p className="text-[#9B9284] text-sm leading-relaxed" style={{ fontFamily: "Manrope, sans-serif" }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="py-28 bg-[#171310] border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <h3 className="text-4xl sm:text-5xl text-[#F3ECDE] leading-tight" style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }}>
              Come in for a fitting.
              <br />
              <span className="text-[#C6A15B]">Leave complete.</span>
            </h3>
            <p className="mt-5 text-[#C9C2B4] max-w-md" style={{ fontFamily: "Manrope, sans-serif" }}>
              Walk-ins welcome, or reserve a slot with a tailor ahead of a wedding or festive season.
            </p>
            <a href="#contact" className="mt-8 inline-flex items-center gap-2 bg-[#C6A15B] text-[#1C1815] px-6 py-3 rounded-full font-medium hover:bg-[#d4b26e] transition-colors" style={{ fontFamily: "Manrope, sans-serif" }}>
              Reserve a fitting <ArrowRight size={16} />
            </a>
          </div>
          <div className="flex flex-col gap-5 text-[#E7E1D3]" style={{ fontFamily: "Manrope, sans-serif" }}>
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-[#C6A15B] mt-1 flex-shrink-0" />
              <span>Raymond, Narayanguda Main Road, Hyderabad, Telangana</span>
            </div>
            <div className="flex items-start gap-3">
              <Phone size={18} className="text-[#C6A15B] mt-1 flex-shrink-0" />
              <span>+91 96405 03335 &nbsp;·&nbsp; Open on ALL Days - 10:30am – 9pm</span>
            </div>
            <div className="flex items-start gap-3">
              <Mail size={18} className="text-[#C6A15B] mt-1 flex-shrink-0" />
              <span>deccanfabrics@gmail.com</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-10 text-center text-xs text-[#6B6558]" style={{ fontFamily: "Manrope, sans-serif" }}>
        © {new Date().getFullYear()} Raymond Narayanguda. Crafted with Apex Deccan Digital.
      </footer>

      <WhatsAppButton />
    </div>
  );
}
