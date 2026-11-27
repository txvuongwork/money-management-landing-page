import { cn } from "@/lib";
import type { ReactNode } from "react";

type FeatureCardProps = {
  title: string;
  description: string;
  className?: string;
  children?: ReactNode;
};

export const FeatureCard = ({
  title,
  description,
  className,
  children,
}: FeatureCardProps) => {
  return (
    <article className={cn("p-6 bg-surface-1 rounded-14 space-y-8", className)}>
      <div>
        <h3 className="text-26 leading-7.5 font-medium">{title}</h3>
        <p className="text-sm text-black/80 mt-3.5">{description}</p>
      </div>

      {children}
    </article>
  );
};
