import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <Reveal className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${light ? "!text-royal" : ""}`}>{eyebrow}</p>
      <h2
        className={`mt-3 font-display text-[1.95rem] font-semibold leading-[1.12] tracking-tight sm:text-[2.6rem] lg:text-5xl ${
          light ? "text-midnight" : "text-white"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-deep/75" : "text-lavender/75"}`}>{intro}</p>
      )}
    </Reveal>
  );
}
