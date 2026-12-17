export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/simulators", label: "Simulators" },
  { href: "/gallery", label: "Gallery" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
  { href: "/community", label: "Community" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const whatsappDraft = [
  "Hi, I’d like to enquire about a session. I understand the minimum booking is two hours, starting at €250.",
  "",
  "Preferred date and time: ",
  "Number of drivers: ",
  "Race series: ",
  "Cars needed: ",
  "Bringing my own coach: [yes/no]",
].join("\n");

export const contactDetails = {
  googleMaps: "https://www.google.com/maps/place/Algarve+SimRacing/@37.1520056,-8.5519327,1286m/data=!3m2!1e3!4b1!4m6!3m5!1s0xd1b298a91a1115b:0xd3aff11132632faa!8m2!3d37.1520056!4d-8.5493578!16s%2Fg%2F11xh8q8scr",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.5!2d-8.5493578!3d37.1520056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1b298a91a1115b%3A0xd3aff11132632faa!2sAlgarve%20SimRacing!5e0!3m2!1sen!2spt!4v1797469200000!5m2!1sen!2spt",
  address: "Zona Industrial Coca Maravilhas Lote 15, 8500-483 Portimão, Portugal",
  email: "info@algarvesimracing.com",
  emailHref: "mailto:info@algarvesimracing.com",
  instagram: "https://www.instagram.com/algarvesimracing/",
  whatsapp: `https://wa.me/351910673344?text=${encodeURIComponent(whatsappDraft)}`,
};

export const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
];
