import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { getService } from "@/lib/services";

const service = getService("link-building-packages");

export const metadata: Metadata = {
  title: service.title,
  description: service.description,
  alternates: { canonical: `/services/${service.slug}` },
};

export default function Page() {
  return <ServicePage service={service} />;
}
