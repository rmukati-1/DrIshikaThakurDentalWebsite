import {
  WhiteningIcon, ImplantIcon, AlignerIcon, VeneerIcon, GumIcon, FamilyIcon,
  ExtractionIcon, RctIcon, BridgeIcon, OrthoIcon,
} from "./components/TreatmentIcons";

export interface Treatment {
  id: string;
  icon: React.ElementType;
  title: string;
  tagline: string;
  heroImage: string;
  desc: string;
  longDesc: string;
  price: string;
  priceNote: string;
  duration: string;
  sessions: string;
  recovery: string;
  color: string;
  accent: string;
  textAccent: string;
  steps: { title: string; desc: string; image?: string }[];
  benefits: string[];
  ideal: string[];
  aftercare: string[];
  faq: { q: string; a: string }[];
}

/* 3D-art step illustrations in the brand's navy + gold + ivory palette.
   Assigned per step so the visual always matches the description. */
import caseScalingBefore from "../assets/cases/scaling-before.jpg";
import caseScalingAfter from "../assets/cases/scaling-after.jpg";
import caseScaling2Before from "../assets/cases/scaling2-before.jpg";
import caseScaling2After from "../assets/cases/scaling2-after.jpg";
import caseSmileBefore from "../assets/cases/smile-before.jpg";
import caseSmileAfter from "../assets/cases/smile-after.jpg";
import caseDentureBefore from "../assets/cases/denture-before.jpg";
import caseDentureAfter from "../assets/cases/denture-after.jpg";
import caseDenture2Before from "../assets/cases/denture2-before.jpg";
import caseDenture2After from "../assets/cases/denture2-after.jpg";
import caseWhiteningBefore from "../assets/cases/whitening-before.jpg";
import caseWhiteningAfter from "../assets/cases/whitening-after.jpg";
import caseWhiteningTestimonialVideo from "../assets/cases/whitening-testimonial.mp4";
import caseWhiteningVideoThumb from "../assets/cases/whitening-video-thumb.jpg";
import case1TestimonialVideo from "../assets/cases/case1-testimonial-v2.mp4";
import case1VideoThumb from "../assets/cases/case1-video-thumb.jpg";
import case2TestimonialVideo from "../assets/cases/case2-testimonial.mp4";
import case2VideoThumb from "../assets/cases/case2-video-thumb.jpg";
import caseScalingTestimonialVideo from "../assets/cases/scaling-testimonial.mp4";
import caseScalingVideoThumb from "../assets/cases/scaling-video-thumb.jpg";
import artConsult from "../assets/art/step-consult.jpg";
import artXray from "../assets/art/step-xray.jpg";
import artXrayPano from "../assets/art/step-xraypano.jpg";
import artScan3d from "../assets/art/step-scan3d.jpg";
import artExam from "../assets/art/step-exam.jpg";
import artSurgery from "../assets/art/step-surgery.jpg";
import artClinic from "../assets/art/step-clinic.jpg";
import artGentle from "../assets/art/step-gentle.jpg";
import artHomecare from "../assets/art/step-homecare.jpg";
import artSmile from "../assets/art/step-smile.jpg";
import artWhitening from "../assets/art/step-whitening.jpg";
import artCrown from "../assets/art/step-crown.jpg";
import artAligner from "../assets/art/step-aligner.jpg";
import artLaser from "../assets/art/step-laser.jpg";
import artVeneer from "../assets/art/step-veneer.jpg";
import artBraces from "../assets/art/step-braces.jpg";
import artAbutment from "../assets/art/step-abutment.jpg";
import artSeal from "../assets/art/step-seal.jpg";
import artPrep from "../assets/art/step-prep.jpg";
import artGumguard from "../assets/art/step-gumguard.jpg";
import artSocket from "../assets/art/step-socket.jpg";
import artScaling from "../assets/art/step-scaling.jpg";
import artLight from "../assets/art/step-light.jpg";
import artHealing from "../assets/art/step-healing.jpg";
import heroExtraction from "../assets/art/hero-extraction.jpg";
import heroRct from "../assets/art/hero-rct.jpg";
import heroBridges from "../assets/art/hero-bridges.jpg";

const IMG = {
  consult: artConsult,   // tooth + checklist — consultation & planning
  xray: artXray,         // single tooth X-ray panel
  xrayPano: artXrayPano, // panoramic jaw X-ray screen
  scan3d: artScan3d,     // intraoral scanner over a tooth
  exam: artExam,         // magnifying glass check with tick
  surgery: artSurgery,   // tooth + implant post — implant placement
  clinic: artClinic,     // clinic / lab building — crafting & fabrication
  gentle: artGentle,     // comforted tooth + anaesthesia — numbing
  homecare: artHomecare, // brush, paste, rinse — aftercare at home
  smile: artSmile,       // sparkling tooth on podium — final result
  whitening: artWhitening, // gel applied on tooth — whitening
  crown: artCrown,       // ceramic crown lowered onto prepared tooth
  aligner: artAligner,   // clear tray fitting over teeth
  laser: artLaser,       // laser pen shaping gum line
  veneer: artVeneer,     // thin shell bonding to front tooth
  braces: artBraces,     // brackets and wire on teeth
  abutment: artAbutment, // connector fitted onto implant post
  seal: artSeal,         // canals filled and sealed
  prep: artPrep,         // tooth shaped / enamel trimmed
  gumguard: artGumguard, // protective barrier on gums
  socket: artSocket,     // empty socket with gauze after extraction
  scaling: artScaling,   // scaler cleaning plaque from tooth
  light: artLight,       // whitening light lamp on tooth
  healing: artHealing,   // implant bonding with bone
  extraction: heroExtraction, // forceps lifting a tooth
  rctFile: heroRct,      // file cleaning glowing root canals
  bridge: heroBridges,   // 3-unit bridge lowered into gap
};

