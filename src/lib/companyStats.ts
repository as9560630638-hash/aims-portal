/**
 * Centralized company stats for AIMS Portal (Anand Info Media Solutions Pvt Ltd).
 * All values are factual — sourced from MCA/ROC registry + aimsportal.com.
 * To add internal numbers (learners trained, deployments shipped), update this file.
 */
export const COMPANY = {
  legalName: "Anand Info Media Solutions Private Limited",
  shortName: "Anand Info Media Solutions Pvt Ltd",
  brand: "AIMS",
  cin: "U72400HR2012PTC046859",
  registrationNo: "46859",
  incorporationDate: "August 24, 2012",
  incorporationYear: 2012,
  yearsInBusiness: "14+",
  directors: ["Jyotish Khanna (Founder & MD)", "Chirag Maidan", "Yudhishter Kumar"],
  location: "Haryana (Yamunanagar / Radaur) & Delhi-NCR, India",
  phone: "+91 9034524029",
  email: "info@anandinfomedia.com",
  website: "https://aimsportal.com/",
} as const;

/** Verified, citable stats to display in hero and company sections. */
export const COMPANY_STATS = [
  {
    value: "14+",
    label: "Years in tech",
    sub: "Est. August 2012",
    accent: "var(--yellow)",
    source: "MCA ROC Delhi · CIN U72400HR2012PTC046859",
  },
  {
    value: "6",
    label: "Internship programs",
    sub: "2 tracks · 4 – 12 weeks",
    accent: "var(--mint)",
    source: "Web Development & AI/ML — Foundation / Pro / Capstone tiers",
  },
  {
    value: "99.99%",
    label: "Production cloud SLA",
    sub: "Real client deployments",
    accent: "var(--sky)",
    source: "ShopKart Retail · aimsportal.com/projects",
  },
  {
    value: "100%",
    label: "Verifiable certificates",
    sub: "Public verify URL",
    accent: "var(--pink)",
    source: "Project-evaluated · /verify/[code]",
  },
] as const;

/** Secondary stats for the About page and company showcase. */
export const ABOUT_STATS = [
  { value: "10", label: "Curriculum modules", sub: "5 Web Dev + 5 AI/ML" },
  { value: "65%", label: "Measured AI impact", sub: "FinBot, FinCorp India" },
  { value: "24/7", label: "Engineering support", sub: "Direct desk access" },
  { value: "3", label: "Core practices", sub: "AI · Cloud · Web Dev" },
] as const;
