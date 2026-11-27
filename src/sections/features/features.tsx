import type { ReactNode } from "react";
import { FeatureCard } from "./feature-card";
import { StockChartPreview } from "./previews";

type Feature = {
  title: string;
  description: string;
  preview?: ReactNode;
};

const FEATURES: Feature[] = [
  {
    title: "AI-Powered Assistance",
    description:
      "Access a tailored AI assistant that adapts to your needs, delivering personalized insights,",
    preview: <StockChartPreview />,
  },
  {
    title: "Exclusive Features",
    description:
      "Unlock advanced features like enhanced analytics, deeper customization, and priority",
  },
  {
    title: "Growth rate",
    description:
      "The growth rate is a crucial metric in financial management that measures the increase in an organization’s revenues",
  },
  {
    title: "Ad-Free Experience",
    description:
      "Enjoy an uninterrupted, ad-free experience across all platforms, ensuring seamless usage without distractions.",
  },
  {
    title: "Activity Manager Tools or Frameworks",
    description:
      "An Activity Manager is a tool API or system component that allows administrators developers or users to manage tasks",
  },
];

export const Features = () => {
  return (
    <section aria-labelledby="features-heading" className="mt-14">
      <h2 id="features-heading" className="font-medium text-32 leading-8">
        Unlock Premium Benefits with Our Advanced Features.
      </h2>
      <p className="text-sm leading-normal text-black/80 mt-3">
        Simplify your business's financial management with our easy-to-use,
        scalable SaaS platform. Built for U.S. companies, our tools make complex
        processes simple.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4">
        {FEATURES.map(({ title, description, preview }) => (
          <FeatureCard key={title} title={title} description={description}>
            {preview}
          </FeatureCard>
        ))}
      </div>
    </section>
  );
};
