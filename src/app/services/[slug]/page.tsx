import { notFound } from "next/navigation";
import { services, getService } from "@/data/services";
import ServiceBanner from "@/components/sections/service-detail/ServiceBanner";
import ServiceOverview from "@/components/sections/service-detail/ServiceOverview";
import PackagePlanner from "@/components/sections/service-detail/PackagePlanner";
import ServiceGallery from "@/components/sections/service-detail/ServiceGallery";
import ServiceVideo from "@/components/sections/service-detail/ServiceVideo";

export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  return { title: service ? `${service.title} | Ponvizha Grand Studio` : "Service" };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <main>
      <ServiceBanner service={service} />
      <ServiceOverview service={service} />
      <PackagePlanner service={service} />
      <ServiceGallery images={service.gallery} title={service.title} />
      <ServiceVideo src={service.video} title={service.title} />
    </main>
  );
}