/* Fallback rotation if a step has no image of its own. */
export const PROCESS_STEP_IMAGES = [IMG.consult, IMG.xray, IMG.exam, IMG.scaling, IMG.smile];

/* ── Google Business Profile: Dr Ishika Thakur, Indore ── */
export const CLINIC = {
  brand: "Yashvantè Sorriso",
  doctor: "Dr. Ishika Thakur",
  doctorTitle: "BDS • General & Cosmetic Dentist",
  siteUrl: "https://drishikathakur.in",
  phone: "+919232709987",
  phoneDisplay: "+91 92327 09987",
  email: "ishikathakur428@gmail.com",
  addressLine1: "10, Annapurna Rd",
  addressLine2: "Near Jawa showroom",
  addressLine3: "Model Town Colony, Revenue Colony, Sachidanand Nagar",
  city: "Indore, Madhya Pradesh 452009",
  addressFull:
    "10, Annapurna Rd, near Jawa showroom, Model Town Colony, Revenue Colony, Sachidanand Nagar, Indore, Madhya Pradesh 452009",
  mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    "Dr Ishika Thakur, 10 Annapurna Rd, near Jawa showroom, Model Town Colony, Revenue Colony, Sachidanand Nagar, Indore, Madhya Pradesh 452009",
  )}`,
  hoursShort: "Mon–Sat 4:30 pm – 9:00 pm · Sun by appointment",
  hoursDetail: "Monday to Saturday · 4:30 pm – 9:00 pm · Sunday by appointment",
  rating: "4.9",
  reviewCount: 66,
  googleReviewsUrl:
    "https://www.google.com/search?q=dr+ishika+thakur&hl=en&gl=in#lrd=0x3962fd8c4f17c751:0xcb7eb992574fed3b,1",
  instagram: "https://www.instagram.com/happyrootsdentistry_by_y.i_/",
  waMessage:
    "Hello! I would like to book a dental appointment with Dr Ishika Thakur, Indore. Please contact me shortly.",
};

export const WHATSAPP = `https://wa.me/${CLINIC.phone.replace("+", "")}?text=${encodeURIComponent(CLINIC.waMessage)}`;

