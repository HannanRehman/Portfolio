import SectionHeading from "@/components/section/section-heading";
import { Timeline, TimelineItem, TimelineConnectItem } from "@/components/timeline";
import { DATA } from "@/data/resume";

export default function ProcessSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-8 w-full overflow-hidden">
      <SectionHeading
        label="How I work"
        title="No surprises"
        subtitle="You always know what's being built, what it costs and when it'll be ready."
      />
      <Timeline>
        {DATA.process.map((step, i) => (
          <TimelineItem key={step.title} className="w-full flex items-start justify-between gap-10">
            <TimelineConnectItem className="flex items-start justify-center">
              <div className="size-10 bg-card z-10 shrink-0 border rounded-full shadow ring-2 ring-border flex items-center justify-center font-semibold text-sm">
                {i + 1}
              </div>
            </TimelineConnectItem>
            <div className="flex flex-1 flex-col justify-start gap-2 min-w-0">
              <h3 className="font-semibold leading-none">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  );
}
