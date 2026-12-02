import { GlassPanel } from "@/components/glassyui/glass-panel";
import { GlassProvider } from "@/components/glassyui/glass-provider";
import { Component as StripeBackdrop } from "@/components/ui/stripe-like-gradient-shader";

// Isolated preview of the glass card over the animated shader. Mirrors the text
// variants used by ProfileCard so contrast measurements transfer to /.
export default function DemoOne() {
  return (
    <GlassProvider defaultTheme="dark">
      <div className="relative flex min-h-screen w-full items-center justify-center bg-base-200 px-4 py-10">
        <StripeBackdrop className="pointer-events-none absolute inset-0 h-full w-full" />

        <GlassPanel
          variant="card"
          preset="standard"
          elevation="raised"
          className="relative z-10 w-full max-w-sm p-0 text-base-content"
        >
          <div className="card-body items-center gap-0 text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-base-content">
              Jero Kajanan
            </h2>
            <p className="mt-1 text-sm text-base-content/85">
              rasa yang bikin kangen pulang.
            </p>
            <span className="badge badge-outline badge-sm mt-3">Masakan rumahan</span>
            <div className="divider my-3 text-xs font-medium tracking-wide text-base-content/85">
              Tautan
            </div>
            <p className="text-sm text-base-content">
              Pratinjau kartu kaca di atas latar animasi.
            </p>
            <p className="mt-1 text-xs text-base-content/85">Teks sekunder /85</p>
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mt-2 size-4 text-base-content/70"
            >
              <path d="M15 3h6v6" />
              <path d="M10 14 21 3" />
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            </svg>
          </div>
        </GlassPanel>
      </div>
    </GlassProvider>
  );
}