export const TREATMENTS: Treatment[] = [
  {
    id: "whitening",
    icon: WhiteningIcon,
    title: "Teeth Whitening",
    tagline: "Remove tea, coffee and other stains for a brighter smile.",
    heroImage: IMG.whitening,
    desc: "Professional in-clinic whitening that gently lifts yellow stains. Most people notice a clear difference in one visit.",
    longDesc:
      "Tea, coffee and everyday stains are common in Indore. We use a safe clinic bleaching gel and special light to soften stains inside the enamel. Results are stronger than home whitening strips, and you can go home the same day. We protect your gums throughout so the treatment stays gentle and controlled.",
    price: "From ₹",
    priceNote: "Exact cost shared after checkup",
    duration: "60–90 min",
    sessions: "1 visit",
    recovery: "No downtime",
    color: "from-blue-50 via-indigo-50 to-sky-50",
    accent: "#1f3c68",
    textAccent: "text-[#1f3c68]",
    steps: [
      { title: "Shade check", desc: "We note your current tooth colour so the result is easy to compare.", image: IMG.exam },
      { title: "Gum protection", desc: "A protective layer keeps the gel on the teeth only.", image: IMG.gumguard },
      { title: "Whitening gel", desc: "Clinic-grade gel is applied carefully on the teeth.", image: IMG.whitening },
      { title: "Light activation", desc: "A special light activates the gel to break down stains.", image: IMG.light },
      { title: "Aftercare tips", desc: "We explain what to avoid for 1–2 days (dark tea, coffee, pan, cola).", image: IMG.homecare },
    ],
    benefits: [
      "Brighter smile in a single visit",
      "Safe, controlled clinic procedure",
      "Helpful for tea and coffee stains",
      "Same-day results",
      "Clear home-care guidance after treatment",
    ],
    ideal: ["Yellow or stained teeth", "Before a wedding or function", "Tea and coffee drinkers", "Anyone who wants more confidence in photos"],
    aftercare: [
      "Avoid tea, coffee, cola and dark foods for 48 hours",
      "Mild sensitivity is normal — it settles within a day",
      "Use the recommended toothpaste for sensitive teeth if advised",
      "Regular cleaning every 6 months keeps the shine longer",
    ],
    faq: [
      { q: "Will it hurt?", a: "Mild sensitivity can happen and usually settles within 24 hours. We also use a gel that helps reduce sensitivity." },
      { q: "How long do results last?", a: "It depends on habits — often several months. Regular cleaning and care help results last longer." },
      { q: "What should I eat afterwards?", a: "For the first 48 hours, avoid dark-coloured foods and drinks such as tea, coffee, cola and pan." },
    ],
  },
  {
    id: "implants",
    icon: ImplantIcon,
    title: "Dental Implants",
    tagline: "A lasting replacement for a broken or missing tooth.",
    heroImage: IMG.surgery,
    desc: "A titanium post is placed in the jawbone and topped with a natural-looking crown. Nearby healthy teeth do not need to be cut, unlike a bridge.",
    longDesc:
      "If a tooth is broken or missing, an implant is one of the strongest long-term options. A medical-grade titanium post is placed in the bone and joins with it over time. A custom crown is then fixed on top — it looks and feels like your own tooth for chewing. You do not remove it like a denture, and neighbouring healthy teeth stay untouched.",
    price: "From ₹",
    priceNote: "Exact plan after X-ray / scan",
    duration: "60–90 min (placement)",
    sessions: "2–3 visits",
    recovery: "3–5 days soft food",
    color: "from-violet-50 via-purple-50 to-indigo-50",
    accent: "#7c3aed",
    textAccent: "text-[#7c3aed]",
    steps: [
      { title: "Check-up & X-ray", desc: "We check bone strength and nerve position.", image: IMG.xray },
      { title: "Implant placement", desc: "Under local anaesthesia, the titanium post is carefully placed.", image: IMG.surgery },
      { title: "Healing period", desc: "Over a few months the implant joins with the bone (osseointegration).", image: IMG.healing },
      { title: "Abutment fitting", desc: "A small connector is fitted to hold the crown.", image: IMG.abutment },
      { title: "Final crown", desc: "Your matching ceramic crown is fixed and the smile is complete.", image: IMG.crown },
    ],
    benefits: [
      "Long-term, stable solution",
      "Neighbouring teeth stay intact",
      "Comfortable chewing",
      "Natural look",
      "More stable than a removable denture",
    ],
    ideal: ["One or more missing teeth", "Prefer not to get a bridge", "Want a lasting fixed option", "Unhappy with dentures"],
    aftercare: [
      "Mild swelling for 2–3 days is normal — use ice as advised",
      "Stick to soft foods for the first few days",
      "Take prescribed medicines on time",
      "Keep the area clean with gentle rinsing",
      "Attend follow-up visits so healing stays on track",
    ],
    faq: [
      { q: "Can everyone get an implant?", a: "Most adults can. Bone density is checked with an X-ray. Controlled sugar levels and quitting smoking help healing." },
      { q: "Is the procedure painful?", a: "It is done under local anaesthesia. You may feel pressure, not sharp pain. Mild discomfort later is managed with regular painkillers." },
      { q: "How long is the full process?", a: "Usually 3–6 months including healing. Temporary tooth options are available so your smile does not look empty." },
    ],
  },
  {
    id: "aligners",
    icon: AlignerIcon,
    title: "Invisible Aligners",
    tagline: "Straighten crooked teeth without metal braces showing.",
    heroImage: IMG.aligner,
    desc: "Clear trays that gently move teeth into place. You can remove them while eating.",
    longDesc:
      "Clear aligners are almost invisible — comfortable for office, college or functions. Each tray moves the teeth a little. You can remove them for eating, brushing and flossing, so food restrictions are fewer. Progress is checked at regular visits. Many people in Indore choose this for mild crowding, gaps and bite issues.",
    price: "From ₹",
    priceNote: "Cost depends on case complexity",
    duration: "30 min check-ins",
    sessions: "Every 6–8 weeks",
    recovery: "No downtime",
    color: "from-sky-50 via-cyan-50 to-teal-50",
    accent: "#0891b2",
    textAccent: "text-[#0891b2]",
    steps: [
      { title: "3D scan / impression", desc: "A digital map of your teeth is created.", image: IMG.scan3d },
      { title: "Smile plan", desc: "We show an approximate preview of your smile after treatment.", image: IMG.consult },
      { title: "Custom trays", desc: "A series of clear trays is made for you.", image: IMG.aligner },
      { title: "Daily wear", desc: "Wear each tray 20–22 hours a day; change every 7–10 days.", image: IMG.aligner },
      { title: "Retainers", desc: "After treatment, retainers help keep the result stable.", image: IMG.smile },
    ],
    benefits: [
      "Almost invisible",
      "Removable for meals",
      "Fewer emergency visits than braces",
      "Comfortable plastic trays",
      "Suitable for work and college",
    ],
    ideal: ["Crowded teeth", "Gaps between teeth", "Mild bite problems", "Prefer not to show metal braces"],
    aftercare: [
      "Wear trays 20–22 hours a day for best results",
      "Remove trays while eating and for hot drinks",
      "Clean trays daily with a soft brush and cool water",
      "Wear retainers after treatment to hold the result",
    ],
    faq: [
      { q: "How many months will it take?", a: "It depends on the case — simple cases 4–6 months, complex ones up to 12–18. You get a clear timeline after checkup." },
      { q: "Does it hurt?", a: "New trays can feel tight for 1–2 days. That is normal and settles quickly." },
      { q: "What if I lose a tray?", a: "Tell us right away. Sometimes we move you to the next tray; sometimes a replacement is ordered." },
    ],
  },
  {
    id: "veneers",
    icon: VeneerIcon,
    title: "Porcelain Veneers",
    tagline: "Improve shape, colour and small gaps in a few visits.",
    heroImage: IMG.veneer,
    desc: "A thin ceramic shell is bonded to the front of the tooth. Colour, chips and gaps can all improve.",
    longDesc:
      "Veneers suit people who need more than whitening alone — chips, uneven shape, dark stains or small gaps. A thin porcelain shell is carefully bonded to the tooth. It has a natural enamel-like shine and resists stains. Many patients in Indore choose this before a wedding or important event. We show a smile design first, then begin treatment.",
    price: "From ₹ per tooth",
    priceNote: "Planned per tooth after a smile design",
    duration: "2 hours / visit",
    sessions: "2 visits",
    recovery: "No downtime",
    color: "from-amber-50 via-yellow-50 to-orange-50",
    accent: "#c6a15b",
    textAccent: "text-[#c6a15b]",
    steps: [
      { title: "Smile design", desc: "Photos or a mock-up show how the new smile can look.", image: IMG.consult },
      { title: "Minimal prep", desc: "A very thin layer of enamel is carefully prepared.", image: IMG.prep },
      { title: "Temporary veneers", desc: "Temps protect your smile while the finals are made.", image: IMG.veneer },
      { title: "Custom make", desc: "Veneers are crafted to match your shade and shape.", image: IMG.clinic },
      { title: "Bonding & polish", desc: "Permanently bonded and polished for a natural finish.", image: IMG.veneer },
    ],
    benefits: [
      "Changes both colour and shape",
      "Stain resistant",
      "Natural look",
      "Long lasting with good care",
      "More confidence in photos",
    ],
    ideal: ["Chips or cracks", "Dark stains", "Small gaps", "Uneven smile", "Wedding smile makeover"],
    aftercare: [
      "Avoid biting very hard things (ice, pen caps, nails)",
      "Brush and floss normally — veneers need clean gums too",
      "Use a night guard if you grind your teeth",
      "Visit for a polish and check every 6 months",
    ],
    faq: [
      { q: "Are veneers permanent?", a: "Tooth preparation is irreversible, so we plan carefully first. With good care, veneers often last 10–15+ years." },
      { q: "Will they look fake?", a: "Modern porcelain has natural translucency. Proper shade matching keeps them looking real." },
      { q: "Can I whiten them later?", a: "Porcelain does not respond to whitening — we choose the shade carefully at the start." },
    ],
  },
  {
    id: "gum",
    icon: GumIcon,
    title: "Gum Contouring",
    tagline: "Balance a gummy or uneven smile with laser care.",
    heroImage: IMG.laser,
    desc: "If too much gum shows or the gum line looks uneven, we gently reshape it with a soft-tissue laser.",
    longDesc:
      "Some people show more gum when they smile (gummy smile), or the left and right gum lines do not match. A soft-tissue laser carefully removes excess gum. There are usually no stitches, less bleeding, and most people return to normal activity the same day. It is often combined with whitening or veneers for a balanced smile.",
    price: "From ₹",
    priceNote: "Single arch or full smile plan",
    duration: "45–60 min",
    sessions: "1 visit",
    recovery: "1–2 days mild soreness",
    color: "from-rose-50 via-pink-50 to-red-50",
    accent: "#e11d48",
    textAccent: "text-[#e11d48]",
    steps: [
      { title: "Smile mapping", desc: "We plan the ideal gum line based on your face and tooth length.", image: IMG.consult },
      { title: "Numbing", desc: "Local anaesthesia keeps the procedure comfortable.", image: IMG.gentle },
      { title: "Laser contouring", desc: "A precise laser reshapes excess gum tissue.", image: IMG.laser },
      { title: "Symmetry check", desc: "We confirm both sides look even and natural.", image: IMG.exam },
      { title: "Aftercare", desc: "Rinse and soft-food tips help smooth healing.", image: IMG.homecare },
    ],
    benefits: [
      "More balanced tooth display",
      "Usually no stitches",
      "Less bleeding with laser",
      "Visible improvement the same day",
      "Can combine with veneers or whitening",
    ],
    ideal: ["Gummy smile", "Uneven gum line", "Teeth that look short", "Completing a smile makeover"],
    aftercare: [
      "Mild soreness for 1–2 days is normal",
      "Rinse gently with the recommended mouthwash",
      "Prefer soft, cool foods on day one",
      "Avoid spicy food until the gums settle",
    ],
    faq: [
      { q: "Does it hurt?", a: "It is done with anaesthesia. Mild soreness for 1–2 days is normal." },
      { q: "Will the gum grow back?", a: "Properly removed tissue generally does not grow back — results are lasting." },
      { q: "Can I combine it with veneers?", a: "Yes — often gum contouring first, then veneers after healing." },
    ],
  },
  {
    id: "extraction",
    icon: ExtractionIcon,
    title: "Tooth Extraction",
    tagline: "Gentle removal of a damaged, infected or wisdom tooth.",
    heroImage: heroExtraction,
    desc: "When a tooth cannot be saved, we remove it carefully under local anaesthesia — with clear aftercare so healing stays smooth.",
    longDesc:
      "Patients in Indore often come for wisdom teeth, badly broken teeth or infection that does not settle with medicine. We check with an X-ray first, numb the area properly, then remove the tooth with controlled technique. Most simple extractions are done in one visit. You get clear instructions for ice, soft food and medicines so swelling and discomfort stay manageable.",
    price: "From ₹",
    priceNote: "Exact cost after X-ray — simple vs surgical",
    duration: "20–45 min",
    sessions: "1 visit (follow-up if needed)",
    recovery: "3–5 days soft food",
    color: "from-slate-50 via-blue-50 to-indigo-50",
    accent: "#475569",
    textAccent: "text-[#475569]",
    steps: [
      { title: "X-ray & plan", desc: "We check roots, bone and nearby nerves before starting.", image: IMG.xrayPano },
      { title: "Local anaesthesia", desc: "The area is fully numbed — you should feel pressure, not sharp pain.", image: IMG.gentle },
      { title: "Gentle extraction", desc: "The tooth is loosened and removed with controlled technique.", image: IMG.extraction },
      { title: "Socket care", desc: "Bleeding is controlled; stitches only if the case needs them.", image: IMG.socket },
      { title: "Aftercare kit", desc: "Ice, soft-food diet and medicine guidance for the next few days.", image: IMG.homecare },
    ],
    benefits: [
      "Comfort-first, numbed procedure",
      "Clear plan before starting",
      "Same-day relief for many cases",
      "Written aftercare so healing is smooth",
      "Replacement options explained (implant / bridge)",
    ],
    ideal: ["Wisdom tooth pain", "Broken tooth beyond repair", "Severe infection", "Loose / mobile tooth"],
    aftercare: [
      "Bite gently on the gauze for 30–45 minutes",
      "No rinsing, spitting or straws for 24 hours",
      "Soft, cool foods for the first day",
      "Use ice packs from outside to reduce swelling",
      "Take medicines exactly as prescribed",
    ],
    faq: [
      { q: "Will extraction hurt?", a: "With proper anaesthesia you should not feel sharp pain — only pressure. Mild soreness later is normal and managed with medicines." },
      { q: "When can I eat after?", a: "Soft, cool foods the same day. Avoid hot, spicy food and using a straw for 24 hours." },
      { q: "What if I need a replacement tooth?", a: "We discuss implant, bridge or other options once the site has healed." },
    ],
  },
  {
    id: "rct",
    icon: RctIcon,
    title: "Root Canal Treatment (RCT)",
    tagline: "Save an infected tooth and stop the pain — without removing it.",
    heroImage: heroRct,
    desc: "Infected pulp inside the tooth is cleaned, disinfected and sealed. A crown is often placed for long-term strength.",
    longDesc:
      "Toothache that wakes you at night, swelling, or pain on biting often means the nerve inside is infected. RCT cleans the canals, removes the infection and seals the tooth so you can keep it. Every step is explained before we begin. Local anaesthesia keeps the visit comfortable, and a crown afterwards protects the tooth while chewing.",
    price: "From ₹",
    priceNote: "Crown cost quoted separately after RCT",
    duration: "45–90 min / visit",
    sessions: "1–2 visits typically",
    recovery: "1–2 days mild tenderness",
    color: "from-orange-50 via-amber-50 to-yellow-50",
    accent: "#d97706",
    textAccent: "text-[#d97706]",
    steps: [
      { title: "Diagnosis & X-ray", desc: "We confirm infection depth and plan the canals.", image: IMG.xray },
      { title: "Anaesthesia", desc: "The tooth is numbed so cleaning stays comfortable.", image: IMG.gentle },
      { title: "Clean & shape", desc: "Infected pulp is removed; canals are shaped and disinfected.", image: IMG.rctFile },
      { title: "Seal the canals", desc: "A biocompatible filling seals the inside of the tooth.", image: IMG.seal },
      { title: "Crown protection", desc: "A crown is planned so the tooth stays strong for chewing.", image: IMG.crown },
    ],
    benefits: [
      "Stops toothache and saves the tooth",
      "Avoids extraction in most cases",
      "Comfortable under local anaesthesia",
      "Natural look once the crown is placed",
      "Faster return to normal chewing",
    ],
    ideal: ["Severe toothache", "Swelling or abscess", "Deep cavity reaching the nerve", "Broken tooth with pulp exposure"],
    aftercare: [
      "Avoid chewing on the treated side until the crown is placed",
      "Mild tenderness for 1–2 days is normal",
      "Complete the full course of prescribed medicines",
      "Get the crown placed on time — it protects the tooth",
    ],
    faq: [
      { q: "Is RCT very painful?", a: "Modern RCT is done under anaesthesia. Most people say it feels similar to a filling — the pain of infection is what hurts more." },
      { q: "Do I always need a crown?", a: "Back teeth usually do, because chewing force is high. We advise based on which tooth was treated." },
      { q: "How many visits?", a: "Many cases finish in 1–2 visits. Complex canals may need an extra appointment." },
    ],
  },
  {
    id: "bridges",
    icon: BridgeIcon,
    title: "Dental Bridges",
    tagline: "A fixed replacement that fills the gap of a missing tooth.",
    heroImage: heroBridges,
    desc: "A custom bridge uses neighbouring teeth as support and restores chewing and smile appearance — without a removable denture.",
    longDesc:
      "If one or more teeth are missing, a bridge joins the gap with a fixed ceramic or metal-ceramic unit. Neighbouring teeth (abutments) are prepared to hold the bridge. It stays in place — you do not take it out at night like a denture. For many Indore patients who prefer a faster fixed option than an implant, a bridge is a practical choice. We match shade carefully so it blends with your smile.",
    price: "From ₹",
    priceNote: "Depends on material and number of units",
    duration: "60–90 min / visit",
    sessions: "2–3 visits",
    recovery: "Minimal — soft food for a day",
    color: "from-teal-50 via-cyan-50 to-sky-50",
    accent: "#0d9488",
    textAccent: "text-[#0d9488]",
    steps: [
      { title: "Check-up & plan", desc: "We check the supporting teeth and bite with an X-ray.", image: IMG.xray },
      { title: "Tooth preparation", desc: "Abutment teeth are shaped carefully under anaesthesia.", image: IMG.prep },
      { title: "Impression / scan", desc: "An exact copy is taken so the lab can craft the bridge.", image: IMG.scan3d },
      { title: "Temporary bridge", desc: "A temp protects your smile while the final is made.", image: IMG.bridge },
      { title: "Final cementation", desc: "The permanent bridge is fitted, adjusted and cemented.", image: IMG.bridge },
    ],
    benefits: [
      "Fixed — not removable like a denture",
      "Restores chewing and speech",
      "Natural-looking shade match",
      "Often faster than implant timelines",
      "Prevents neighbouring teeth from drifting",
    ],
    ideal: ["One or more missing teeth", "Prefer a fixed option soon", "Healthy neighbouring teeth available", "Not ready for an implant yet"],
    aftercare: [
      "Soft food for a day while the cement sets fully",
      "Clean under the bridge daily with floss threaders or a water flosser",
      "Avoid very sticky foods (chikki, caramel) on the bridge",
      "Regular checkups keep the supporting teeth healthy",
    ],
    faq: [
      { q: "Bridge vs implant — which is better?", a: "Implants do not need neighbouring teeth cut. Bridges can be quicker and suit some bone or budget situations. We explain both after checkup." },
      { q: "How long does a bridge last?", a: "With good cleaning and checkups, many bridges last 8–15 years. Flossing under the pontic is important." },
      { q: "Will it look natural?", a: "Modern ceramics match tooth colour well. We choose shade carefully before the final is made." },
    ],
  },
  {
    id: "ortho",
    icon: OrthoIcon,
    title: "Orthodontic Treatment",
    tagline: "Straighten crowded or protruding teeth with braces or clear options.",
    heroImage: IMG.braces,
    desc: "Metal or ceramic braces (and clear aligners when suitable) gently move teeth into a healthier, more confident bite.",
    longDesc:
      "Crooked, crowded or protruding teeth are not only about looks — they can make cleaning harder and affect bite. Orthodontic treatment uses braces or clear aligners to move teeth step by step. We assess age, bite and lifestyle first, then suggest metal braces, ceramic braces or invisible aligners. Regular check visits keep progress on track. After treatment, retainers help hold the new smile.",
    price: "From ₹",
    priceNote: "Plan depends on braces type and case complexity",
    duration: "20–40 min check visits",
    sessions: "Every 4–6 weeks",
    recovery: "Mild sore days after adjustments",
    color: "from-indigo-50 via-violet-50 to-purple-50",
    accent: "#4f46e5",
    textAccent: "text-[#4f46e5]",
    steps: [
      { title: "Ortho consultation", desc: "Photos, bite check and X-rays map the problem clearly.", image: IMG.xrayPano },
      { title: "Treatment choice", desc: "Metal braces, ceramic braces or clear aligners — based on your case.", image: IMG.consult },
      { title: "Bonding / start", desc: "Brackets are placed (or first aligner trays are delivered).", image: IMG.braces },
      { title: "Monthly progress", desc: "Wires or trays are adjusted so teeth keep moving safely.", image: IMG.braces },
      { title: "Retainers", desc: "After alignment, retainers protect the result long term.", image: IMG.aligner },
    ],
    benefits: [
      "Straighter, more confident smile",
      "Easier cleaning once crowding reduces",
      "Better bite and chewing balance",
      "Options for teens and adults",
      "Clear aligners available for suitable cases",
    ],
    ideal: ["Crowded teeth", "Protruding front teeth", "Gaps or open bite", "Teens and adults wanting alignment"],
    aftercare: [
      "Soft food for 2–3 days after each adjustment",
      "Brush after every meal — food hides around brackets",
      "Avoid hard and sticky foods that break brackets",
      "Wear retainers as advised once braces come off",
    ],
    faq: [
      { q: "How long does ortho take?", a: "Often 12–24 months. Mild cases finish sooner; complex bites take longer. You get a clear estimate after checkup." },
      { q: "Do braces hurt?", a: "The first few days after placement or wire change can feel sore. Soft food and pain relief usually settle it." },
      { q: "Can adults get braces?", a: "Yes. Many adults straighten teeth with braces or clear aligners — age is rarely a barrier if gums and bone are healthy." },
    ],
  },
  {
    id: "family",
    icon: FamilyIcon,
    title: "General & Family Dentistry",
    tagline: "Pain relief, cleaning, fillings and checkups for the whole family.",
    heroImage: IMG.consult,
    desc: "Regular cleaning, cavity fillings and check-ups — for kids to elders.",
    longDesc:
      "We begin with a proper checkup and, when needed, an X-ray so you understand the problem clearly before treatment starts. Scaling and polishing help reduce buildup, stains, and bad breath, while early cavities can often be treated with a simple filling. If you have pain or sensitivity, we first find the cause and then recommend the most suitable treatment. The clinic is clean, welcoming, and designed to make every visit feel comfortable.",
    price: "From checkup",
    priceNote: "Clear estimate shared after your check-up",
    duration: "30–60 min",
    sessions: "Cleaning every 6 months recommended",
    recovery: "Usually none",
    color: "from-emerald-50 via-teal-50 to-green-50",
    accent: "#059669",
    textAccent: "text-[#059669]",
    steps: [
      { title: "Consultation", desc: "We listen to your concern — pain, stains, gaps or dental fear.", image: IMG.consult },
      { title: "Examination", desc: "Full mouth check plus digital X-ray when needed.", image: IMG.exam },
      { title: "Cleaning / treatment", desc: "Scaling, filling or the planned procedure same day or next visit.", image: IMG.scaling },
      { title: "Home care advice", desc: "Simple tips for brushing, diet and follow-up.", image: IMG.homecare },
      { title: "Recall", desc: "We suggest your next cleaning or review date.", image: IMG.smile },
    ],
    benefits: [
      "Care for the whole family",
      "Clear explanation before treatment",
      "Clean, well-maintained clinic",
      "Easy booking on WhatsApp",
      "Evening hours after work or college",
    ],
    ideal: ["Pain or sensitivity", "Regular cleaning", "Child’s first visit", "Dental anxiety", "Family check-ups"],
    aftercare: [
      "Brush twice daily with a soft brush",
      "Floss or use an interdental brush once a day",
      "Limit sugary snacks between meals",
      "Book a cleaning every 6 months",
    ],
    faq: [
      { q: "When should I book a visit?", a: "Ideally before pain starts. A routine dental checkup and cleaning every 6 months helps prevent bigger problems later." },
      { q: "How do I book an appointment?", a: "Call or WhatsApp us and we will help you book quickly." },
      { q: "I am scared of the dentist. What should I do?", a: "Let us know before treatment begins. We explain each step slowly and make your comfort a priority throughout the visit." },
    ],
  },
];

