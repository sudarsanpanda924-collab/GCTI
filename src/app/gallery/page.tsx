import { Camera, PlayCircle } from "lucide-react";
import { PageHero, Section } from "@/components/ui/section";
import { gallery } from "@/lib/data";
import { makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "Gallery",
  path: "/gallery",
  description: "GCTI photos, videos, campus images, classroom sessions, and student events.",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Photos, videos, campus moments, and student work."
        description="A visual preview of labs, seminars, workshops, presentations, and certificate events."
      />
      <Section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {gallery.map((item) => {
          const Icon = item.type === "Video" ? PlayCircle : Camera;
          return (
            <article key={item.title} className={`min-h-72 rounded-[8px] bg-gradient-to-br ${item.gradient} p-6 text-white shadow-xl`}>
              <Icon aria-hidden className="size-8" />
              <div className="mt-32">
                <p className="text-xs font-black uppercase tracking-normal">{item.type}</p>
                <h2 className="mt-2 text-2xl font-black">{item.title}</h2>
              </div>
            </article>
          );
        })}
      </Section>
    </>
  );
}
