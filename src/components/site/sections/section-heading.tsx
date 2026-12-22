import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  const centered = align === "center";
  return (
    <div
      data-reveal
      className={`reveal flex flex-col gap-5 ${
        centered
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between md:gap-10"
      }`}
    >
      <div className={centered ? "max-w-2xl" : "max-w-2xl"}>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="section-heading mt-5">{title}</h2>
        {description ? (
          <p className="body-copy mt-4">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