// Actual reviews from the clinic's Google Business profile (4.9 rating, 46 reviews)
export const REVIEWS = [
  {
    name: "Saikat Mitra",
    text: "Exceptional experience and outstanding results! I recently visited the clinic for teeth whitening/bleaching, which was completed in two sittings, and I couldn't be happier with the results. My teeth are visibly several shades brighter and look completely natural. What truly stands out is the doctor's warm, welcoming, and friendly nature. The clinic is hygienic, the procedure was smooth and comfortable, and the entire staff makes you feel at ease. If you are looking for genuine care and top-notch dental work, I highly recommend visiting this clinic.",
    rating: 5,
    date: "Google Review",
    avatar: "https://ui-avatars.com/api/?name=Saikat+Mitra&background=1f3c68&color=f4efe3&bold=true",
  },
  {
    name: "Aakash Chouhan",
    text: "A great emerging dental clinic near Annapurna! I visited for teeth cleaning and Dr. Ishika was very friendly and professional. The treatment was smooth and she even did the scaling without any extra charges. Clean clinic, reasonable pricing and excellent care. Highly recommended!",
    rating: 5,
    date: "Google Review",
    avatar: "https://ui-avatars.com/api/?name=Aakash+Chouhan&background=1f3c68&color=f4efe3&bold=true",
  },
  {
    name: "Citronics 2K24",
    text: "We had the pleasure of collaborating with Dr. Ishika Thakur for a dental camp at CDGI. She conducted dental check-ups for our faculty members and guided students on maintaining good oral hygiene and healthy teeth. Thanks Dr. Ishika for your valuable time, guidance and contribution towards promoting better dental health among our college community. Highly recommended!",
    rating: 5,
    date: "Google Review",
    avatar: "https://ui-avatars.com/api/?name=Citronics+2K24&background=1f3c68&color=f4efe3&bold=true",
  },
  {
    name: "Animesh Thakur",
    text: "Really good experience with Dr. Ishika Thakur. She is very polite, friendly, and makes you feel comfortable throughout the treatment. The clinic is clean and well maintained, and the care provided was excellent. Highly recommended!",
    rating: 5,
    date: "Google Review",
    avatar: "https://ui-avatars.com/api/?name=Animesh+Thakur&background=1f3c68&color=f4efe3&bold=true",
  },
  {
    name: "Avinash Sharma",
    text: "Got my tooth filling done by Dr. Ishika Thakur and the entire process was quick and comfortable. She was very patient and made sure I understood everything before starting. Really happy with the treatment.",
    rating: 5,
    date: "Google Review",
    avatar: "https://ui-avatars.com/api/?name=Avinash+Sharma&background=1f3c68&color=f4efe3&bold=true",
  },
  {
    name: "Dakshay Batra",
    text: "I recently visited Dr. Ishika Thakur for my dental treatment, and I had a great experience. I got my root canal treatment (RCT) and crown done, and the entire procedure was smooth and virtually painless. I'm very happy with the treatment and would highly recommend Dr. Ishika Thakur to anyone looking for a skilled and trustworthy dentist.",
    rating: 5,
    date: "Google Review",
    avatar: "https://ui-avatars.com/api/?name=Dakshay+Batra&background=1f3c68&color=f4efe3&bold=true",
  },
  {
    name: "Sakshi Choudhary",
    text: "I had an excellent experience at this dental clinic. The doctor was highly professional, explained every step of the treatment clearly, and made me feel comfortable throughout the procedure. I'm very happy with the results and would highly recommend this clinic to anyone looking for quality dental care.",
    rating: 5,
    date: "Google Review",
    avatar: "https://ui-avatars.com/api/?name=Sakshi+Choudhary&background=1f3c68&color=f4efe3&bold=true",
  },
  {
    name: "Piyush Yadav",
    text: "I had my tooth extraction done at this clinic, and the experience was excellent. Dr. Ishika Thakur is extremely skilled, kind, and professional. She made the entire procedure smooth and comfortable, and I didn't feel any pain during the extraction. The staff was also friendly, and the clinic was clean and well-maintained. I highly recommend this clinic to anyone looking for the best dental treatment experience in Indore.",
    rating: 5,
    date: "Google Review",
    avatar: "https://ui-avatars.com/api/?name=Piyush+Yadav&background=1f3c68&color=f4efe3&bold=true",
  },
];

