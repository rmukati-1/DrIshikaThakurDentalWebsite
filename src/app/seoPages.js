// Page titles, descriptions and a short text summary for every page.
// Used in two places:
//  1. vite.config.ts writes a ready-made HTML file per page at build time,
//     so Google sees real text even before JavaScript runs.
//  2. App.tsx sets the same title and description in the browser.
// Keep this file plain JavaScript (no imports) so the build can read it.

export const CLINIC_NAP = {
  name: "Dr Ishika Thakur Dental Clinic",
  doctor: "Dr. Ishika Thakur, BDS",
  address:
    "10, Annapurna Rd, near Jawa showroom, Model Town Colony, Revenue Colony, Sachidanand Nagar, Indore, Madhya Pradesh 452009",
  phone: "+91 92327 09987",
  phoneHref: "tel:+919232709987",
  whatsappHref: "https://wa.me/919232709987",
  hours: "Monday to Saturday, 4:30 pm – 9:00 pm · Sunday by appointment",
  site: "https://drishikathakur.in",
};

const T = (id, h1, title, description, intro) => ({
  path: `/treatments/${id}`,
  h1,
  title,
  description,
  intro,
});

export const SEO_PAGES = [
  {
    path: "/",
    h1: "Dentist on Annapurna Road, Indore",
    title: "Dentist on Annapurna Road, Indore | Dr Ishika Thakur Dental Clinic",
    description:
      "Dr Ishika Thakur Dental Clinic on Annapurna Rd near Jawa showroom, Indore. Root canal, cleaning, fillings, extraction, implants, braces and whitening. Mon–Sat 4:30–9:00 pm.",
    intro: [
      "Dr Ishika Thakur Dental Clinic is on Annapurna Road, Indore, near the Jawa showroom, serving Model Town Colony, Revenue Colony, Sachidanand Nagar and nearby areas.",
      "We offer root canal treatment (RCT), fillings, teeth cleaning and scaling, tooth and wisdom tooth extraction, crowns and bridges, dental implants, braces and aligners, teeth whitening and children's dentistry.",
      "Evening appointments after office hours: Monday to Saturday, 4:30 pm – 9:00 pm, and Sunday by appointment. Every treatment begins with a clear explanation and cost estimate.",
    ],
  },
  T("rct", "Root Canal Treatment (RCT) in Indore",
    "Root Canal Treatment (RCT) in Indore, Annapurna Road | Dr Ishika Thakur",
    "Root canal treatment in Indore to save an infected tooth and stop the pain. Annapurna Rd near Jawa showroom. Evening appointments Mon–Sat 4:30–9:00 pm.",
    ["Save an infected tooth and stop the pain without removing it.",
     "Infected pulp inside the tooth is cleaned, disinfected and sealed under local anaesthesia. A crown is often placed afterwards for long-term strength."]),
  T("implants", "Dental Implants in Indore",
    "Dental Implants in Indore, Annapurna Road | Dr Ishika Thakur",
    "Dental implants in Indore: a fixed, long-lasting replacement for a missing tooth, planned after a full check-up and X-ray. Annapurna Rd, evening appointments.",
    ["A lasting replacement for a broken or missing tooth.",
     "A titanium post is placed in the jawbone and topped with a natural-looking crown. Nearby healthy teeth do not need to be cut, unlike a bridge."]),
  T("extraction", "Tooth & Wisdom Tooth Extraction in Indore",
    "Tooth & Wisdom Tooth Extraction in Indore | Dr Ishika Thakur",
    "Gentle tooth and wisdom tooth extraction in Indore under local anaesthesia, with X-ray assessment and clear aftercare. Annapurna Rd, Mon–Sat 4:30–9:00 pm.",
    ["Gentle removal of a damaged, infected or wisdom tooth.",
     "When a tooth cannot be saved, we remove it carefully under local anaesthesia, with clear aftercare so healing stays smooth."]),
  T("family", "Teeth Cleaning, Fillings & Family Dentistry in Indore",
    "Teeth Cleaning, Fillings & Family Dentistry in Indore | Dr Ishika Thakur",
    "Check-ups, teeth cleaning and scaling, fillings and pain relief for the whole family in Indore. Annapurna Rd near Jawa showroom. Evening appointments.",
    ["Pain relief, cleaning, fillings and check-ups for the whole family.",
     "We begin with a proper check-up and, when needed, an X-ray so you understand the problem before treatment starts. Scaling and polishing reduce buildup, stains and bad breath, and early cavities can often be treated with a simple filling."]),
  T("ortho", "Braces & Orthodontic Treatment in Indore",
    "Braces & Orthodontic Treatment in Indore | Dr Ishika Thakur",
    "Braces and orthodontic treatment in Indore for crowded or protruding teeth: metal, ceramic or clear aligners when suitable. Annapurna Rd, evening appointments.",
    ["Straighten crowded or protruding teeth with braces or clear options.",
     "Metal or ceramic braces, and clear aligners when suitable, gently move teeth into a healthier, more confident bite."]),
  T("aligners", "Invisible Aligners in Indore",
    "Invisible Aligners in Indore | Dr Ishika Thakur Dental Clinic",
    "Clear aligners in Indore to straighten teeth without visible metal braces. Removable trays, regular progress checks. Annapurna Rd, evening appointments.",
    ["Straighten crooked teeth without metal braces showing.",
     "Clear trays gently move teeth into place, and you can remove them while eating."]),
  T("bridges", "Dental Bridges in Indore",
    "Dental Bridges in Indore | Dr Ishika Thakur Dental Clinic",
    "Fixed dental bridges in Indore to replace a missing tooth and restore chewing, with careful shade matching. Annapurna Rd, evening appointments Mon–Sat.",
    ["A fixed replacement that fills the gap of a missing tooth.",
     "A custom bridge uses neighbouring teeth as support and restores chewing and appearance without a removable denture."]),
  T("whitening", "Teeth Whitening in Indore",
    "Teeth Whitening in Indore | Dr Ishika Thakur Dental Clinic",
    "In-clinic teeth whitening in Indore for tea, coffee and everyday stains, after a check-up to confirm it suits you. Annapurna Rd, evening appointments.",
    ["Remove tea, coffee and other stains for a brighter smile.",
     "Professional in-clinic whitening gently lifts yellow stains while your gums stay protected throughout."]),
  T("veneers", "Porcelain Veneers in Indore",
    "Porcelain Veneers in Indore | Dr Ishika Thakur Dental Clinic",
    "Porcelain veneers in Indore to improve the shape, colour and small gaps of front teeth, planned with a smile design first. Annapurna Rd, evening appointments.",
    ["Improve shape, colour and small gaps in a few visits.",
     "A thin ceramic shell is bonded to the front of the tooth, so colour, chips and small gaps can all improve."]),
  T("gum", "Gum Contouring in Indore",
    "Gum Contouring in Indore | Dr Ishika Thakur Dental Clinic",
    "Gum contouring in Indore to balance a gummy or uneven smile. Annapurna Rd near Jawa showroom. Evening appointments Mon–Sat 4:30–9:00 pm.",
    ["Balance a gummy or uneven smile.",
     "If too much gum shows or the gum line looks uneven, we gently reshape it so the smile looks balanced."]),
  {
    path: "/smile-gallery",
    h1: "Smile Gallery",
    title: "Smile Gallery | Dr Ishika Thakur Dental Clinic, Indore",
    description:
      "Treatment cases and clinic photos from Dr Ishika Thakur Dental Clinic, Annapurna Rd near Jawa showroom, Indore.",
    intro: ["Treatment cases and photos from our clinic on Annapurna Road, Indore."],
  },
  {
    path: "/privacy",
    h1: "Privacy Policy",
    title: "Privacy Policy | Dr Ishika Thakur Dental Clinic, Indore",
    description:
      "How Dr Ishika Thakur Dental Clinic, Annapurna Rd, Indore, collects and uses your name, phone number and email when you contact us or fill in a form.",
    intro: [
      "We collect your name, mobile number, email and the details of your enquiry only to contact you and book your appointment. We never sell or rent your information.",
      "You can ask us to see, correct or delete your information at any time by calling or messaging +91 92327 09987.",
    ],
  },
];

export function findSeoPage(path) {
  const clean = path !== "/" ? path.replace(/\/+$/, "") : "/";
  return SEO_PAGES.find((p) => p.path === clean);
}
