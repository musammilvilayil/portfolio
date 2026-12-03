/**
 * Everything personal lives here: name, links, contact details and the
 * short bio. Change a phone number or an email in one place.
 */
export const PROFILE = {
  name: "Muhammad Musammil",
  shortName: "Musammil",
  role: "Full-stack developer & web designer",
  location: "Kollam, Kerala, India",
  timezone: "Asia/Kolkata",
  studio: { name: "Zenith Softworks", url: "https://zenithsoftworks.in/" },
  email: "musammilvilayil@gmail.com",
  whatsappNumber: "919497665504",
  whatsappDisplay: "+91 94976 65504",
  availability: "Open for projects",
};

export const SOCIALS = [
  { label: "GitHub", handle: "@musammilvilayil", href: "https://github.com/musammilvilayil" },
  { label: "LinkedIn", handle: "Muhammad Musammil", href: "https://www.linkedin.com/in/muhammad-musammil-a-646882280/" },
  { label: "Zenith Softworks", handle: "zenithsoftworks.in", href: "https://zenithsoftworks.in/" },
] as const;

export const NAV = [
  { label: "Work", href: "#work" },
  { label: "Index", href: "#index" },
  { label: "Services", href: "#services" },
  { label: "Method", href: "#method" },
  { label: "About", href: "#about" },
] as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mailLink(subject: string, body = "") {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${PROFILE.email}?${params.toString().replace(/\+/g, "%20")}`;
}