export interface BeforeAfterCase {
  id: string;
  treatment: string;
  patient: string;
  duration: string;
  longevity: string;
  note: string;
  before: string;
  after: string;
  /** YouTube video ID — replace with the clinic's own testimonial videos */
  videoId: string;
  /** Local video file — when set, plays instead of the YouTube embed */
  videoSrc?: string;
  /** Thumbnail for the testimonial button when using a local video */
  videoThumb?: string;
  videoLabel: string;
  /** When true, the case appears only on the Smile Gallery page, not the homepage carousel */
  galleryOnly?: boolean;
  /** Optional patient story displayed on the homepage carousel card */
  story?: string;
}

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: "whitening-case",
    treatment: "Teeth Whitening",
    patient: "Male Patient",
    duration: "1 visit",
    longevity: "1–2 years",
    note: "Fluorosis stains lightened from shade C3 to B1 — a brighter, more confident smile in a single sitting.",
    story: "This male patient came in with yellow-brown fluorosis stains that made him hesitate to smile. After professional teeth whitening, his shade improved from C3 to B1. Hear his story in the testimonial — he left with a noticeably brighter, more confident smile.",
    before: caseWhiteningBefore,
    after: caseWhiteningAfter,
    videoId: "whitening-testimonial",
    videoSrc: caseWhiteningTestimonialVideo,
    videoThumb: caseWhiteningVideoThumb,
    videoLabel: "Hear his whitening story",
  },
  {
    id: "smile-design-case",
    treatment: "RCT + Smile Designing",
    patient: "Female Patient",
    duration: "3 visits",
    longevity: "10+ years",
    note: "Root canal treatment followed by smile designing — gaps and chips corrected into a bright, confident smile.",
    story: "This female patient came to us with damaged front teeth and gaps that affected her confidence. After root canal treatment and personalized smile designing, her teeth were restored with a natural-looking, confident smile.",
    before: caseSmileBefore,
    after: caseSmileAfter,
    videoId: "40FIfYpIXeU",
    videoSrc: case1TestimonialVideo,
    videoThumb: case1VideoThumb,
    videoLabel: "Watch her smile reveal",
  },
  {
    id: "scaling-case",
    treatment: "Scaling & Polishing",
    patient: "Teeth Cleaning · Male",
    duration: "1 visit",
    longevity: "6+ months",
    note: "Years of stains and tartar buildup removed in a single sitting — clean, smooth teeth and healthier gums.",
    story: "This male patient visited us with heavy stains and tartar buildup. A gentle scaling and polishing session removed the deposits, improved gum health, and left his teeth feeling noticeably cleaner and smoother.",
    before: caseScalingBefore,
    after: caseScalingAfter,
    videoId: "uB2LCb43Gds",
    videoSrc: case2TestimonialVideo,
    videoThumb: case2VideoThumb,
    videoLabel: "Hear his story after treatment",
  },
  {
    id: "scaling-case-2",
    treatment: "Scaling + Polishing",
    patient: "Male Patient",
    duration: "1 visit",
    longevity: "6+ months",
    note: "Heavy stains and tartar buildup removed in a single sitting — clean, smooth teeth and healthier gums.",
    story: "This male patient came in with heavy stains and tartar along the gum line. After scaling and polishing, the deposits were cleared and his teeth looked noticeably cleaner and brighter. Hear his story in the testimonial.",
    before: caseScaling2Before,
    after: caseScaling2After,
    videoId: "scaling-testimonial",
    videoSrc: caseScalingTestimonialVideo,
    videoThumb: caseScalingVideoThumb,
    videoLabel: "Hear his scaling story",
  },
  {
    id: "denture-case",
    treatment: "Denture",
    patient: "Complete Denture · Female",
    duration: "2 visits",
    longevity: "5+ years",
    note: "Missing teeth replaced with a comfortable complete denture — eating and smiling with confidence again.",
    before: caseDentureBefore,
    after: caseDentureAfter,
    videoId: "CxH4q89w7DQ",
    videoLabel: "Watch her denture journey",
    galleryOnly: true,
  },
  {
    id: "denture-case-2",
    treatment: "Denture",
    patient: "Complete Denture · Male",
    duration: "2 visits",
    longevity: "5+ years",
    note: "Missing front teeth restored with a well-fitting complete denture — a natural smile and comfortable chewing again.",
    before: caseDenture2Before,
    after: caseDenture2After,
    videoId: "CxH4q89w7DQ",
    videoLabel: "Watch his denture journey",
    galleryOnly: true,
  },
];

