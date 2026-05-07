import type { LucideIcon } from "lucide-react";
import {
  Monitor,
  TestTube,
  Smartphone,
  Lightbulb,
  PenTool,
  Users,
} from "lucide-react";

export type ItServiceCard = {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Internal path, or /contact for lead capture */
  href: string;
};

/** Engitech IT Services grid — https://wpdemo.archiwp.com/engitech/it-services/ */
export const IT_SERVICES_GRID: ItServiceCard[] = [
  {
    icon: Monitor,
    title: "Web Development",
    description:
      "We carry more than just good coding skills. Our experience makes us stand out from other web development.",
    href: "/services/web-development",
  },
  {
    icon: TestTube,
    title: "QA & Testing",
    description:
      "Turn to our experts to perform comprehensive, multi-stage testing and auditing of your software.",
    href: "/contact",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description:
      "Create complex enterprise software, ensure reliable software integration, modernise your legacy system.",
    href: "/services/mobile-development",
  },
  {
    icon: Lightbulb,
    title: "IT Consultancy",
    description:
      "Trust our top minds to eliminate workflow pain points, implement new tech, and consolidate app portfolios.",
    href: "/contact",
  },
  {
    icon: PenTool,
    title: "UI/UX Design",
    description:
      "Build the product you need on time with an experienced team that uses a clear and effective design process.",
    href: "/contact",
  },
  {
    icon: Users,
    title: "Dedicated Team",
    description:
      "A tight squad that embeds with your workflow — daily standups, shared tools, and ownership through launch and beyond.",
    href: "/contact",
  },
];
