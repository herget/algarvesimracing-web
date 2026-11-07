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
