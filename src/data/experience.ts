export type Job = {
  role: string;
  company: string;
  href: string;
  location: string;
  dates: string;
  highlights: string[];
};

export const experience: Job[] = [
  {
    role: "Software Developer Co-op",
    company: "Buster Fetcher",
    href: "https://www.busterfetcher.com/en",
    location: "Quebec City, QC",
    dates: "Sept 2025 – Dec 2025",
    highlights: [
      "Architected automated recovery for stalled jobs in BullMQ and Redis pipelines, reducing failure rates by 30%.",
      "Led end-to-end development of secure email authorization, from IMAP/SMTP validation to the configuration UI.",
      "Expanded unit test coverage across the invoice import, parsing and processing pipelines.",
    ],
  },
  {
    role: "Software Developer Co-op",
    company: "Cineplex Digital Media",
    href: "https://www.cdmexperiences.com/",
    location: "Toronto, ON",
    dates: "May 2024 – Dec 2024",
    highlights: [
      "Deployed a real-time Olympic medal tracking app to 100+ displays nationwide.",
      "Designed JSON-driven content pipelines that made cross-platform deployments more consistent.",
      "Built features and performance improvements for the LCBO retail app, helping drive a 30% increase in sales.",
      "Maintained 48+ production applications in an Agile Scrum team.",
    ],
  },
];
