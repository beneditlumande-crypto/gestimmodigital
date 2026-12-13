import { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  /** Pastille blanche pour les sections à fond teinté */
  onTint?: boolean;
}

const SectionHeader = ({ eyebrow, title, description, action, onTint = false }: SectionHeaderProps) => (
  <div className="mb-12 md:mb-16">
    <p className={`eyebrow mb-5 ${onTint ? "!bg-card" : ""}`}>{eyebrow}</p>
    <h2 className="max-w-3xl text-[2rem] font-display font-semibold leading-[1.12] text-foreground sm:text-[2.4rem] lg:text-[3.1rem]">
      {title}
    </h2>
    {(description || action) && (
      <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        {description && (
          <p className="max-w-xl text-base text-muted-foreground md:text-lg">{description}</p>
        )}
        {action && <div className="shrink-0">{action}</div>}
      </div>
    )}
  </div>
);

export default SectionHeader;
