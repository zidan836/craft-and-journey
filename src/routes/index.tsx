import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/features/portfolio/portfolio-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zaidan Abdurrahman | Personal Portfolio" },
      {
        name: "description",
        content:
          "Meet Zaidan Abdurrahman, an Indonesian student and aspiring web developer learning, creating, and growing.",
      },
      { property: "og:title", content: "Zaidan Abdurrahman | Personal Portfolio" },
      {
        property: "og:description",
        content:
          "Meet Zaidan Abdurrahman, an Indonesian student and aspiring web developer learning, creating, and growing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});
