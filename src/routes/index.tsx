import { createFileRoute } from "@tanstack/react-router";
import WebhutLanding from "@/components/WebhutLanding";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Webhut Online — Premium Digital Tools at Wholesale Prices" },
      { name: "description", content: "Access 500+ subscription & non-subscription tools — SEO, AI, Streaming, Design & more. Bulk pricing via WhatsApp." },
      { property: "og:title", content: "Webhut Online — Premium Digital Tools at Wholesale Prices" },
      { property: "og:description", content: "500+ subscription & non-subscription tools at wholesale bulk prices." },
    ],
  }),
  component: WebhutLanding,
});