export const STATS = [
  { label: "Google Rating", value: 5, suffix: ".0" },
  { label: "Google Reviews", value: 66, suffix: "+" },
  { label: "Total Cases", value: 250, suffix: "+" },
  { label: "Years of Experience", value: 2, suffix: "+" },
];

export const FAQ_ITEMS = [
  {
    q: "Where is the clinic in Indore?",
    a: "10, Annapurna Rd — near Jawa showroom, Model Town Colony, Revenue Colony, Sachidanand Nagar, Indore 452009. Search “Dr Ishika Thakur” on Google for directions.",
  },
  {
    q: "What are the timings?",
    a: "We are open Monday to Saturday from 4:30 pm to 9:00 pm. Sunday visits are available by appointment.",
  },
  {
    q: "How do I book an appointment?",
    a: "Call +91 92327 09987 or send us a WhatsApp message, and we will contact you shortly.",
  },
  {
    q: "Which areas near Annapurna Road do you serve?",
    a: "Patients visit us from Model Town Colony, Revenue Colony, Sachidanand Nagar, Annapurna, Sudama Nagar, Usha Nagar and nearby areas of Indore. The clinic is on Annapurna Road, near the Jawa showroom.",
  },
  {
    q: "Can I come in the evening for a toothache?",
    a: "Yes. We see patients Monday to Saturday from 4:30 pm to 9:00 pm, and on Sunday by appointment. Call or WhatsApp +91 92327 09987 before coming so we can keep a slot ready.",
  },
  {
    q: "How much will treatment cost?",
    a: "Every case is different — we check first, then share a clear estimate. You get the full cost in writing with your treatment plan, before anything starts.",
  },
  {
    q: "Is the clinic clean and well maintained?",
    a: "Yes. Patients often mention the clean clinic environment and friendly staff in their reviews, and we take hygiene very seriously.",
  },
];
