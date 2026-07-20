// ─────────────────────────────────────────────────────────────
//  Single source of truth for the whole invitation.
//  Edit names, dates, venue, contacts, and photos here only.
// ─────────────────────────────────────────────────────────────

export const couple = {
  groom: {
    name: "Sivaji",
    nameTelugu: "శివాజి",
    parents: "S/o Smt Routhu Sanyasamma & Late Thaviti Naidu",
    parentsTelugu: "శ్రీమతి రౌతు సన్యాసమ్మ, భర్త (లేటు) తవిటినాయుడు గారి కుమారుడు",
  },
  bride: {
    name: "Santhi",
    nameTelugu: "శాంతి",
    parents:
      "D/o Sri Chanamala Suryanarayana & Smt Venkatalakshmi, Moida Narayanapatnam",
    parentsTelugu:
      "శ్రీ చనమల సూర్యనారాయణ, శ్రీమతి వెంకటలక్ష్మి దంపతుల కుమార్తె (మొయిద నారాయణపట్నం)",
  },
};

export const blessing = {
  telugu: "శ్రీరస్తు · శుభమస్తు · అవిఘ్నమస్తు",
  english: "Srirasthu · Subhamasthu · Avighnamasthu",
};

// Displayed wedding date on the card.
export const displayDate = {
  weekday: "Thursday",
  day: "20",
  month: "August",
  year: "2026",
  full: "Thursday, 20 August 2026",
  telugu: "2026 ఆగస్టు 20, గురువారం",
};

// Muhurtham is at 03:55 in the *early hours following* Thursday night,
// i.e. the small hours of Friday 21 Aug (IST). Countdown targets this instant.
export const muhurthamISO = "2026-08-21T03:55:00+05:30";

export const events = [
  {
    key: "muhurtham",
    title: "Muhurtham",
    titleTelugu: "సుముహూర్తం",
    date: "Thursday, 20 August 2026",
    time: "03:55 hrs (early hours of Friday)",
    note: "Anuradha Nakshatra · Karkataka Lagnam",
    icon: "rings",
  },
  {
    key: "dinner",
    title: "Dinner",
    titleTelugu: "విందు",
    date: "Thursday, 20 August 2026",
    time: "From 07:00 PM",
    note: "At our residence",
    icon: "dinner",
  },
];

export const venue = {
  name: "At Our Residence",
  village: "Puthikapeta Village",
  villageTelugu: "పూతికపేట గ్రామం",
  mandal: "Nellimarla Mandal",
  district: "Vizianagaram District",
  state: "Andhra Pradesh, India",
  // Search query used for the Google Maps directions link.
  mapsQuery: "Puthikapeta, Nellimarla, Vizianagaram, Andhra Pradesh",
};

export const contacts = [
  { name: "Family", phone: "+91 81217 82943" },
  { name: "Family", phone: "+91 95318 42434" },
  { name: "Family", phone: "+91 93477 67406" },
];

// Number used for the WhatsApp button (with +91 country code, digits only).
export const whatsappNumber = "919652239489";

// Gallery: drop real images into /public/gallery and update the list.
// `src: null` renders an elegant placeholder tile until the file is added.
// Arranged as a little story: blessings → ceremony → candid days together.
// `pos` controls how the square thumbnail is cropped (CSS object-position).
// Faces usually sit in the upper part of a portrait, so we bias toward the top.
export const gallery: { src: string | null; alt: string; pos?: string }[] = [
  { src: "/gallery/3.jpeg", alt: "With the blessings of Lord Venkateswara", pos: "50% 22%" },
  { src: "/gallery/1.jpeg", alt: "Engagement — hand in hand", pos: "50% 40%" },
  { src: "/gallery/5.jpeg", alt: "A fun day out together", pos: "15% 40%" },
  { src: "/gallery/6.jpeg", alt: "Exploring, side by side", pos: "50% 10%" },
  { src: "/gallery/4.jpeg", alt: "Everyday little moments", pos: "50% 10%" },
  { src: "/gallery/2.jpeg", alt: "Just the two of us", pos: "50% 10%" },
];

// Optional background music: place a file at /public/audio/theme.mp3
export const musicSrc = "/audio/theme.mp3";

export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  venue.mapsQuery,
)}`;

export const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  venue.mapsQuery,
)}&z=13&output=embed`;
