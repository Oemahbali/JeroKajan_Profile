import { cn } from "@/lib/utils";
import { GradFlow, type GradientConfigInput } from "gradflow";

// Check out https://gradflow.meera.dev/ to play with the values.
//
// The original snippet shipped white / cyan / purple. Those are replaced by the
// three colours of the site's daisyUI `coffee` theme, so the animation keeps the
// existing identity instead of introducing a second palette. Values are the sRGB
// equivalents of the oklch tokens in node_modules/daisyui/theme/coffee.css.
const COFFEE = {
  cream: "#c59f61", // --color-base-content  (warm cream text)
  amber: "#db924c", // --color-primary       (amber accent)
  dark: "#1e151d", // --color-base-200       (page background)
} as const;

// Hoisted on purpose: GradFlow uses `config` as a useMemo dependency. An inline
// object literal would be a new reference on every render and re-trigger the
// 700 ms colour blend continuously.
const CONFIG: GradientConfigInput = {
  color1: COFFEE.cream,
  color2: COFFEE.amber,
  color3: COFFEE.dark,
  speed: 0.4,
  scale: 1,
  type: "stripe",
  noise: 0.08,
};

type ComponentProps = {
  className?: string;
};

export const Component = ({ className }: ComponentProps) => {
  return (
    <div
      className={cn("relative h-screen w-full", className)}
      aria-hidden="true"
    >
      <GradFlow config={CONFIG} />
    </div>
  );
};

export default Component;
