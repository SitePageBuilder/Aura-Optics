import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";
import BlurReveal from "@/components/kit/BlurReveal";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type Plan = {
  title: string;
  description?: string;
  price?: string;
  period?: string;
  freeLabel?: string;
  features?: string[];
  button?: Button;
};

type PricingTiltColumnsProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: Plan[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Plan[] = [
  {
    title: "Starter",
    description: "One site on our Amsterdam edge, set up in an afternoon.",
    freeLabel: "Free forever",
    features: ["1 website", "Edge cache in 3 regions", "Basic analytics"],
    button: { text: "Start for free", href: "#contact" },
  },
  {
    title: "Growth",
    description: "Up to ten sites with full routing and live metrics.",
    price: "€24",
    period: "/month",
    features: ["Everything in Starter", "Up to 10 websites", "Edge cache in 40 regions", "Live traffic metrics", "Priority support"],
    button: { text: "Get started", href: "#contact" },
  },
  {
    title: "Scale",
    description: "Unlimited sites, team seats and a named engineer.",
    price: "€169",
    period: "/month",
    features: ["Everything in Growth", "Unlimited websites", "Team seats and roles", "99.99% uptime contract", "Named support engineer"],
    button: { text: "Talk to us", href: "#contact" },
  },
];

const columns = (count: number) => {
  if (count <= 1) return "lg:mx-auto lg:max-w-[30rem] lg:grid-cols-1";
  if (count === 2) return "lg:grid-cols-2";
  if (count === 3) return "lg:grid-cols-3";
  return "lg:grid-cols-2 xl:grid-cols-4";
};

const Check = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-[0.2em] size-[1rem] shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M3 8.5 6.5 12 13 4.5" />
  </svg>
);

const Column = ({ plan, index, touch }: { plan: Plan; index: number; touch: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [9, 0, -9]);

  return (
    <motion.div
      ref={ref}
      style={{ rotateX: touch && !reduce ? rotateX : 0, transformPerspective: 900 }}
      className="h-full will-change-transform"
    >
      <DepthTiltCard maxTilt={7} className="h-full">
        <div className="kit-card h-full border border-dashed border-border">
          <BlurReveal blur={false} y={40} duration={1.6} delay={(index % 4) * 0.08} className="flex h-full flex-col p-[clamp(1.5rem,2.4vw,2.125rem)]">
            <div className="flex items-baseline gap-[0.75rem]">
              <p aria-hidden="true" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="text-[length:var(--text-h3)] [overflow-wrap:anywhere]">{plan.title}</h3>
            </div>
            {plan.description && (
              <p className="mt-[1rem] max-w-[24em] text-pretty text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{plan.description}</p>
            )}
            <div className="mt-[clamp(1.25rem,2vw,1.75rem)] flex min-h-[2.75rem] flex-wrap items-baseline gap-x-[0.5rem] gap-y-[0.25rem]">
              {plan.price ? (
                <>
                  <p className="whitespace-nowrap text-[length:var(--text-h2)] leading-none tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">{plan.price}</p>
                  {plan.period && <p className="whitespace-nowrap text-[length:var(--text-small)] text-muted-foreground">{plan.period}</p>}
                </>
              ) : (
                <p className="self-center whitespace-nowrap rounded-[var(--radius)] bg-secondary px-[0.75rem] py-[0.5rem] text-[length:var(--text-small)] leading-none text-secondary-foreground">{plan.freeLabel ?? "Free"}</p>
              )}
            </div>
            <div aria-hidden="true" className="my-[clamp(1.5rem,2.4vw,2rem)] border-t border-dashed border-border" />
            {plan.features && plan.features.length > 0 && (
              <ul className="flex flex-col gap-[0.75rem] pb-[clamp(1.75rem,3vw,2.5rem)]">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex gap-[0.75rem]">
                    <Check />
                    <p className="text-pretty text-[length:var(--text-body)] leading-[1.4]">{feature}</p>
                  </li>
                ))}
              </ul>
            )}
            {plan.button && (
              <a href={plan.button.href} className="btn-secondary mt-auto w-full">
                <p className="btn-label">{plan.button.text}</p>
              </a>
            )}
          </BlurReveal>
        </div>
      </DepthTiltCard>
    </motion.div>
  );
};

const PricingTiltColumns = ({
  label = "Pricing",
  title = "Plans that grow with your traffic.",
  description = "Every plan runs on the same edge network. No setup fees.",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: PricingTiltColumnsProps) => {
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => setTouch(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        {(label || title || description) && (
          <div className="mb-[1rem] flex flex-col items-center gap-[0.75rem] border border-dashed border-border px-[clamp(1.25rem,3vw,2.5rem)] py-[clamp(2rem,4vw,3.5rem)] text-center">
            {label && <TerminalTitleSweep text={label} tag="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent" />}
            {title && <TerminalTitleSweep text={title} tag="h2" className="max-w-[18em] text-balance text-[length:var(--text-h1)] [overflow-wrap:anywhere]" />}
            {description && <p className="max-w-[34em] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{description}</p>}
          </div>
        )}
        <div className={cn("grid grid-cols-1 gap-[1rem]", columns(items.length))}>
          {items.map((plan, index) => (
            <Column key={index} plan={plan} index={index} touch={touch} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingTiltColumns;
