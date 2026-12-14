import BlurFade from "@/components/magicui/blur-fade";
import SectionHeading from "@/components/section/section-heading";
import { DATA } from "@/data/resume";
import { MagicCard } from "@/components/magicui/magic-card";
import { AppWindow, Globe, Layers, Wrench } from "lucide-react";

const ICONS = [Globe, AppWindow, Wrench, Layers];
const BLUR_FADE_DELAY = 0.04;

export default function ServicesSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-8">
      <SectionHeading
        label="Services"
        title="What I can build for you"
        subtitle="For businesses that need a new site, a custom tool, or someone reliable to look after what they already have."
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {DATA.services.map((service, id) => {
          const Icon = ICONS[id % ICONS.length];
          return (
            <BlurFade key={service.title} delay={BLUR_FADE_DELAY * 6 + id * 0.05} className="h-full">
              <MagicCard className="h-full">
              <div className="h-full p-5 flex flex-col gap-3">
                <div className="size-9 rounded-lg border bg-primary/10 flex items-center justify-center">
                  <Icon className="size-4 text-primary" aria-hidden />
                </div>
                <h3 className="font-semibold">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
              </MagicCard>
            </BlurFade>
          );
        })}
      </div>
    </div>
  );
}
