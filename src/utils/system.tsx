import { WhiskersIcon } from "@/components/icon/WhiskersIcon";

const contactEmail = "denniskinuthiawaweru@gmail.com";



export const AppConfig = {
  name: "tsr-template",
  wordmark: "tsr-template",
  url: "https://tsr-template.com",
  brief:
    "Turn your résumé into JSON, tailor it with any LLM using a job description, and export a clean PDF—without pasting prose back into a doc.",
  description:
    "A free résumé builder for developers. Keep your history as structured JSON, tailor it to a posting, and export an ATS-friendly PDF.",
  logo: {
    src: "/logo.png",
    alt: "tsr-template",
    href: "/",
  },
  icon: WhiskersIcon,
  themeStorageKey: "tsr-template.theme",
  email: contactEmail,
  links: {
    mail: `mailto:${contactEmail}`,
    github: "https://github.com/tigawanna/tsr-template",
    twitter: "https://twitter.com/tigawanna",
  },
};
